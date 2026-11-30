export const cases=[
  {
    "name": "both peers can send over one live session",
    "config": {},
    "initial": {
      "latest": 0,
      "applied": 0
    },
    "steps": [
      {
        "action": "client-edit",
        "expect": {
          "clientMessages": 1,
          "latest": 1,
          "applied": 1
        },
        "sceneIncludes": [
          "1 client command"
        ]
      },
      {
        "action": "server-update",
        "expect": {
          "latest": 2,
          "applied": 2
        },
        "sceneIncludes": [
          "Version 2"
        ]
      }
    ]
  },
  {
    "name": "bounded recovery notices a missing history gap",
    "config": {},
    "initial": {
      "buffered": 0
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
        "action": "server-update",
        "expect": {
          "latest": 1,
          "buffered": 1
        },
        "sceneIncludes": [
          "1 retained"
        ]
      },
      {
        "action": "server-update",
        "expect": {
          "latest": 2,
          "buffered": 2
        },
        "sceneIncludes": [
          "2 retained"
        ]
      },
      {
        "action": "server-update",
        "expect": {
          "latest": 3,
          "buffered": 2,
          "refreshRequired": true
        },
        "sceneIncludes": [
          "Refresh required"
        ]
      },
      {
        "action": "reconnect",
        "expect": {
          "connected": true,
          "applied": 0
        },
        "sceneIncludes": [
          "Refresh required"
        ]
      },
      {
        "action": "refresh-snapshot",
        "expect": {
          "applied": 3,
          "buffered": 0,
          "refreshRequired": false
        },
        "sceneIncludes": [
          "Applied 3"
        ]
      }
    ]
  },
  {
    "name": "application replay recovers a bounded disconnect",
    "config": {},
    "initial": {
      "applied": 0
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
        "action": "server-update",
        "expect": {
          "buffered": 1
        },
        "sceneIncludes": [
          "1 retained"
        ]
      },
      {
        "action": "reconnect",
        "expect": {
          "applied": 1,
          "buffered": 0
        },
        "sceneIncludes": [
          "Applied 1"
        ]
      }
    ]
  }
];
