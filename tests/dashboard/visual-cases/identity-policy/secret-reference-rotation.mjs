export const cases=[
  {
    "name": "reference rotation requires each consumer to refresh",
    "config": {},
    "initial": {
      "currentVersion": 1,
      "aVersion": 1,
      "bVersion": 1
    },
    "steps": [
      {
        "action": "rotate-reference",
        "expect": {
          "currentVersion": 2,
          "aVersion": 1,
          "bVersion": 1
        },
        "sceneIncludes": [
          "Current version 2"
        ]
      },
      {
        "action": "refresh-a",
        "expect": {
          "aVersion": 2,
          "bVersion": 1
        },
        "sceneIncludes": [
          "Worker A version 2"
        ]
      },
      {
        "action": "refresh-b",
        "expect": {
          "bVersion": 2
        },
        "sceneIncludes": [
          "Worker B version 2"
        ]
      }
    ]
  },
  {
    "name": "denied retrieval cannot obtain a new secret version",
    "config": {},
    "initial": {
      "denied": 0
    },
    "steps": [
      {
        "action": "rotate-reference",
        "expect": {
          "currentVersion": 2
        },
        "sceneIncludes": [
          "Current version 2"
        ]
      },
      {
        "action": "deny-b",
        "expect": {
          "bAuthorized": false
        },
        "sceneIncludes": [
          "B retrieval denied"
        ]
      },
      {
        "action": "refresh-b",
        "expect": {
          "bVersion": 1,
          "denied": 1
        },
        "sceneIncludes": [
          "1 retrieval refusals"
        ]
      }
    ]
  },
  {
    "name": "retiring old authority exposes an unrefreshed worker",
    "config": {},
    "initial": {
      "bWorks": true
    },
    "steps": [
      {
        "action": "rotate-reference",
        "expect": {
          "currentVersion": 2
        },
        "sceneIncludes": [
          "Current version 2"
        ]
      },
      {
        "action": "refresh-a",
        "expect": {
          "aVersion": 2
        },
        "sceneIncludes": [
          "Worker A version 2"
        ]
      },
      {
        "action": "retire-old",
        "expect": {
          "aWorks": true,
          "bWorks": false
        },
        "sceneIncludes": [
          "Worker B version 1 invalid"
        ]
      },
      {
        "action": "refresh-b",
        "expect": {
          "bWorks": true,
          "bVersion": 2
        },
        "sceneIncludes": [
          "Worker B version 2"
        ]
      }
    ]
  }
];
