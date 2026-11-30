export const cases=[
  {
    "name": "resume catches up inside retained window",
    "config": {},
    "initial": {
      "head": 0,
      "cursor": 0
    },
    "steps": [
      {
        "action": "pause-consumer",
        "expect": {
          "paused": true
        },
        "sceneIncludes": [
          "Paused"
        ]
      },
      {
        "action": "append-event",
        "expect": {
          "head": 1
        },
        "sceneIncludes": [
          "Head 1"
        ]
      },
      {
        "action": "resume-consumer",
        "expect": {
          "paused": false
        },
        "sceneIncludes": [
          "Running"
        ]
      },
      {
        "action": "consume-event",
        "expect": {
          "cursor": 1,
          "lag": 0
        },
        "sceneIncludes": [
          "Cursor 1"
        ]
      }
    ]
  },
  {
    "name": "retention gap requires bootstrap instead of silent skip",
    "config": {},
    "initial": {
      "floor": 0
    },
    "steps": [
      {
        "action": "pause-consumer",
        "expect": {
          "paused": true
        },
        "sceneIncludes": [
          "Paused"
        ]
      },
      {
        "action": "append-event",
        "expect": {
          "head": 1
        },
        "sceneIncludes": [
          "Head 1"
        ]
      },
      {
        "action": "append-event",
        "expect": {
          "head": 2
        },
        "sceneIncludes": [
          "Head 2"
        ]
      },
      {
        "action": "append-event",
        "expect": {
          "head": 3,
          "floor": 1
        },
        "sceneIncludes": [
          "Start offset 1"
        ]
      },
      {
        "action": "resume-consumer",
        "expect": {
          "paused": false
        },
        "sceneIncludes": [
          "Running"
        ]
      },
      {
        "action": "consume-event",
        "expect": {
          "gap": true,
          "cursor": 0
        },
        "sceneIncludes": [
          "Bootstrap required"
        ]
      },
      {
        "action": "bootstrap-snapshot",
        "expect": {
          "cursor": 3,
          "gap": false,
          "lag": 0
        },
        "sceneIncludes": [
          "Cursor 3"
        ]
      }
    ]
  },
  {
    "name": "reset restores no history and active consumer",
    "config": {},
    "initial": {
      "head": 0,
      "cursor": 0,
      "paused": false
    },
    "steps": [
      {
        "action": "append-event",
        "expect": {
          "head": 1
        },
        "sceneIncludes": [
          "Head 1"
        ]
      },
      {
        "action": "consume-event",
        "expect": {
          "cursor": 1
        },
        "sceneIncludes": [
          "Cursor 1"
        ]
      }
    ]
  }
];
