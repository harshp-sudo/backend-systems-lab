export const cases=[
  {
    "name": "Mobile response avoids staff-only fields",
    "config": {},
    "initial": {
      "calls": 0,
      "bytes": 0,
      "responses": 0
    },
    "steps": [
      {
        "action": "mobile-view",
        "expect": {
          "calls": 2,
          "bytes": 1200,
          "responses": 1
        },
        "sceneIncludes": [
          "1200 bytes",
          "2 calls"
        ]
      },
      {
        "action": "staff-view",
        "expect": {
          "calls": 4,
          "bytes": 5000,
          "responses": 2
        },
        "sceneIncludes": [
          "5000 bytes",
          "4 calls"
        ]
      }
    ]
  },
  {
    "name": "Wrong organization scope is rejected before composition",
    "config": {},
    "initial": {
      "responses": 0
    },
    "steps": [
      {
        "action": "invalid-scope",
        "expect": {
          "calls": 0,
          "bytes": 0,
          "responses": 0
        },
        "sceneIncludes": [
          "Organization access denied"
        ]
      },
      {
        "action": "mobile-view",
        "expect": {
          "responses": 1,
          "bytes": 1200
        },
        "sceneIncludes": [
          "1200 bytes"
        ]
      }
    ]
  },
  {
    "name": "Changing experience replaces response work; reset clears it",
    "config": {},
    "initial": {
      "calls": 0,
      "bytes": 0
    },
    "steps": [
      {
        "action": "staff-view",
        "expect": {
          "calls": 4,
          "bytes": 5000
        },
        "sceneIncludes": [
          "5000 bytes"
        ]
      },
      {
        "action": "mobile-view",
        "expect": {
          "calls": 2,
          "bytes": 1200,
          "responses": 2
        },
        "sceneIncludes": [
          "1200 bytes"
        ]
      }
    ]
  }
];
