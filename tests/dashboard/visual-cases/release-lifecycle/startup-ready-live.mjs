export const cases=[
  {
    "name": "Startup completion enables ready traffic",
    "config": {},
    "initial": {
      "startup": 0,
      "ready": 0,
      "live": 1,
      "restartNeeded": 0
    },
    "steps": [
      {
        "action": "started",
        "expect": {
          "startup": 1,
          "ready": 1
        },
        "sceneIncludes": [
          "accept traffic",
          "completed"
        ]
      }
    ]
  },
  {
    "name": "Dependency outage does not imply restart",
    "config": {},
    "initial": {
      "live": 1
    },
    "steps": [
      {
        "action": "started",
        "expect": {
          "ready": 1
        },
        "sceneIncludes": [
          "accept traffic"
        ]
      },
      {
        "action": "dependency",
        "expect": {
          "ready": 0,
          "live": 1,
          "restartNeeded": 0
        },
        "sceneIncludes": [
          "Oracle path unavailable",
          "restart not requested"
        ]
      },
      {
        "action": "restore",
        "expect": {
          "ready": 1
        },
        "sceneIncludes": [
          "accept traffic"
        ]
      }
    ]
  },
  {
    "name": "Local hang justifies restart after startup; reset differs from dependency repair",
    "config": {},
    "initial": {
      "restartNeeded": 0
    },
    "steps": [
      {
        "action": "started",
        "expect": {
          "startup": 1
        },
        "sceneIncludes": [
          "completed"
        ]
      },
      {
        "action": "hang",
        "expect": {
          "live": 0,
          "ready": 0,
          "restartNeeded": 1
        },
        "sceneIncludes": [
          "restart local process"
        ]
      },
      {
        "action": "restart",
        "expect": {
          "live": 1,
          "startup": 0,
          "ready": 0,
          "restartNeeded": 0
        },
        "sceneIncludes": [
          "still starting"
        ]
      }
    ]
  }
];
