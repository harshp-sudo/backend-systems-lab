export const cases=[
  {
    "name": "Baseline source deltas sum to an interval rate",
    "config": {},
    "initial": {
      "currentCounterTotal": 370,
      "perSeriesRate": 7,
      "possibleSeries": 24
    },
    "steps": [
      {
        "action": "users",
        "expect": {
          "perSeriesRate": 7,
          "possibleSeries": 24000
        },
        "sceneIncludes": [
          "24000 possible series"
        ]
      }
    ]
  },
  {
    "name": "Per-series reset handling avoids a negative aggregate rate",
    "config": {},
    "initial": {
      "resets": 0
    },
    "steps": [
      {
        "action": "counter-reset",
        "expect": {
          "resets": 1,
          "currentCounterTotal": 265,
          "perSeriesRate": 3.5,
          "naiveAggregateRate": -10.5
        },
        "sceneIncludes": [
          "140 to 5",
          "-10.5/s naive aggregate delta"
        ]
      }
    ]
  },
  {
    "name": "Repeated dimensions do not grow unboundedly and reset restores base sample",
    "config": {},
    "initial": {
      "possibleSeries": 24
    },
    "steps": [
      {
        "action": "users",
        "expect": {
          "possibleSeries": 24000
        },
        "sceneIncludes": [
          "1000 Users"
        ]
      },
      {
        "action": "users",
        "expect": {
          "possibleSeries": 24000
        },
        "sceneIncludes": [
          "24000 possible series"
        ]
      },
      {
        "action": "counter-reset",
        "expect": {
          "perSeriesRate": 3.5
        },
        "sceneIncludes": [
          "0.5/s reset-aware interval rate"
        ]
      }
    ]
  }
];
