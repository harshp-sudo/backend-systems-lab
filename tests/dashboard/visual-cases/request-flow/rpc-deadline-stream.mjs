export const cases=[
  {
    "name": "ordered quote stream completes within budget",
    "config": {},
    "initial": {
      "time": 0,
      "received": 0,
      "effects": 0
    },
    "steps": [
      {
        "action": "start-stream",
        "expect": {
          "status": "running"
        },
        "sceneIncludes": [
          "Streaming"
        ]
      },
      {
        "action": "advance-time",
        "expect": {
          "time": 1,
          "received": 1
        },
        "sceneIncludes": [
          "1 messages"
        ]
      },
      {
        "action": "advance-time",
        "expect": {
          "time": 2,
          "received": 2,
          "effects": 1,
          "status": "complete"
        },
        "sceneIncludes": [
          "1 saved Quote"
        ]
      }
    ]
  },
  {
    "name": "deadline stops waiting before cooperative server stop",
    "config": {},
    "initial": {
      "effects": 0
    },
    "steps": [
      {
        "action": "short-deadline",
        "expect": {
          "nextDeadline": 1,
          "deadline": 3
        },
        "sceneIncludes": [
          "1 ticks"
        ]
      },
      {
        "action": "start-unary",
        "expect": {
          "status": "running"
        },
        "sceneIncludes": [
          "Unary"
        ]
      },
      {
        "action": "advance-time",
        "expect": {
          "time": 1,
          "received": 0,
          "status": "deadline"
        },
        "sceneIncludes": [
          "deadline"
        ]
      },
      {
        "action": "observe-cancel",
        "expect": {
          "serverStopped": true
        },
        "sceneIncludes": [
          "Server stopped"
        ]
      }
    ]
  },
  {
    "name": "cancellation does not undo the committed server result",
    "config": {},
    "initial": {
      "effects": 0
    },
    "steps": [
      {
        "action": "start-stream",
        "expect": {
          "received": 0
        },
        "sceneIncludes": [
          "Streaming"
        ]
      },
      {
        "action": "advance-time",
        "expect": {
          "received": 1
        },
        "sceneIncludes": [
          "1 messages"
        ]
      },
      {
        "action": "advance-time",
        "expect": {
          "effects": 1
        },
        "sceneIncludes": [
          "1 saved Quote"
        ]
      },
      {
        "action": "cancel-call",
        "expect": {
          "effects": 1,
          "status": "complete",
          "ignoredCancels": 1
        },
        "sceneIncludes": [
          "complete",
          "1 late cancels ignored"
        ]
      }
    ]
  }
];
