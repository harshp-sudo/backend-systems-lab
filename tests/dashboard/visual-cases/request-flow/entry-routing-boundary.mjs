export const cases=[
  {
    "name": "Routes select distinct backend contracts",
    "config": {},
    "initial": {
      "staff": 0,
      "partner": 0,
      "failed": 0,
      "available": true
    },
    "steps": [
      {
        "action": "staff-request",
        "expect": {
          "staff": 1
        },
        "sceneIncludes": [
          "Staff routed to Transaction"
        ]
      },
      {
        "action": "partner-request",
        "expect": {
          "partner": 1
        },
        "sceneIncludes": [
          "Partner routed to IntegrationJob"
        ]
      }
    ]
  },
  {
    "name": "Shared entry failure affects both routes",
    "config": {},
    "initial": {
      "failed": 0
    },
    "steps": [
      {
        "action": "fail-entry",
        "expect": {
          "available": false
        },
        "sceneIncludes": [
          "Entry unavailable"
        ]
      },
      {
        "action": "staff-request",
        "expect": {
          "failed": 1,
          "staff": 0
        },
        "sceneIncludes": [
          "Gateway request failed"
        ]
      },
      {
        "action": "partner-request",
        "expect": {
          "failed": 2,
          "partner": 0
        },
        "sceneIncludes": [
          "Gateway request failed"
        ]
      }
    ]
  },
  {
    "name": "Restore serves future requests; reset clears history",
    "config": {},
    "initial": {
      "staff": 0,
      "partner": 0,
      "available": true
    },
    "steps": [
      {
        "action": "fail-entry",
        "expect": {
          "available": false
        },
        "sceneIncludes": [
          "Entry unavailable"
        ]
      },
      {
        "action": "restore-entry",
        "expect": {
          "available": true
        },
        "sceneIncludes": [
          "Entry available"
        ]
      },
      {
        "action": "staff-request",
        "expect": {
          "staff": 1
        },
        "sceneIncludes": [
          "Staff routed to Transaction"
        ]
      }
    ]
  }
];
