export const cases=[
  {
    "name": "Demand changes recommendation before ready capacity",
    "config": {},
    "initial": {
      "desired": 2,
      "ready": 2,
      "utilizationPercent": 50
    },
    "steps": [
      {
        "action": "demand",
        "expect": {
          "cpuDemand": 3,
          "ready": 2,
          "utilizationPercent": 150
        },
        "sceneIncludes": [
          "150% observed utilization"
        ]
      },
      {
        "action": "evaluate",
        "expect": {
          "desired": 6,
          "ready": 2,
          "pending": 4
        },
        "sceneIncludes": [
          "6 desired",
          "4 awaiting warmup"
        ]
      },
      {
        "action": "warmup",
        "expect": {
          "ready": 3,
          "pending": 3,
          "oracleSessions": 36
        },
        "sceneIncludes": [
          "36 / 48 potential sessions"
        ]
      }
    ]
  },
  {
    "name": "Request denominator changes at constant physical demand",
    "config": {},
    "initial": {
      "cpuDemand": 1,
      "cpuRequest": 1
    },
    "steps": [
      {
        "action": "request",
        "expect": {
          "cpuDemand": 1,
          "cpuRequest": 0.5,
          "utilizationPercent": 100
        },
        "sceneIncludes": [
          "100% observed utilization"
        ]
      },
      {
        "action": "evaluate",
        "expect": {
          "desired": 4,
          "ready": 2
        },
        "sceneIncludes": [
          "4 desired"
        ]
      }
    ]
  },
  {
    "name": "Ready scale-out can exceed Oracle budget; reset restores initial envelope",
    "config": {},
    "initial": {
      "overBudget": 0
    },
    "steps": [
      {
        "action": "demand",
        "expect": {
          "cpuDemand": 3
        },
        "sceneIncludes": [
          "150%"
        ]
      },
      {
        "action": "evaluate",
        "expect": {
          "desired": 6
        },
        "sceneIncludes": [
          "6 desired"
        ]
      },
      {
        "action": "warmup",
        "expect": {
          "ready": 3
        },
        "sceneIncludes": [
          "3 ready"
        ]
      },
      {
        "action": "warmup",
        "expect": {
          "ready": 4,
          "oracleSessions": 48,
          "overBudget": 0
        },
        "sceneIncludes": [
          "48 / 48 potential sessions"
        ]
      },
      {
        "action": "warmup",
        "expect": {
          "ready": 5,
          "overBudget": 1
        },
        "sceneIncludes": [
          "over budget"
        ]
      },
      {
        "action": "warmup",
        "expect": {
          "ready": 6,
          "oracleSessions": 72
        },
        "sceneIncludes": [
          "72 / 48 potential sessions"
        ]
      },
      {
        "action": "warmup",
        "expect": {
          "ready": 6
        },
        "sceneIncludes": [
          "6 ready"
        ]
      }
    ]
  }
];
