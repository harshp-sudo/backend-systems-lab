export const cases=[
  {
    "name": "Normal window meets this bounded demand",
    "config": {},
    "initial": {
      "intended": 0,
      "completed": 0
    },
    "steps": [
      {
        "action": "run",
        "expect": {
          "intended": 6,
          "delivered": 6,
          "completed": 6,
          "queued": 0,
          "p95Intervals": 1
        },
        "sceneIncludes": [
          "6 / 6 delivered",
          "p95 1 intervals"
        ]
      }
    ]
  },
  {
    "name": "Open high arrivals expose growing queue",
    "config": {},
    "initial": {
      "queued": 0
    },
    "steps": [
      {
        "action": "high",
        "expect": {
          "intended": 0
        },
        "sceneIncludes": [
          "0 / 0 delivered"
        ]
      },
      {
        "action": "run",
        "expect": {
          "intended": 18,
          "delivered": 18,
          "completed": 12,
          "queued": 6,
          "p95Intervals": 2
        },
        "sceneIncludes": [
          "6 queued after window"
        ]
      }
    ]
  },
  {
    "name": "Generator bottleneck can make completed latency look better",
    "config": {},
    "initial": {
      "missed": 0
    },
    "steps": [
      {
        "action": "high",
        "expect": {
          "intended": 0
        },
        "sceneIncludes": [
          "0 / 0 delivered"
        ]
      },
      {
        "action": "generator",
        "expect": {
          "delivered": 0
        },
        "sceneIncludes": [
          "0 / 0 delivered"
        ]
      },
      {
        "action": "run",
        "expect": {
          "intended": 18,
          "delivered": 9,
          "missed": 9,
          "completed": 9,
          "queued": 0,
          "p95Intervals": 1
        },
        "sceneIncludes": [
          "9 intended arrivals missed",
          "p95 1 intervals"
        ]
      }
    ]
  }
];
