export const cases=[
  {
    "name": "Slow service increases occupancy at the same rate",
    "config": {},
    "initial": {
      "arrivalRate": 10,
      "meanActiveDemand": 2
    },
    "steps": [
      {
        "action": "slow",
        "expect": {
          "arrivalRate": 10,
          "meanActiveDemand": 20,
          "activeBound": 20
        },
        "sceneIncludes": [
          "20 mean active demand"
        ]
      }
    ]
  },
  {
    "name": "Concurrency gate exposes unserviceable offered rate",
    "config": {},
    "initial": {
      "excessRate": 0
    },
    "steps": [
      {
        "action": "slow",
        "expect": {
          "meanActiveDemand": 20
        },
        "sceneIncludes": [
          "2 seconds"
        ]
      },
      {
        "action": "gate",
        "expect": {
          "activeBound": 5,
          "sustainableAdmittedRate": 2.5,
          "excessRate": 7.5
        },
        "sceneIncludes": [
          "5 slots enabled",
          "2.5/s sustainable admission"
        ]
      }
    ]
  },
  {
    "name": "Fast recovery restores admitted rate without altering quota",
    "config": {},
    "initial": {
      "serviceSeconds": 0.2
    },
    "steps": [
      {
        "action": "slow",
        "expect": {
          "meanActiveDemand": 20
        },
        "sceneIncludes": [
          "20 mean active demand"
        ]
      },
      {
        "action": "gate",
        "expect": {
          "excessRate": 7.5
        },
        "sceneIncludes": [
          "7.5/s"
        ]
      },
      {
        "action": "fast",
        "expect": {
          "arrivalRate": 10,
          "meanActiveDemand": 2,
          "excessRate": 0,
          "sustainableAdmittedRate": 10
        },
        "sceneIncludes": [
          "0.2 seconds"
        ]
      }
    ]
  }
];
