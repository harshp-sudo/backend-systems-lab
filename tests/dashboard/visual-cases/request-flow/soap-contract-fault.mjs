export const cases=[
  {
    "name": "valid envelope reaches Calculation Engine",
    "config": {},
    "initial": {
      "calls": 0,
      "fault": "none"
    },
    "steps": [
      {
        "action": "send-envelope",
        "expect": {
          "calls": 1,
          "fault": "none"
        },
        "sceneIncludes": [
          "1 calculation"
        ]
      }
    ]
  },
  {
    "name": "mandatory unknown header faults before execution",
    "config": {},
    "initial": {
      "calls": 0
    },
    "steps": [
      {
        "action": "unknown-header",
        "expect": {
          "understood": false
        },
        "sceneIncludes": [
          "Unknown mandatory header"
        ]
      },
      {
        "action": "send-envelope",
        "expect": {
          "calls": 0,
          "fault": "MustUnderstand"
        },
        "sceneIncludes": [
          "MustUnderstand"
        ]
      }
    ]
  },
  {
    "name": "invalid body can be repaired without weakening contract",
    "config": {},
    "initial": {
      "calls": 0,
      "validBody": true
    },
    "steps": [
      {
        "action": "invalid-body",
        "expect": {
          "validBody": false
        },
        "sceneIncludes": [
          "Amount missing"
        ]
      },
      {
        "action": "send-envelope",
        "expect": {
          "calls": 0,
          "fault": "Sender"
        },
        "sceneIncludes": [
          "Sender"
        ]
      },
      {
        "action": "repair-contract",
        "expect": {
          "validBody": true,
          "fault": "none"
        },
        "sceneIncludes": [
          "Amount 3000000 cents"
        ]
      },
      {
        "action": "send-envelope",
        "expect": {
          "calls": 1
        },
        "sceneIncludes": [
          "1 calculation"
        ]
      }
    ]
  }
];
