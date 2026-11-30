export const cases=[
{"name": "The toy dataset bound refuses further inserts without maintenance work", "config": {}, "initial": {"rows": 6, "maintenance": 0}, "steps": [{"action": "insert-transaction", "expect": {"rows": 7, "maintenance": 1}, "sceneIncludes": ["7 rows"]}, {"action": "insert-transaction", "expect": {"rows": 8, "maintenance": 2}, "sceneIncludes": ["8 rows"]}, {"action": "insert-transaction", "expect": {"rows": 9, "maintenance": 3}, "sceneIncludes": ["9 rows"]}, {"action": "insert-transaction", "expect": {"rows": 9, "maintenance": 3}, "sceneIncludes": ["Toy row bound reached"]}]},

  {
    "name": "Range index reduces the same query work",
    "config": {},
    "initial": {
      "rows": 6,
      "scanned": 0,
      "maintenance": 0,
      "indexed": false
    },
    "steps": [
      {
        "action": "query-history",
        "expect": {
          "scanned": 6
        },
        "sceneIncludes": [
          "6 entries inspected"
        ]
      },
      {
        "action": "add-index",
        "expect": {
          "indexed": true
        },
        "sceneIncludes": [
          "A/time index"
        ]
      },
      {
        "action": "query-history",
        "expect": {
          "scanned": 2
        },
        "sceneIncludes": [
          "2 entries inspected"
        ]
      }
    ]
  },
  {
    "name": "An index adds a write-maintenance obligation",
    "config": {},
    "initial": {
      "maintenance": 0
    },
    "steps": [
      {
        "action": "insert-transaction",
        "expect": {
          "rows": 7,
          "maintenance": 1
        },
        "sceneIncludes": [
          "7 rows"
        ]
      },
      {
        "action": "add-index",
        "expect": {
          "indexed": true
        },
        "sceneIncludes": [
          "A/time index"
        ]
      },
      {
        "action": "insert-transaction",
        "expect": {
          "rows": 8,
          "maintenance": 3
        },
        "sceneIncludes": [
          "3 write operations"
        ]
      }
    ]
  },
  {
    "name": "Reset removes the extra path and restores all row counts",
    "config": {},
    "initial": {
      "rows": 6,
      "indexed": false
    },
    "steps": [
      {
        "action": "add-index",
        "expect": {
          "indexed": true
        },
        "sceneIncludes": [
          "A/time index"
        ]
      },
      {
        "action": "query-history",
        "expect": {
          "scanned": 2
        },
        "sceneIncludes": [
          "A2 and A3 returned"
        ]
      }
    ]
  }
];
