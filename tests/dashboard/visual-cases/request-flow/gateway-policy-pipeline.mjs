export const cases=[
  {
    "name": "valid entry still meets service authorization",
    "config": {},
    "initial": {
      "routed": 0
    },
    "steps": [
      {
        "action": "send-request",
        "expect": {
          "routed": 1,
          "status": 200
        },
        "sceneIncludes": [
          "Transaction allowed"
        ]
      }
    ]
  },
  {
    "name": "scope gate blocks before routing",
    "config": {},
    "initial": {
      "routed": 0
    },
    "steps": [
      {
        "action": "remove-scope",
        "expect": {
          "scope": false
        },
        "sceneIncludes": [
          "Scope missing"
        ]
      },
      {
        "action": "send-request",
        "expect": {
          "routed": 0,
          "status": 403
        },
        "sceneIncludes": [
          "Token scope denied"
        ]
      }
    ]
  },
  {
    "name": "reset and independent shape quota object boundaries",
    "config": {},
    "initial": {
      "routed": 0,
      "quota": 1
    },
    "steps": [
      {
        "action": "invalid-input",
        "expect": {
          "shape": false
        },
        "sceneIncludes": [
          "Malformed body"
        ]
      },
      {
        "action": "send-request",
        "expect": {
          "status": 400,
          "routed": 0
        },
        "sceneIncludes": [
          "Validation denied"
        ]
      },
      {
        "action": "restore-request",
        "expect": {
          "shape": true
        },
        "sceneIncludes": [
          "Valid body"
        ]
      },
      {
        "action": "other-organization",
        "expect": {
          "organizationMatch": false
        },
        "sceneIncludes": [
          "Organization B"
        ]
      },
      {
        "action": "send-request",
        "expect": {
          "status": 403,
          "routed": 1
        },
        "sceneIncludes": [
          "Service authorization denied"
        ]
      }
    ]
  }
];
