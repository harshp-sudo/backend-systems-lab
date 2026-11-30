export const cases=[
{"name": "Changing index or predicate clears the previous query evidence", "config": {}, "initial": {"scanned": 0, "prefix": 0, "sort": false}, "steps": [{"action": "query-feed", "expect": {"scanned": 1, "prefix": 2}, "sceneIncludes": ["1 entries"]}, {"action": "time-before-status", "expect": {"scanned": 0, "prefix": 0, "sort": false}, "sceneIncludes": ["Run query to inspect"]}, {"action": "query-feed", "expect": {"scanned": 3, "prefix": 1}, "sceneIncludes": ["3 entries"]}, {"action": "include-all-statuses", "expect": {"scanned": 0, "prefix": 0, "sort": false}, "sceneIncludes": ["Run query to inspect"]}]},

  {
    "name": "Status equality makes the status-first range narrow",
    "config": {},
    "initial": {
      "scanned": 0,
      "prefix": 0,
      "sort": false
    },
    "steps": [
      {
        "action": "query-feed",
        "expect": {
          "scanned": 1,
          "prefix": 2,
          "sort": false
        },
        "sceneIncludes": [
          "1 entries",
          "A3"
        ]
      },
      {
        "action": "time-before-status",
        "expect": {
          "order": "organization/time/status", "scanned": 0, "prefix": 0, "sort": false
        },
        "sceneIncludes": [
          "organization/time/status"
        ]
      },
      {
        "action": "query-feed",
        "expect": {
          "scanned": 3,
          "prefix": 1
        },
        "sceneIncludes": [
          "3 entries"
        ]
      }
    ]
  },
  {
    "name": "All-status query changes the better ordered prefix",
    "config": {},
    "initial": {
      "scanned": 0
    },
    "steps": [
      {
        "action": "include-all-statuses",
        "expect": {
          "scanned": 0
        },
        "sceneIncludes": [
          "A, any status"
        ]
      },
      {
        "action": "query-feed",
        "expect": {
          "scanned": 4,
          "prefix": 1,
          "sort": true
        },
        "sceneIncludes": [
          "Sort required"
        ]
      },
      {
        "action": "time-before-status",
        "expect": {
          "order": "organization/time/status", "scanned": 0, "prefix": 0, "sort": false
        },
        "sceneIncludes": [
          "organization/time/status"
        ]
      },
      {
        "action": "query-feed",
        "expect": {
          "scanned": 3,
          "sort": false
        },
        "sceneIncludes": [
          "Range time order"
        ]
      }
    ]
  },
  {
    "name": "Reset restores status equality and original key order",
    "config": {},
    "initial": {
      "order": "organization/status/time",
      "scanned": 0
    },
    "steps": [
      {
        "action": "time-before-status",
        "expect": {
          "order": "organization/time/status", "scanned": 0, "prefix": 0, "sort": false
        },
        "sceneIncludes": [
          "organization/time/status"
        ]
      },
      {
        "action": "query-feed",
        "expect": {
          "scanned": 3
        },
        "sceneIncludes": [
          "3 entries"
        ]
      }
    ]
  }
];
