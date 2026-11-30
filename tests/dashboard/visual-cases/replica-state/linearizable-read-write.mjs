export const cases=[
  {
    "name": "A later connected read sees completed version 8",
    "config": {},
    "initial": {
      "committedVersion": 7,
      "returnedVersion": 7
    },
    "steps": [
      {
        "action": "write",
        "expect": {
          "committedVersion": 8
        },
        "sceneIncludes": [
          "version 8"
        ]
      },
      {
        "action": "read",
        "expect": {
          "returnedVersion": 8,
          "refused": 0,
          "violations": 0
        },
        "sceneIncludes": [
          "respects this history"
        ]
      }
    ]
  },
  {
    "name": "Isolation refuses unsupported authority; forced stale value is invalid",
    "config": {},
    "initial": {
      "violations": 0
    },
    "steps": [
      {
        "action": "delay",
        "expect": {
          "refused": 0
        },
        "sceneIncludes": [
          "isolated"
        ]
      },
      {
        "action": "write",
        "expect": {
          "committedVersion": 8,
          "replicaVersion": 7
        },
        "sceneIncludes": [
          "local version 7"
        ]
      },
      {
        "action": "read",
        "expect": {
          "returnedVersion": 0,
          "refused": 1
        },
        "sceneIncludes": [
          "refused"
        ]
      },
      {
        "action": "unsafe-read",
        "expect": {
          "returnedVersion": 7,
          "refused": 0,
          "violations": 1
        },
        "sceneIncludes": [
          "invalid current-read history"
        ]
      }
    ]
  },
  {
    "name": "Reconnection restores eligible current read and reset returns version 7",
    "config": {},
    "initial": {
      "committedVersion": 7,
      "replicaVersion": 7
    },
    "steps": [
      {
        "action": "delay",
        "expect": {
          "returnedVersion": 7
        },
        "sceneIncludes": [
          "isolated"
        ]
      },
      {
        "action": "write",
        "expect": {
          "committedVersion": 8
        },
        "sceneIncludes": [
          "version 8"
        ]
      },
      {
        "action": "reconnect",
        "expect": {
          "replicaVersion": 8
        },
        "sceneIncludes": [
          "connected"
        ]
      },
      {
        "action": "read",
        "expect": {
          "returnedVersion": 8,
          "refused": 0
        },
        "sceneIncludes": [
          "version 8"
        ]
      }
    ]
  }
];
