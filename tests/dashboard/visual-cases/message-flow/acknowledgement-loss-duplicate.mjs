export const cases=[
  {
    "name": "effect before acknowledgement can repeat",
    "config": {},
    "initial": {
      "effects": 0
    },
    "steps": [
      {
        "action": "receive-event",
        "expect": {
          "attempts": 1
        },
        "sceneIncludes": [
          "Attempt 1"
        ]
      },
      {
        "action": "apply-credit",
        "expect": {
          "effects": 1
        },
        "sceneIncludes": [
          "1 incentive credits"
        ]
      },
      {
        "action": "crash-worker",
        "expect": {
          "active": false
        },
        "sceneIncludes": [
          "Worker stopped"
        ]
      },
      {
        "action": "receive-event",
        "expect": {
          "attempts": 2
        },
        "sceneIncludes": [
          "Attempt 2"
        ]
      },
      {
        "action": "apply-credit",
        "expect": {
          "effects": 2
        },
        "sceneIncludes": [
          "2 incentive credits"
        ]
      }
    ]
  },
  {
    "name": "atomic duplicate guard suppresses repeat effect",
    "config": {},
    "initial": {
      "effects": 0
    },
    "steps": [
      {
        "action": "enable-deduplication",
        "expect": {
          "dedup": true
        },
        "sceneIncludes": [
          "Atomic guard on"
        ]
      },
      {
        "action": "receive-event",
        "expect": {
          "attempts": 1
        },
        "sceneIncludes": [
          "Attempt 1"
        ]
      },
      {
        "action": "apply-credit",
        "expect": {
          "effects": 1
        },
        "sceneIncludes": [
          "1 incentive credits"
        ]
      },
      {
        "action": "crash-worker",
        "expect": {
          "active": false
        },
        "sceneIncludes": [
          "Worker stopped"
        ]
      },
      {
        "action": "receive-event",
        "expect": {
          "attempts": 2
        },
        "sceneIncludes": [
          "Attempt 2"
        ]
      },
      {
        "action": "apply-credit",
        "expect": {
          "effects": 1,
          "duplicates": 1
        },
        "sceneIncludes": [
          "1 duplicates suppressed"
        ]
      }
    ]
  },
  {
    "name": "normal acknowledgement closes delivery after reset",
    "config": {},
    "initial": {
      "acknowledged": false,
      "effects": 0
    },
    "steps": [
      {
        "action": "receive-event",
        "expect": {
          "active": true
        },
        "sceneIncludes": [
          "Attempt 1"
        ]
      },
      {
        "action": "apply-credit",
        "expect": {
          "effects": 1
        },
        "sceneIncludes": [
          "1 incentive credits"
        ]
      },
      {
        "action": "acknowledge-event",
        "expect": {
          "acknowledged": true
        },
        "sceneIncludes": [
          "Acknowledged"
        ]
      }
    ]
  }
];
