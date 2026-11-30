export const cases=[
  {
    "name": "Normal sink ships generated records",
    "config": {},
    "initial": {
      "generated": 0,
      "shipped": 0
    },
    "steps": [
      {
        "action": "emit",
        "expect": {
          "generated": 2,
          "shipped": 2,
          "buffered": 0,
          "lost": 0
        },
        "sceneIncludes": [
          "2 generated",
          "2 shipped"
        ]
      }
    ]
  },
  {
    "name": "Finite sink-outage buffer has explicit loss",
    "config": {},
    "initial": {
      "lost": 0
    },
    "steps": [
      {
        "action": "pause",
        "expect": {
          "sinkAvailable": 0
        },
        "sceneIncludes": [
          "unavailable"
        ]
      },
      {
        "action": "emit",
        "expect": {
          "generated": 2,
          "buffered": 2
        },
        "sceneIncludes": [
          "event-1, event-2"
        ]
      },
      {
        "action": "emit",
        "expect": {
          "generated": 4,
          "buffered": 3,
          "lost": 1,
          "shipped": 0
        },
        "sceneIncludes": [
          "event-1, event-2, event-3",
          "1 records lost"
        ]
      }
    ]
  },
  {
    "name": "Recovery ships retained records once and reset clears counters",
    "config": {},
    "initial": {
      "generated": 0
    },
    "steps": [
      {
        "action": "pause",
        "expect": {
          "sinkAvailable": 0
        },
        "sceneIncludes": [
          "unavailable"
        ]
      },
      {
        "action": "emit",
        "expect": {
          "buffered": 2
        },
        "sceneIncludes": [
          "2 / 3 retained"
        ]
      },
      {
        "action": "restore",
        "expect": {
          "sinkAvailable": 1,
          "buffered": 2
        },
        "sceneIncludes": [
          "available"
        ]
      },
      {
        "action": "flush",
        "expect": {
          "shipped": 2,
          "buffered": 0
        },
        "sceneIncludes": [
          "empty"
        ]
      },
      {
        "action": "flush",
        "expect": {
          "shipped": 2
        },
        "sceneIncludes": [
          "2 shipped"
        ]
      }
    ]
  }
];
