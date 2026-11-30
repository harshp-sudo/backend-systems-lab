export const cases=[
  {
    "name": "Connected current read sees completed disable",
    "config": {},
    "initial": {
      "partitioned": 0,
      "aDisabled": 0,
      "bDisabled": 0
    },
    "steps": [
      {
        "action": "write-disable",
        "expect": {
          "aDisabled": 1,
          "bDisabled": 1
        },
        "sceneIncludes": [
          "disabled",
          "disable acknowledged"
        ]
      },
      {
        "action": "read-authority",
        "expect": {
          "violations": 0,
          "refused": 0
        },
        "sceneIncludes": [
          "B returned disabled"
        ]
      }
    ]
  },
  {
    "name": "Partition plus local response violates completed-before-read order",
    "config": {},
    "initial": {
      "violations": 0
    },
    "steps": [
      {
        "action": "partition",
        "expect": {
          "partitioned": 1
        },
        "sceneIncludes": [
          "partitioned"
        ]
      },
      {
        "action": "write-disable",
        "expect": {
          "aDisabled": 1,
          "bDisabled": 0
        },
        "sceneIncludes": [
          "enabled"
        ]
      },
      {
        "action": "read-local",
        "expect": {
          "violations": 1
        },
        "sceneIncludes": [
          "B returned enabled",
          "history violated linearizability"
        ]
      },
      {
        "action": "heal",
        "expect": {
          "partitioned": 0,
          "bDisabled": 1,
          "violations": 1
        },
        "sceneIncludes": [
          "history violated linearizability"
        ]
      },
      {
        "action": "read-local",
        "expect": {
          "violations": 1
        },
        "sceneIncludes": [
          "B returned disabled",
          "history violated linearizability"
        ]
      }
    ]
  },
  {
    "name": "Refuse unsafe current read, heal, and reset without invented success",
    "config": {},
    "initial": {
      "refused": 0
    },
    "steps": [
      {
        "action": "partition",
        "expect": {
          "partitioned": 1
        },
        "sceneIncludes": [
          "partitioned"
        ]
      },
      {
        "action": "write-disable",
        "expect": {
          "bDisabled": 0
        },
        "sceneIncludes": [
          "enabled"
        ]
      },
      {
        "action": "read-authority",
        "expect": {
          "refused": 1,
          "violations": 0
        },
        "sceneIncludes": [
          "B refuses current read"
        ]
      },
      {
        "action": "heal",
        "expect": {
          "partitioned": 0,
          "bDisabled": 1
        },
        "sceneIncludes": [
          "connected",
          "disabled"
        ]
      }
    ]
  }
];
