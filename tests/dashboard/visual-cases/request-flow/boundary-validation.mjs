export const cases=[
  {
    "name": "valid Quote inputs reach domain execution",
    "config": {},
    "initial": {
      "domainCalls": 0
    },
    "steps": [
      {
        "action": "submit-quote",
        "expect": {
          "domainCalls": 1,
          "status": "accepted"
        },
        "sceneIncludes": [
          "Accepted Quote input"
        ]
      }
    ]
  },
  {
    "name": "type rejection precedes business work",
    "config": {},
    "initial": {
      "domainCalls": 0
    },
    "steps": [
      {
        "action": "wrong-type",
        "expect": {
          "amountType": "string"
        },
        "sceneIncludes": [
          "string"
        ]
      },
      {
        "action": "submit-quote",
        "expect": {
          "status": "type-error",
          "domainCalls": 0
        },
        "sceneIncludes": [
          "type-error"
        ]
      }
    ]
  },
  {
    "name": "range and relationship reject independently and reset is valid",
    "config": {},
    "initial": {
      "amountType": "number"
    },
    "steps": [
      {
        "action": "wrong-range",
        "expect": {
          "term": 0
        },
        "sceneIncludes": [
          "Term 0"
        ]
      },
      {
        "action": "submit-quote",
        "expect": {
          "status": "range-error"
        },
        "sceneIncludes": [
          "range-error"
        ]
      },
      {
        "action": "restore-input",
        "expect": {
          "term": 60
        },
        "sceneIncludes": [
          "Term 60"
        ]
      },
      {
        "action": "wrong-relation",
        "expect": {
          "down": 4000000
        },
        "sceneIncludes": [
          "Down 4000000"
        ]
      },
      {
        "action": "submit-quote",
        "expect": {
          "status": "relationship-error",
          "domainCalls": 0
        },
        "sceneIncludes": [
          "relationship-error"
        ]
      }
    ]
  }
];
