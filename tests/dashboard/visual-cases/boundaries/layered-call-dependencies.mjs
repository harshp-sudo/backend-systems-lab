export const cases=[
  {
    "name": "Valid terms follow every required layer",
    "config": {},
    "initial": {
      "saved": 0,
      "rejected": 0,
      "bypassed": 0
    },
    "steps": [
      {
        "action": "save-through-layers",
        "expect": {
          "saved": 1,
          "bypassed": 0
        },
        "sceneIncludes": [
          "Validated Offer saved",
          "1 writes"
        ]
      }
    ]
  },
  {
    "name": "Invalid terms cannot pass the application policy",
    "config": {},
    "initial": {
      "saved": 0
    },
    "steps": [
      {
        "action": "invalid-terms",
        "expect": {
          "saved": 0
        },
        "sceneIncludes": [
          "Terms invalid"
        ]
      },
      {
        "action": "save-through-layers",
        "expect": {
          "saved": 0,
          "rejected": 1
        },
        "sceneIncludes": [
          "Policy rejected Offer"
        ]
      }
    ]
  },
  {
    "name": "Shortcut persists invalid terms; reset removes all writes",
    "config": {},
    "initial": {
      "saved": 0,
      "rejected": 0,
      "bypassed": 0
    },
    "steps": [
      {
        "action": "invalid-terms",
        "expect": {
          "saved": 0
        },
        "sceneIncludes": [
          "Terms invalid"
        ]
      },
      {
        "action": "storage-shortcut",
        "expect": {
          "saved": 1,
          "bypassed": 1
        },
        "sceneIncludes": [
          "Policy bypassed"
        ]
      }
    ]
  }
];
