export const cases=[
  {
    "name": "Batches bound related read growth",
    "config": {},
    "initial": {
      "parents": 4,
      "queries": 5,
      "offerRows": 12
    },
    "steps": [
      {
        "action": "batch",
        "expect": {
          "queries": 3,
          "repeatedParentRows": 0
        },
        "sceneIncludes": [
          "3 database queries",
          "parent facts transferred separately"
        ]
      }
    ]
  },
  {
    "name": "Join saves trips but duplicates parent columns",
    "config": {},
    "initial": {
      "repeatedParentRows": 0
    },
    "steps": [
      {
        "action": "join",
        "expect": {
          "queries": 1,
          "repeatedParentRows": 12
        },
        "sceneIncludes": [
          "12 repeated parent rows"
        ]
      },
      {
        "action": "expand",
        "expect": {
          "parents": 8,
          "offerRows": 24,
          "repeatedParentRows": 24
        },
        "sceneIncludes": [
          "24 repeated parent rows"
        ]
      }
    ]
  },
  {
    "name": "Page growth reveals N plus one; reset restores four",
    "config": {},
    "initial": {
      "queries": 5
    },
    "steps": [
      {
        "action": "expand",
        "expect": {
          "queries": 9
        },
        "sceneIncludes": [
          "8 Transactions"
        ]
      },
      {
        "action": "batch",
        "expect": {
          "queries": 5
        },
        "sceneIncludes": [
          "5 database queries"
        ]
      },
      {
        "action": "lazy",
        "expect": {
          "queries": 9
        },
        "sceneIncludes": [
          "lazy"
        ]
      }
    ]
  }
];
