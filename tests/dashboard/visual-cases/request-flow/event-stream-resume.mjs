export const cases=[
  {
    "name": "Last-Event-ID replays within retained history",
    "config": {},
    "initial": {
      "head": 0,
      "lastApplied": 0
    },
    "steps": [
      {
        "action": "emit-progress",
        "expect": {
          "head": 1,
          "lastApplied": 1
        },
        "sceneIncludes": [
          "Event 1"
        ]
      },
      {
        "action": "disconnect",
        "expect": {
          "connected": false
        },
        "sceneIncludes": [
          "Disconnected"
        ]
      },
      {
        "action": "emit-progress",
        "expect": {
          "head": 2,
          "lastApplied": 1
        },
        "sceneIncludes": [
          "Event 2"
        ]
      },
      {
        "action": "resume-stream",
        "expect": {
          "lastApplied": 2,
          "refreshRequired": false
        },
        "sceneIncludes": [
          "Cursor 2"
        ]
      }
    ]
  },
  {
    "name": "retention expiry requires authoritative refresh",
    "config": {},
    "initial": {
      "lastApplied": 0
    },
    "steps": [
      {
        "action": "disconnect",
        "expect": {
          "connected": false
        },
        "sceneIncludes": [
          "Disconnected"
        ]
      },
      {
        "action": "emit-progress",
        "expect": {
          "head": 1
        },
        "sceneIncludes": [
          "Event 1"
        ]
      },
      {
        "action": "emit-progress",
        "expect": {
          "head": 2
        },
        "sceneIncludes": [
          "Event 2"
        ]
      },
      {
        "action": "emit-progress",
        "expect": {
          "head": 3,
          "retainedFrom": 2
        },
        "sceneIncludes": [
          "Retained from 2"
        ]
      },
      {
        "action": "resume-stream",
        "expect": {
          "refreshRequired": true,
          "lastApplied": 0
        },
        "sceneIncludes": [
          "Refresh required"
        ]
      },
      {
        "action": "refresh-status",
        "expect": {
          "lastApplied": 3,
          "refreshRequired": false
        },
        "sceneIncludes": [
          "Cursor 3"
        ]
      }
    ]
  },
  {
    "name": "reset restores a fresh one-way stream",
    "config": {},
    "initial": {
      "head": 0,
      "lastApplied": 0,
      "connected": true
    },
    "steps": [
      {
        "action": "emit-progress",
        "expect": {
          "head": 1,
          "lastApplied": 1
        },
        "sceneIncludes": [
          "Cursor 1"
        ]
      }
    ]
  }
];
