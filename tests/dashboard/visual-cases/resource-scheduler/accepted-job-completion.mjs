export const cases=[
  {
    "name": "Durable acceptance survives and completes",
    "config": {},
    "initial": {
      "accepted": 0,
      "completed": 0
    },
    "steps": [
      {
        "action": "durable",
        "expect": {
          "accepted": 1,
          "durable": 1,
          "completed": 0
        },
        "sceneIncludes": [
          "pending",
          "no completed result"
        ]
      },
      {
        "action": "crash",
        "expect": {
          "lost": 0
        },
        "sceneIncludes": [
          "durable owner"
        ]
      },
      {
        "action": "complete",
        "expect": {
          "completed": 1
        },
        "sceneIncludes": [
          "one completed result"
        ]
      }
    ]
  },
  {
    "name": "In-memory accepted work can disappear",
    "config": {},
    "initial": {
      "lost": 0
    },
    "steps": [
      {
        "action": "local",
        "expect": {
          "accepted": 1,
          "durable": 0
        },
        "sceneIncludes": [
          "process-local owner"
        ]
      },
      {
        "action": "crash",
        "expect": {
          "lost": 1,
          "completed": 0
        },
        "sceneIncludes": [
          "lost"
        ]
      },
      {
        "action": "complete",
        "expect": {
          "completed": 0
        },
        "sceneIncludes": [
          "no completed result"
        ]
      }
    ]
  },
  {
    "name": "Failure remains honest until same-ID completion and reset",
    "config": {},
    "initial": {
      "failed": 0
    },
    "steps": [
      {
        "action": "durable",
        "expect": {
          "durable": 1
        },
        "sceneIncludes": [
          "pending"
        ]
      },
      {
        "action": "fail",
        "expect": {
          "failed": 1,
          "completed": 0
        },
        "sceneIncludes": [
          "failed"
        ]
      },
      {
        "action": "complete",
        "expect": {
          "failed": 0,
          "completed": 1
        },
        "sceneIncludes": [
          "completed"
        ]
      },
      {
        "action": "complete",
        "expect": {
          "completed": 1
        },
        "sceneIncludes": [
          "one completed result"
        ]
      }
    ]
  }
];
