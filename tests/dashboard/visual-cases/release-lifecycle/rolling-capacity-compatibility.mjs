export const cases=[
  {
    "name": "Readiness precedes replacing ready old capacity",
    "config": {},
    "initial": {
      "old": 4,
      "ready": 4
    },
    "steps": [
      {
        "action": "create",
        "expect": {
          "new": 1,
          "ready": 4,
          "physical": 5
        },
        "sceneIncludes": [
          "0 / 1 ready"
        ]
      },
      {
        "action": "retire",
        "expect": {
          "old": 4,
          "ready": 4
        },
        "sceneIncludes": [
          "4 ready"
        ]
      },
      {
        "action": "ready",
        "expect": {
          "newReady": 1,
          "ready": 5
        },
        "sceneIncludes": [
          "1 / 1 ready"
        ]
      },
      {
        "action": "retire",
        "expect": {
          "old": 3,
          "ready": 4,
          "terminating": 1,
          "physical": 5
        },
        "sceneIncludes": [
          "1 terminating"
        ]
      }
    ]
  },
  {
    "name": "Zero room stalls until availability trade-off is explicit",
    "config": {},
    "initial": {
      "minimumReady": 4
    },
    "steps": [
      {
        "action": "zero-surge",
        "expect": {
          "new": 0
        },
        "sceneIncludes": [
          "surge 0"
        ]
      },
      {
        "action": "create",
        "expect": {
          "new": 0
        },
        "sceneIncludes": [
          "0 / 0 ready"
        ]
      },
      {
        "action": "retire",
        "expect": {
          "old": 4
        },
        "sceneIncludes": [
          "4 ready"
        ]
      },
      {
        "action": "unavailable",
        "expect": {
          "minimumReady": 3
        },
        "sceneIncludes": [
          "unavailable 1"
        ]
      },
      {
        "action": "retire",
        "expect": {
          "old": 3,
          "ready": 3
        },
        "sceneIncludes": [
          "3 ready"
        ]
      },
      {
        "action": "create",
        "expect": {
          "new": 1,
          "ready": 3
        },
        "sceneIncludes": [
          "0 / 1 ready"
        ]
      }
    ]
  },
  {
    "name": "Incompatible candidate does not count as ready and reset restores old version",
    "config": {},
    "initial": {
      "newReady": 0
    },
    "steps": [
      {
        "action": "create",
        "expect": {
          "new": 1
        },
        "sceneIncludes": [
          "0 / 1 ready"
        ]
      },
      {
        "action": "incompatible",
        "expect": {
          "newReady": 0
        },
        "sceneIncludes": [
          "format incompatible"
        ]
      },
      {
        "action": "ready",
        "expect": {
          "ready": 4,
          "newReady": 0
        },
        "sceneIncludes": [
          "format incompatible"
        ]
      },
      {
        "action": "retire",
        "expect": {
          "old": 4
        },
        "sceneIncludes": [
          "4 ready"
        ]
      }
    ]
  }
];
