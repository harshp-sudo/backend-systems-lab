export const cases=[
  {
    "name": "Provider waiting can be slow with low CPU",
    "config": {},
    "initial": {
      "latencyMs": 100,
      "cpuPercent": 30
    },
    "steps": [
      {
        "action": "provider",
        "expect": {
          "providerWaitMs": 350,
          "latencyMs": 400,
          "cpuPercent": 30
        },
        "sceneIncludes": [
          "350 ms provider wait",
          "30% CPU"
        ]
      }
    ]
  },
  {
    "name": "CPU pressure identifies a different next investigation",
    "config": {},
    "initial": {
      "queueMs": 0
    },
    "steps": [
      {
        "action": "cpu",
        "expect": {
          "queueMs": 250,
          "latencyMs": 350,
          "cpuPercent": 90
        },
        "sceneIncludes": [
          "90% CPU",
          "250 ms queueing"
        ]
      }
    ]
  },
  {
    "name": "Errors retain the full offered denominator and reset",
    "config": {},
    "initial": {
      "offered": 10,
      "errors": 0
    },
    "steps": [
      {
        "action": "provider",
        "expect": {
          "latencyMs": 400
        },
        "sceneIncludes": [
          "400 ms traced latency"
        ]
      },
      {
        "action": "errors",
        "expect": {
          "offered": 10,
          "errors": 3
        },
        "sceneIncludes": [
          "3 errors / 10 offered"
        ]
      },
      {
        "action": "errors",
        "expect": {
          "errors": 3
        },
        "sceneIncludes": [
          "3 errors / 10 offered"
        ]
      }
    ]
  }
];
