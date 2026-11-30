export const cases=[
  {
    "name": "A completed write followed by refused isolated read",
    "config": {},
    "initial": {
      "a": 1,
      "b": 1,
      "reads": 0,
      "blocked": 0
    },
    "steps": [
      {
        "action": "partition-nodes",
        "expect": {
          "partitioned": true
        },
        "sceneIncludes": [
          "Database link partitioned"
        ]
      },
      {
        "action": "write-a",
        "expect": {
          "a": 2,
          "b": 1
        },
        "sceneIncludes": [
          "Register 2",
          "Register 1"
        ]
      },
      {
        "action": "read-b",
        "expect": {
          "reads": 0,
          "blocked": 1
        },
        "sceneIncludes": [
          "B read refused"
        ]
      }
    ]
  },
  {
    "name": "Returning old B value is available under a weaker contract",
    "config": {},
    "initial": {
      "observed": 0
    },
    "steps": [
      {
        "action": "partition-nodes",
        "expect": {
          "partitioned": true
        },
        "sceneIncludes": [
          "Database link partitioned"
        ]
      },
      {
        "action": "write-a",
        "expect": {
          "a": 2
        },
        "sceneIncludes": [
          "Write 2 completed"
        ]
      },
      {
        "action": "allow-stale",
        "expect": {
          "reads": 0
        },
        "sceneIncludes": [
          "Stale-read contract selected"
        ]
      },
      {
        "action": "read-b",
        "expect": {
          "reads": 1,
          "observed": 1
        },
        "sceneIncludes": [
          "B returned 1"
        ]
      }
    ]
  },
  {
    "name": "Healing updates B; reset restores the original register history",
    "config": {},
    "initial": {
      "a": 1,
      "b": 1
    },
    "steps": [
      {
        "action": "partition-nodes",
        "expect": {
          "partitioned": true
        },
        "sceneIncludes": [
          "Database link partitioned"
        ]
      },
      {
        "action": "write-a",
        "expect": {
          "a": 2,
          "b": 1
        },
        "sceneIncludes": [
          "Register 2"
        ]
      },
      {
        "action": "heal-link",
        "expect": {
          "b": 2,
          "partitioned": false
        },
        "sceneIncludes": [
          "Replicas caught up"
        ]
      },
      {
        "action": "read-b",
        "expect": {
          "observed": 2,
          "reads": 1
        },
        "sceneIncludes": [
          "B returned 2"
        ]
      }
    ]
  }
];
