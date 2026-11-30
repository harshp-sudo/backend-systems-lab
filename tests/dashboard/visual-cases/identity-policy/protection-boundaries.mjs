export const cases=[
  {
    "name": "transport encryption changes network observer only",
    "config": {},
    "initial": {
      "networkExposed": true,
      "diskExposed": true,
      "applicationPlaintext": true
    },
    "steps": [
      {
        "action": "enable-tls",
        "expect": {
          "networkExposed": false,
          "diskExposed": true
        },
        "sceneIncludes": [
          "Network sees ciphertext"
        ]
      }
    ]
  },
  {
    "name": "storage encryption does not hide data from the authorized app",
    "config": {},
    "initial": {
      "diskExposed": true
    },
    "steps": [
      {
        "action": "encrypt-storage",
        "expect": {
          "diskExposed": false,
          "networkExposed": true,
          "applicationPlaintext": true
        },
        "sceneIncludes": [
          "Disk sees ciphertext",
          "Application sees plaintext"
        ]
      }
    ]
  },
  {
    "name": "both protections still have an application boundary",
    "config": {},
    "initial": {
      "networkExposed": true,
      "diskExposed": true
    },
    "steps": [
      {
        "action": "enable-tls",
        "expect": {
          "networkExposed": false
        },
        "sceneIncludes": [
          "Network sees ciphertext"
        ]
      },
      {
        "action": "encrypt-storage",
        "expect": {
          "diskExposed": false,
          "applicationPlaintext": true
        },
        "sceneIncludes": [
          "Application sees plaintext"
        ]
      }
    ]
  }
];
