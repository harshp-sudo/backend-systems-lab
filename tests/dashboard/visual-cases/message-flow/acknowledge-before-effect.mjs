export const cases=[
  {
    "name": "confirmed progress followed by effect succeeds",
    "config": {},
    "initial": {
      "effects": 0,
      "acknowledged": false
    },
    "steps": [
      {
        "action": "receive-hint",
        "expect": {
          "active": true
        },
        "sceneIncludes": [
          "Hint in hand"
        ]
      },
      {
        "action": "ack-before-effect",
        "expect": {
          "acknowledged": true
        },
        "sceneIncludes": [
          "Progress committed"
        ]
      },
      {
        "action": "send-hint",
        "expect": {
          "effects": 1
        },
        "sceneIncludes": [
          "1 hints sent"
        ]
      }
    ]
  },
  {
    "name": "crash after early progress loses the hint",
    "config": {},
    "initial": {
      "omissions": 0
    },
    "steps": [
      {
        "action": "receive-hint",
        "expect": {
          "active": true
        },
        "sceneIncludes": [
          "Hint in hand"
        ]
      },
      {
        "action": "ack-before-effect",
        "expect": {
          "acknowledged": true
        },
        "sceneIncludes": [
          "Progress committed"
        ]
      },
      {
        "action": "crash-worker",
        "expect": {
          "effects": 0,
          "omissions": 1
        },
        "sceneIncludes": [
          "Hint omitted"
        ]
      },
      {
        "action": "recover-worker",
        "expect": {
          "redeliveries": 0
        },
        "sceneIncludes": [
          "Recovery skips position"
        ]
      }
    ]
  },
  {
    "name": "reset and crash before progress remain recoverable",
    "config": {},
    "initial": {
      "effects": 0,
      "acknowledged": false
    },
    "steps": [
      {
        "action": "receive-hint",
        "expect": {
          "active": true
        },
        "sceneIncludes": [
          "Hint in hand"
        ]
      },
      {
        "action": "crash-worker",
        "expect": {
          "omissions": 0
        },
        "sceneIncludes": [
          "Worker stopped"
        ]
      },
      {
        "action": "recover-worker",
        "expect": {
          "redeliveries": 1
        },
        "sceneIncludes": [
          "Recovery can retry"
        ]
      }
    ]
  },
  {
    "name": "owner cannot send before confirmed progress or send twice",
    "config": {},
    "initial": {
      "effects": 0
    },
    "steps": [
      {
        "action": "receive-hint",
        "expect": {
          "active": true
        },
        "sceneIncludes": [
          "Hint in hand"
        ]
      },
      {
        "action": "send-hint",
        "expect": {
          "effects": 0
        },
        "sceneIncludes": [
          "Progress must commit before effect"
        ]
      },
      {
        "action": "ack-before-effect",
        "expect": {
          "acknowledged": true
        },
        "sceneIncludes": [
          "Progress committed"
        ]
      },
      {
        "action": "send-hint",
        "expect": {
          "effects": 1
        },
        "sceneIncludes": [
          "Hint sent"
        ]
      },
      {
        "action": "send-hint",
        "expect": {
          "effects": 1
        },
        "sceneIncludes": [
          "Hint already sent"
        ]
      }
    ]
  }
];
