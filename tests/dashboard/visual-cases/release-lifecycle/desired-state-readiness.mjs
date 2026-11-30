export const cases=[
  {
    "name": "Replacement traverses each lifecycle stage",
    "config": {},
    "initial": {
      "desired": 3,
      "endpoints": 3
    },
    "steps": [
      {
        "action": "delete",
        "expect": {
          "present": 2,
          "endpoints": 2
        },
        "sceneIncludes": [
          "2 Pod objects present"
        ]
      },
      {
        "action": "reconcile",
        "expect": {
          "present": 3,
          "pending": 1,
          "running": 2
        },
        "sceneIncludes": [
          "1 pending"
        ]
      },
      {
        "action": "schedule",
        "expect": {
          "scheduled": 3,
          "running": 2
        },
        "sceneIncludes": [
          "3 placed"
        ]
      },
      {
        "action": "start",
        "expect": {
          "running": 3,
          "endpoints": 2
        },
        "sceneIncludes": [
          "3 containers running"
        ]
      },
      {
        "action": "ready",
        "expect": {
          "endpoints": 3
        },
        "sceneIncludes": [
          "3 ready endpoints"
        ]
      }
    ]
  },
  {
    "name": "Scheduling constraint leaves created replacement pending",
    "config": {},
    "initial": {
      "pending": 0
    },
    "steps": [
      {
        "action": "delete",
        "expect": {
          "endpoints": 2
        },
        "sceneIncludes": [
          "2 ready endpoints"
        ]
      },
      {
        "action": "block",
        "expect": {
          "scheduled": 2
        },
        "sceneIncludes": [
          "placement blocked"
        ]
      },
      {
        "action": "reconcile",
        "expect": {
          "present": 3,
          "pending": 1
        },
        "sceneIncludes": [
          "3 Pod objects present"
        ]
      },
      {
        "action": "schedule",
        "expect": {
          "pending": 1,
          "running": 2
        },
        "sceneIncludes": [
          "placement blocked"
        ]
      },
      {
        "action": "start",
        "expect": {
          "running": 2
        },
        "sceneIncludes": [
          "2 containers running"
        ]
      }
    ]
  },
  {
    "name": "Restore placement permits progress; reset starts healthy",
    "config": {},
    "initial": {
      "endpoints": 3
    },
    "steps": [
      {
        "action": "delete",
        "expect": {
          "endpoints": 2
        },
        "sceneIncludes": [
          "2 ready endpoints"
        ]
      },
      {
        "action": "block",
        "expect": {
          "scheduled": 2
        },
        "sceneIncludes": [
          "blocked"
        ]
      },
      {
        "action": "reconcile",
        "expect": {
          "pending": 1
        },
        "sceneIncludes": [
          "3 Pod objects present"
        ]
      },
      {
        "action": "unblock",
        "expect": {
          "pending": 1
        },
        "sceneIncludes": [
          "1 pending"
        ]
      },
      {
        "action": "schedule",
        "expect": {
          "pending": 0
        },
        "sceneIncludes": [
          "3 placed"
        ]
      },
      {
        "action": "start",
        "expect": {
          "running": 3
        },
        "sceneIncludes": [
          "3 containers running"
        ]
      },
      {
        "action": "ready",
        "expect": {
          "endpoints": 3
        },
        "sceneIncludes": [
          "3 ready endpoints"
        ]
      }
    ]
  }
];
