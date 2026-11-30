export const cases=[
  {
    "name": "Delayed maintenance leaves a visible old fee",
    "config": {},
    "initial": {
      "fee": 100,
      "projectedFee": 100,
      "lag": 0,
      "reads": 0
    },
    "steps": [
      {
        "action": "update-fee",
        "expect": {
          "fee": 120,
          "projectedFee": 100,
          "lag": 1
        },
        "sceneIncludes": [
          "120",
          "100"
        ]
      },
      {
        "action": "read-projection",
        "expect": {
          "reads": 1,
          "lag": 1
        },
        "sceneIncludes": [
          "Quote read projection"
        ]
      },
      {
        "action": "refresh-projection",
        "expect": {
          "projectedFee": 120,
          "lag": 0
        },
        "sceneIncludes": [
          "120",
          "2"
        ]
      }
    ]
  },
  {
    "name": "Repeated reads cannot repair a delayed projection",
    "config": {},
    "initial": {
      "reads": 0
    },
    "steps": [
      {
        "action": "update-fee",
        "expect": {
          "lag": 1
        },
        "sceneIncludes": [
          "100"
        ]
      },
      {
        "action": "read-projection",
        "expect": {
          "reads": 1,
          "lag": 1
        },
        "sceneIncludes": [
          "100"
        ]
      },
      {
        "action": "read-projection",
        "expect": {
          "reads": 2,
          "lag": 1
        },
        "sceneIncludes": [
          "100"
        ]
      }
    ]
  },
  {
    "name": "Refresh is idempotent; reset restores the original source and copy",
    "config": {},
    "initial": {
      "fee": 100,
      "lag": 0
    },
    "steps": [
      {
        "action": "update-fee",
        "expect": {
          "fee": 120
        },
        "sceneIncludes": [
          "120"
        ]
      },
      {
        "action": "refresh-projection",
        "expect": {
          "lag": 0,
          "projectedFee": 120
        },
        "sceneIncludes": [
          "120"
        ]
      },
      {
        "action": "refresh-projection",
        "expect": {
          "lag": 0,
          "projectedFee": 120
        },
        "sceneIncludes": [
          "120"
        ]
      }
    ]
  }
];
