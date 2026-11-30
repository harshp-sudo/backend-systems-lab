export const cases=[
  {
    "name": "input and absence are separate response meanings",
    "config": {},
    "initial": {
      "status": 0
    },
    "steps": [
      {
        "action": "malformed-input",
        "expect": {
          "status": 400,
          "canRetry": false
        },
        "sceneIncludes": [
          "Correct input"
        ]
      },
      {
        "action": "missing-resource",
        "expect": {
          "status": 404,
          "canRetry": false
        },
        "sceneIncludes": [
          "Resource absent"
        ]
      }
    ]
  },
  {
    "name": "transient retries are bounded",
    "config": {},
    "initial": {
      "attempts": 0
    },
    "steps": [
      {
        "action": "transient-failure",
        "expect": {
          "status": 503,
          "canRetry": true
        },
        "sceneIncludes": [
          "Bounded retry"
        ]
      },
      {
        "action": "retry-request",
        "expect": {
          "attempts": 1,
          "canRetry": true
        },
        "sceneIncludes": [
          "Attempt 1"
        ]
      },
      {
        "action": "retry-request",
        "expect": {
          "attempts": 2,
          "canRetry": false
        },
        "sceneIncludes": [
          "Budget exhausted"
        ]
      }
    ]
  },
  {
    "name": "unknown save outcome needs reconciliation after reset",
    "config": {},
    "initial": {
      "outcome": "none"
    },
    "steps": [
      {
        "action": "state-conflict",
        "expect": {
          "status": 409
        },
        "sceneIncludes": [
          "Refresh state"
        ]
      },
      {
        "action": "uncertain-timeout",
        "expect": {
          "status": 504,
          "outcome": "unknown",
          "canRetry": false
        },
        "sceneIncludes": [
          "Reconcile operation"
        ]
      }
    ]
  }
];
