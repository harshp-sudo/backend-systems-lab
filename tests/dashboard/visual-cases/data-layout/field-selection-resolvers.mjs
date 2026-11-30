export const cases=[
  {
    "name": "selection shape is separate from backend work",
    "config": {},
    "initial": {
      "selectedFields": 2,
      "backendCalls": 1
    },
    "steps": [
      {
        "action": "select-customer",
        "expect": {
          "selectedFields": 3,
          "backendCalls": 4
        },
        "sceneIncludes": [
          "customer.displayName",
          "4 calls"
        ]
      },
      {
        "action": "enable-batching",
        "expect": {
          "selectedFields": 3,
          "backendCalls": 2
        },
        "sceneIncludes": [
          "2 calls"
        ]
      }
    ]
  },
  {
    "name": "batching does not add unselected customer fields",
    "config": {},
    "initial": {
      "backendCalls": 1
    },
    "steps": [
      {
        "action": "enable-batching",
        "expect": {
          "selectedFields": 2,
          "backendCalls": 1
        },
        "sceneIncludes": [
          "Request-scoped batching"
        ]
      },
      {
        "action": "select-customer",
        "expect": {
          "backendCalls": 2
        },
        "sceneIncludes": [
          "customer.displayName"
        ]
      }
    ]
  },
  {
    "name": "reset returns summary-only selection",
    "config": {},
    "initial": {
      "selectedFields": 2,
      "backendCalls": 1
    },
    "steps": [
      {
        "action": "select-customer",
        "expect": {
          "backendCalls": 4
        },
        "sceneIncludes": [
          "4 calls"
        ]
      },
      {
        "action": "select-summary",
        "expect": {
          "selectedFields": 2,
          "backendCalls": 1
        },
        "sceneIncludes": [
          "id, totalCents"
        ]
      }
    ]
  }
];
