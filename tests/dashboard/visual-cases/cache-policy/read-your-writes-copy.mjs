export const cases=[
  {
    "name": "Receipt-aware read avoids a stale copy after saving",
    "config": {},
    "initial": {
      "origin": 1,
      "local": 1,
      "minimum": 0,
      "observed": 0
    },
    "steps": [
      {
        "action": "save-version",
        "expect": {
          "origin": 2,
          "local": 1,
          "minimum": 2
        },
        "sceneIncludes": [
          "Receipt minimum 2"
        ]
      },
      {
        "action": "ordinary-read",
        "expect": {
          "observed": 1
        },
        "sceneIncludes": [
          "Ordinary read returned v1"
        ]
      },
      {
        "action": "session-read",
        "expect": {
          "observed": 2,
          "bypasses": 1
        },
        "sceneIncludes": [
          "Authority read meets receipt"
        ]
      }
    ]
  },
  {
    "name": "Propagation permits the local path to satisfy the same minimum",
    "config": {},
    "initial": {
      "bypasses": 0
    },
    "steps": [
      {
        "action": "save-version",
        "expect": {
          "minimum": 2
        },
        "sceneIncludes": [
          "Behind session minimum"
        ]
      },
      {
        "action": "propagate-copy",
        "expect": {
          "local": 2,
          "shared": 2
        },
        "sceneIncludes": [
          "Copies propagated"
        ]
      },
      {
        "action": "session-read",
        "expect": {
          "observed": 2,
          "bypasses": 0
        },
        "sceneIncludes": [
          "Local view meets minimum"
        ]
      }
    ]
  },
  {
    "name": "An ordinary initial read and reset have no newer receipt",
    "config": {},
    "initial": {
      "minimum": 0,
      "observed": 0
    },
    "steps": [
      {
        "action": "ordinary-read",
        "expect": {
          "observed": 1
        },
        "sceneIncludes": [
          "Ordinary read returned v1"
        ]
      },
      {
        "action": "save-version",
        "expect": {
          "minimum": 2
        },
        "sceneIncludes": [
          "Receipt minimum 2"
        ]
      }
    ]
  }
];
