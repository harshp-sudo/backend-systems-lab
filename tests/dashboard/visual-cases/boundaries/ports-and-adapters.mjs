export const cases=[
  {
    "name": "Both outside axes can change without changing the estimate",
    "config": {},
    "initial": {
      "driver": "HTTP",
      "store": "Oracle",
      "runs": 0
    },
    "steps": [
      {
        "action": "invoke-port",
        "expect": {
          "result": "Quote estimate 500",
          "runs": 1
        },
        "sceneIncludes": [
          "Quote estimate 500"
        ]
      },
      {
        "action": "use-worker",
        "expect": {
          "driver": "Worker"
        },
        "sceneIncludes": [
          "Worker driving adapter"
        ]
      },
      {
        "action": "use-memory",
        "expect": {
          "store": "Memory"
        },
        "sceneIncludes": [
          "Memory driven adapter"
        ]
      },
      {
        "action": "invoke-port",
        "expect": {
          "runs": 2,
          "result": "Quote estimate 500"
        },
        "sceneIncludes": [
          "Quote estimate 500"
        ]
      }
    ]
  },
  {
    "name": "Validation failure remains a core outcome",
    "config": {},
    "initial": {
      "runs": 0
    },
    "steps": [
      {
        "action": "use-worker",
        "expect": {
          "driver": "Worker"
        },
        "sceneIncludes": [
          "Worker driving adapter"
        ]
      },
      {
        "action": "invalid-input",
        "expect": {
          "runs": 1,
          "result": "Invalid term rejected"
        },
        "sceneIncludes": [
          "Invalid term rejected"
        ]
      }
    ]
  },
  {
    "name": "Reset restores both original adapters and clears results",
    "config": {},
    "initial": {
      "driver": "HTTP",
      "store": "Oracle",
      "runs": 0,
      "result": "Not requested"
    },
    "steps": [
      {
        "action": "use-memory",
        "expect": {
          "store": "Memory"
        },
        "sceneIncludes": [
          "Memory driven adapter"
        ]
      },
      {
        "action": "invoke-port",
        "expect": {
          "runs": 1
        },
        "sceneIncludes": [
          "Quote estimate 500"
        ]
      }
    ]
  }
];
