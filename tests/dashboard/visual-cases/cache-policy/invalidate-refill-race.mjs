export const cases=[
  {
    "name": "An old in-flight read refills stale data after invalidation",
    "config": {},
    "initial": {
      "origin": 1,
      "cache": 1,
      "rejected": 0
    },
    "steps": [
      {
        "action": "start-load",
        "expect": {
          "pending": 1
        },
        "sceneIncludes": [
          "Captured v1"
        ]
      },
      {
        "action": "write-invalidate",
        "expect": {
          "origin": 2,
          "cache": null,
          "marker": 2
        },
        "sceneIncludes": [
          "Absent"
        ]
      },
      {
        "action": "finish-load",
        "expect": {
          "cache": 1,
          "pending": null,
          "rejected": 0
        },
        "sceneIncludes": [
          "Published version 1"
        ]
      }
    ]
  },
  {
    "name": "Version guard rejects the obsolete fill, then a new load succeeds",
    "config": {},
    "initial": {
      "guard": false
    },
    "steps": [
      {
        "action": "enable-guard",
        "expect": {
          "guard": true
        },
        "sceneIncludes": [
          "Guard checked"
        ]
      },
      {
        "action": "start-load",
        "expect": {
          "pending": 1
        },
        "sceneIncludes": [
          "Captured v1"
        ]
      },
      {
        "action": "write-invalidate",
        "expect": {
          "marker": 2,
          "cache": null
        },
        "sceneIncludes": [
          "Marker 2"
        ]
      },
      {
        "action": "finish-load",
        "expect": {
          "cache": null,
          "rejected": 1
        },
        "sceneIncludes": [
          "Obsolete fill rejected"
        ]
      },
      {
        "action": "start-load",
        "expect": {
          "pending": 2
        },
        "sceneIncludes": [
          "Captured v2"
        ]
      },
      {
        "action": "finish-load",
        "expect": {
          "cache": 2
        },
        "sceneIncludes": [
          "Published version 2"
        ]
      }
    ]
  },
  {
    "name": "No pending load cannot refill; reset restores the warm original",
    "config": {},
    "initial": {
      "cache": 1,
      "pending": null
    },
    "steps": [
      {
        "action": "write-invalidate",
        "expect": {
          "cache": null
        },
        "sceneIncludes": [
          "Absent"
        ]
      },
      {
        "action": "finish-load",
        "expect": {
          "cache": null,
          "pending": null
        },
        "sceneIncludes": [
          "Absent"
        ]
      },
      {
        "action": "start-load",
        "expect": {
          "pending": 2
        },
        "sceneIncludes": [
          "Captured v2"
        ]
      }
    ]
  }
];
