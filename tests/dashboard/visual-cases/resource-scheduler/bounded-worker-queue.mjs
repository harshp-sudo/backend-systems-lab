export const cases=[
  {
    "name": "Finite workers and queue reject excess burst",
    "config": {},
    "initial": {
      "active": 0,
      "queued": 0,
      "rejected": 0
    },
    "steps": [
      {
        "action": "burst",
        "expect": {
          "active": 2,
          "queued": 2,
          "rejected": 2
        },
        "sceneIncludes": [
          "2 / 2 queued",
          "2 rejected"
        ]
      }
    ]
  },
  {
    "name": "More workers do not create CPU capacity",
    "config": {},
    "initial": {
      "cpuCapacity": 2
    },
    "steps": [
      {
        "action": "burst",
        "expect": {
          "active": 2
        },
        "sceneIncludes": [
          "2 / 2 active"
        ]
      },
      {
        "action": "workers",
        "expect": {
          "active": 4,
          "queued": 0,
          "cpuCapacity": 2
        },
        "sceneIncludes": [
          "4 / 4 active"
        ]
      },
      {
        "action": "interval",
        "expect": {
          "completed": 2,
          "active": 2
        },
        "sceneIncludes": [
          "2 completed"
        ]
      }
    ]
  },
  {
    "name": "Repeated burst is bounded; completion drains original jobs",
    "config": {},
    "initial": {
      "completed": 0
    },
    "steps": [
      {
        "action": "burst",
        "expect": {
          "rejected": 2
        },
        "sceneIncludes": [
          "2 rejected"
        ]
      },
      {
        "action": "burst",
        "expect": {
          "active": 2,
          "queued": 2,
          "rejected": 2
        },
        "sceneIncludes": [
          "2 / 2 queued"
        ]
      },
      {
        "action": "interval",
        "expect": {
          "completed": 2,
          "active": 2,
          "queued": 0
        },
        "sceneIncludes": [
          "0 / 2 queued"
        ]
      },
      {
        "action": "interval",
        "expect": {
          "completed": 4,
          "active": 0
        },
        "sceneIncludes": [
          "4 completed"
        ]
      }
    ]
  }
];
