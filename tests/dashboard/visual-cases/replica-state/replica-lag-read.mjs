export const cases=[
  {
    "name": "Replica read can lag a completed primary write",
    "config": {},
    "initial": {
      "primary": 1,
      "replica": 1,
      "lag": 0,
      "read": 0
    },
    "steps": [
      {
        "action": "write-version",
        "expect": {
          "primary": 2,
          "replica": 1,
          "lag": 1
        },
        "sceneIncludes": [
          "Version 2",
          "Version 1"
        ]
      },
      {
        "action": "read-replica",
        "expect": {
          "read": 1
        },
        "sceneIncludes": [
          "Returned 1"
        ]
      },
      {
        "action": "apply-log",
        "expect": {
          "replica": 2,
          "lag": 0
        },
        "sceneIncludes": [
          "Version 2"
        ]
      },
      {
        "action": "read-replica",
        "expect": {
          "read": 2
        },
        "sceneIncludes": [
          "Returned 2"
        ]
      }
    ]
  },
  {
    "name": "Primary routing can satisfy this known minimum version",
    "config": {},
    "initial": {
      "read": 0
    },
    "steps": [
      {
        "action": "write-version",
        "expect": {
          "primary": 2
        },
        "sceneIncludes": [
          "Version 2"
        ]
      },
      {
        "action": "read-primary",
        "expect": {
          "read": 2,
          "lag": 1
        },
        "sceneIncludes": [
          "Primary read",
          "Returned 2"
        ]
      }
    ]
  },
  {
    "name": "Multiple pending writes and reset preserve the actual replay gap",
    "config": {},
    "initial": {
      "primary": 1,
      "replica": 1
    },
    "steps": [
      {
        "action": "write-version",
        "expect": {
          "primary": 2
        },
        "sceneIncludes": [
          "Version 2"
        ]
      },
      {
        "action": "write-version",
        "expect": {
          "primary": 3,
          "lag": 2
        },
        "sceneIncludes": [
          "Version 3"
        ]
      },
      {
        "action": "read-replica",
        "expect": {
          "read": 1
        },
        "sceneIncludes": [
          "Returned 1"
        ]
      }
    ]
  }
];
