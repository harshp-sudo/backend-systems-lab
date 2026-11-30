export const cases=[
  {
    "name": "Application owns the gap between miss and fill",
    "config": {},
    "initial": {
      "cache": null,
      "pending": 0,
      "originReads": 0,
      "hits": 0
    },
    "steps": [
      {
        "action": "start-read",
        "expect": {
          "pending": 1,
          "originReads": 1,
          "cache": null
        },
        "sceneIncludes": [
          "Application provider read pending",
          "Absent"
        ]
      },
      {
        "action": "finish-fill",
        "expect": {
          "pending": 0,
          "cache": 10
        },
        "sceneIncludes": [
          "Application filled vehicle facts"
        ]
      },
      {
        "action": "start-read",
        "expect": {
          "hits": 1,
          "originReads": 1
        },
        "sceneIncludes": [
          "Application cache hit"
        ]
      }
    ]
  },
  {
    "name": "Concurrent cold reads duplicate provider work without coalescing",
    "config": {},
    "initial": {
      "originReads": 0
    },
    "steps": [
      {
        "action": "start-read",
        "expect": {
          "pending": 1,
          "originReads": 1
        },
        "sceneIncludes": [
          "1 pending fills"
        ]
      },
      {
        "action": "start-read",
        "expect": {
          "pending": 2,
          "originReads": 2
        },
        "sceneIncludes": [
          "2 pending fills"
        ]
      },
      {
        "action": "finish-fill",
        "expect": {
          "pending": 1,
          "cache": 10
        },
        "sceneIncludes": [
          "Vehicle facts 10"
        ]
      }
    ]
  },
  {
    "name": "Invalidation makes the next read cold; reset has no copy",
    "config": {},
    "initial": {
      "cache": null
    },
    "steps": [
      {
        "action": "start-read",
        "expect": {
          "originReads": 1
        },
        "sceneIncludes": [
          "Absent"
        ]
      },
      {
        "action": "finish-fill",
        "expect": {
          "cache": 10
        },
        "sceneIncludes": [
          "Vehicle facts 10"
        ]
      },
      {
        "action": "discard-copy",
        "expect": {
          "cache": null
        },
        "sceneIncludes": [
          "Application invalidated copy"
        ]
      },
      {
        "action": "start-read",
        "expect": {
          "originReads": 2,
          "pending": 1
        },
        "sceneIncludes": [
          "1 pending fills"
        ]
      }
    ]
  }
];
