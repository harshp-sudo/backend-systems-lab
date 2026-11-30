export const cases=[
  {
    "name": "Known parallel critical path is not child-duration sum",
    "config": {},
    "initial": {
      "criticalPathMs": 140,
      "summedWorkMs": 220,
      "relatedOperations": 3
    },
    "steps": [
      {
        "action": "http",
        "expect": {
          "criticalPathMs": 140,
          "relatedOperations": 2,
          "orphans": 1
        },
        "sceneIncludes": [
          "Pricing orphan: context missing"
        ]
      }
    ]
  },
  {
    "name": "Queue propagation is independently required",
    "config": {},
    "initial": {
      "orphans": 0
    },
    "steps": [
      {
        "action": "queue",
        "expect": {
          "relatedOperations": 2,
          "orphans": 1,
          "laterJobMs": 60
        },
        "sceneIncludes": [
          "Document orphan: queue context missing"
        ]
      },
      {
        "action": "http",
        "expect": {
          "relatedOperations": 1,
          "orphans": 2
        },
        "sceneIncludes": [
          "Pricing orphan: context missing"
        ]
      }
    ]
  },
  {
    "name": "Restore context and reset do not alter execution timing",
    "config": {},
    "initial": {
      "relatedOperations": 3
    },
    "steps": [
      {
        "action": "http",
        "expect": {
          "relatedOperations": 2
        },
        "sceneIncludes": [
          "Pricing orphan"
        ]
      },
      {
        "action": "queue",
        "expect": {
          "relatedOperations": 1
        },
        "sceneIncludes": [
          "Document orphan"
        ]
      },
      {
        "action": "restore",
        "expect": {
          "relatedOperations": 3,
          "orphans": 0,
          "criticalPathMs": 140
        },
        "sceneIncludes": [
          "Pricing child of Quote",
          "Document job linked to Quote"
        ]
      }
    ]
  }
];
