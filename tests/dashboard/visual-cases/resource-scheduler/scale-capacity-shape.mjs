export const cases=[
  {
    "name": "Scale up changes one-worker limit without multiplying pools",
    "config": {},
    "initial": {
      "instances": 2,
      "perInstance": 1,
      "totalCapacity": 2,
      "dbSessions": 24,
      "documentFits": 1
    },
    "steps": [
      {
        "action": "larger-worker",
        "expect": {
          "totalCapacity": 4,
          "dbSessions": 24
        },
        "sceneIncludes": [
          "One worker",
          "2 memory units",
          "within budget"
        ]
      }
    ]
  },
  {
    "name": "Scale out can exceed a dependency budget and still not fit one job",
    "config": {},
    "initial": {
      "documentFits": 1
    },
    "steps": [
      {
        "action": "heavy-matrix",
        "expect": {
          "documentFits": 0
        },
        "sceneIncludes": [
          "matrix cannot fit"
        ]
      },
      {
        "action": "more-instances",
        "expect": {
          "totalCapacity": 4,
          "dbSessions": 48,
          "documentFits": 0
        },
        "sceneIncludes": [
          "over budget"
        ]
      }
    ]
  },
  {
    "name": "Restore demand and reset recover distinct starting limits",
    "config": {},
    "initial": {
      "instances": 2,
      "dbSessions": 24
    },
    "steps": [
      {
        "action": "heavy-matrix",
        "expect": {
          "documentFits": 0
        },
        "sceneIncludes": [
          "matrix cannot fit"
        ]
      },
      {
        "action": "restore-demand",
        "expect": {
          "documentFits": 1,
          "dbSessions": 24
        },
        "sceneIncludes": [
          "matrix fits"
        ]
      },
      {
        "action": "more-instances",
        "expect": {
          "instances": 4
        },
        "sceneIncludes": [
          "4 instances"
        ]
      }
    ]
  }
];
