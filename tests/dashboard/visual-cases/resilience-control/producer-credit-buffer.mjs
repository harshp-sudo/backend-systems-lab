export const cases=[
  {
    "name": "burst spends a total waiting plus active budget",
    "config": {},
    "initial": {
      "waiting": 0,
      "active": 0,
      "occupied": 0
    },
    "steps": [
      {
        "action": "produce-burst",
        "expect": {
          "waiting": 3,
          "paused": 1,
          "occupied": 3
        },
        "sceneIncludes": [
          "3 waiting"
        ]
      },
      {
        "action": "start-job",
        "expect": {
          "waiting": 2,
          "active": 1,
          "occupied": 3
        },
        "sceneIncludes": [
          "1 active"
        ]
      },
      {
        "action": "finish-job",
        "expect": {
          "active": 0,
          "completed": 1,
          "occupied": 2
        },
        "sceneIncludes": [
          "1 completed"
        ]
      }
    ]
  },
  {
    "name": "noncooperative arrivals are explicitly rejected",
    "config": {},
    "initial": {
      "rejected": 0
    },
    "steps": [
      {
        "action": "use-reject-policy",
        "expect": {
          "policy": "reject"
        },
        "sceneIncludes": [
          "Reject policy"
        ]
      },
      {
        "action": "produce-burst",
        "expect": {
          "waiting": 3,
          "rejected": 1
        },
        "sceneIncludes": [
          "1 rejected"
        ]
      }
    ]
  },
  {
    "name": "reset restores credits and finishing releases real capacity",
    "config": {},
    "initial": {
      "occupied": 0,
      "paused": 0
    },
    "steps": [
      {
        "action": "produce-burst",
        "expect": {
          "occupied": 3
        },
        "sceneIncludes": [
          "3 waiting"
        ]
      },
      {
        "action": "start-job",
        "expect": {
          "occupied": 3
        },
        "sceneIncludes": [
          "1 active"
        ]
      },
      {
        "action": "finish-job",
        "expect": {
          "occupied": 2
        },
        "sceneIncludes": [
          "1 completed"
        ]
      },
      {
        "action": "produce-burst",
        "expect": {
          "occupied": 3,
          "paused": 4
        },
        "sceneIncludes": [
          "4 paused arrivals"
        ]
      }
    ]
  }
];
