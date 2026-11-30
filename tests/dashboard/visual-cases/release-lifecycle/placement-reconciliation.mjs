export const cases=[
  {
    "name": "Node loss preserves intent but removes observed workers",
    "config": {},
    "initial": {
      "desired": 3,
      "ready": 3,
      "pending": 0
    },
    "steps": [
      {
        "action": "lose",
        "expect": {
          "desired": 3,
          "ready": 1,
          "pending": 2
        },
        "sceneIncludes": [
          "lost",
          "2 replacements pending"
        ]
      }
    ]
  },
  {
    "name": "Reconciliation cannot place into an ineligible empty node",
    "config": {},
    "initial": {
      "nodeCWorkers": 0
    },
    "steps": [
      {
        "action": "lose",
        "expect": {
          "ready": 1
        },
        "sceneIncludes": [
          "lost"
        ]
      },
      {
        "action": "reconcile",
        "expect": {
          "nodeBWorkers": 2,
          "ready": 2,
          "pending": 1,
          "nodeCWorkers": 0
        },
        "sceneIncludes": [
          "ineligible",
          "1 replacements pending"
        ]
      }
    ]
  },
  {
    "name": "Eligible capacity permits recovery and repeated reconciliation is bounded",
    "config": {},
    "initial": {
      "ready": 3
    },
    "steps": [
      {
        "action": "lose",
        "expect": {
          "ready": 1
        },
        "sceneIncludes": [
          "lost"
        ]
      },
      {
        "action": "reconcile",
        "expect": {
          "ready": 2
        },
        "sceneIncludes": [
          "1 replacements pending"
        ]
      },
      {
        "action": "eligible",
        "expect": {
          "pending": 1
        },
        "sceneIncludes": [
          "eligible"
        ]
      },
      {
        "action": "reconcile",
        "expect": {
          "nodeCWorkers": 1,
          "ready": 3,
          "pending": 0
        },
        "sceneIncludes": [
          "0 replacements pending"
        ]
      },
      {
        "action": "reconcile",
        "expect": {
          "ready": 3,
          "nodeCWorkers": 1
        },
        "sceneIncludes": [
          "1 workers / 2 slots"
        ]
      }
    ]
  }
];
