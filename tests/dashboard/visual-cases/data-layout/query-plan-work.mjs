export const cases=[
  {
    "name": "Selective access preserves identities and reduces examined rows",
    "config": {},
    "initial": {
      "examined": 24,
      "selected": 3,
      "resultRows": 3,
      "transferredFields": 18
    },
    "steps": [
      {
        "action": "index",
        "expect": {
          "examined": 3,
          "selected": 3,
          "indexWriteUnits": 1
        },
        "sceneIncludes": [
          "T22, T19, T16",
          "3 rows examined"
        ]
      },
      {
        "action": "project",
        "expect": {
          "transferredFields": 6
        },
        "sceneIncludes": [
          "6 fields"
        ]
      }
    ]
  },
  {
    "name": "Broad index path can do more synthetic fetch work",
    "config": {},
    "initial": {
      "rowFetchWork": 24
    },
    "steps": [
      {
        "action": "index",
        "expect": {
          "rowFetchWork": 6
        },
        "sceneIncludes": [
          "organization/date index"
        ]
      },
      {
        "action": "broad",
        "expect": {
          "selected": 24,
          "examined": 24,
          "rowFetchWork": 48
        },
        "sceneIncludes": [
          "24 selected Transactions",
          "authorized cross-organization admin"
        ]
      }
    ]
  },
  {
    "name": "Join duplicates parent transfer and reset restores base page",
    "config": {},
    "initial": {
      "resultRows": 3
    },
    "steps": [
      {
        "action": "join",
        "expect": {
          "resultRows": 6,
          "transferredFields": 36
        },
        "sceneIncludes": [
          "two fees duplicate parent fields"
        ]
      },
      {
        "action": "project",
        "expect": {
          "transferredFields": 12,
          "selected": 3
        },
        "sceneIncludes": [
          "12 fields"
        ]
      }
    ]
  }
];
