export const cases=[
  {
    "name": "bound input remains data including SQL-looking characters",
    "config": {},
    "initial": {
      "structureChanged": false
    },
    "steps": [
      {
        "action": "use-inert-fragment",
        "expect": {
          "fragment": true
        },
        "sceneIncludes": [
          "SQL-looking value"
        ]
      },
      {
        "action": "bind-values",
        "expect": {
          "structureChanged": false
        },
        "sceneIncludes": [
          "Value node only"
        ]
      }
    ]
  },
  {
    "name": "concatenation lets untrusted data change symbolic predicate",
    "config": {},
    "initial": {
      "bound": true
    },
    "steps": [
      {
        "action": "use-inert-fragment",
        "expect": {
          "fragment": true
        },
        "sceneIncludes": [
          "SQL-looking value"
        ]
      },
      {
        "action": "concatenate-input",
        "expect": {
          "bound": false,
          "structureChanged": true
        },
        "sceneIncludes": [
          "OR predicate added"
        ]
      },
      {
        "action": "bind-values",
        "expect": {
          "bound": true,
          "structureChanged": false
        },
        "sceneIncludes": [
          "Value node only"
        ]
      }
    ]
  },
  {
    "name": "structural sort choices need an application allowlist",
    "config": {},
    "initial": {
      "sortAllowed": true
    },
    "steps": [
      {
        "action": "unsupported-sort",
        "expect": {
          "sortAllowed": false,
          "rejected": true
        },
        "sceneIncludes": [
          "Sort rejected"
        ]
      }
    ]
  }
];
