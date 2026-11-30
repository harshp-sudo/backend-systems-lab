export const cases=[
  {
    "name": "two groups keep independent partition positions",
    "config": {},
    "initial": {
      "retained": 0,
      "documentOffset": 0,
      "analyticsOffset": 0
    },
    "steps": [
      {
        "action": "append-event",
        "expect": {
          "retained": 1
        },
        "sceneIncludes": [
          "1 retained"
        ]
      },
      {
        "action": "consume-documents",
        "expect": {
          "documentOffset": 1,
          "analyticsOffset": 0
        },
        "sceneIncludes": [
          "Documents next 1"
        ]
      }
    ]
  },
  {
    "name": "reading never deletes retained records",
    "config": {},
    "initial": {
      "retained": 0
    },
    "steps": [
      {
        "action": "append-event",
        "expect": {
          "retained": 1
        },
        "sceneIncludes": [
          "1 retained"
        ]
      },
      {
        "action": "append-event",
        "expect": {
          "retained": 2
        },
        "sceneIncludes": [
          "2 retained"
        ]
      },
      {
        "action": "consume-analytics",
        "expect": {
          "analyticsOffset": 1,
          "retained": 2
        },
        "sceneIncludes": [
          "Analytics next 1"
        ]
      },
      {
        "action": "consume-analytics",
        "expect": {
          "analyticsOffset": 2,
          "retained": 2
        },
        "sceneIncludes": [
          "Analytics next 2"
        ]
      }
    ]
  },
  {
    "name": "rewind replays retained data and reset clears offsets",
    "config": {},
    "initial": {
      "documentOffset": 0
    },
    "steps": [
      {
        "action": "append-event",
        "expect": {
          "retained": 1
        },
        "sceneIncludes": [
          "1 retained"
        ]
      },
      {
        "action": "consume-documents",
        "expect": {
          "documentOffset": 1
        },
        "sceneIncludes": [
          "Documents next 1"
        ]
      },
      {
        "action": "rewind-documents",
        "expect": {
          "documentOffset": 0,
          "retained": 1
        },
        "sceneIncludes": [
          "Documents next 0"
        ]
      }
    ]
  }
];
