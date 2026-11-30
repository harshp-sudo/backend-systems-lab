export const cases=[
  {
    "name": "Round-robin equal counts hide unequal work",
    "config": {},
    "initial": {
      "workA": 0,
      "workB": 0,
      "eligible": 2
    },
    "steps": [
      {
        "action": "round-robin",
        "expect": {
          "assignedA": 2,
          "assignedB": 2,
          "workA": 9,
          "workB": 2,
          "imbalance": 7
        },
        "sceneIncludes": [
          "2 requests / 9 work units",
          "2 requests / 2 work units"
        ]
      }
    ]
  },
  {
    "name": "Work-aware selection changes the same trace",
    "config": {},
    "initial": {
      "imbalance": 0
    },
    "steps": [
      {
        "action": "least-inflight",
        "expect": {
          "assignedA": 1,
          "assignedB": 3,
          "workA": 8,
          "workB": 3,
          "imbalance": 5
        },
        "sceneIncludes": [
          "1 requests / 8 work units",
          "3 requests / 3 work units"
        ]
      }
    ]
  },
  {
    "name": "Draining affects new work; restore eligibility is bounded",
    "config": {},
    "initial": {
      "eligible": 2
    },
    "steps": [
      {
        "action": "round-robin",
        "expect": {
          "workA": 9
        },
        "sceneIncludes": [
          "eligible"
        ]
      },
      {
        "action": "drain-a",
        "expect": {
          "eligible": 1,
          "workA": 9
        },
        "sceneIncludes": [
          "draining",
          "2 requests / 9 work units"
        ]
      },
      {
        "action": "round-robin",
        "expect": {
          "assignedA": 0,
          "workB": 11
        },
        "sceneIncludes": [
          "0 requests / 0 work units",
          "4 requests / 11 work units"
        ]
      },
      {
        "action": "restore-targets",
        "expect": {
          "eligible": 2
        },
        "sceneIncludes": [
          "eligible"
        ]
      }
    ]
  }
];
