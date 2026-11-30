export const cases=[
  {
    "name": "Successful drain acknowledges only completed durable work",
    "config": {},
    "initial": {
      "admitting": 1,
      "inflight": 2
    },
    "steps": [
      {
        "action": "shutdown",
        "expect": {
          "admitting": 0,
          "inflight": 2
        },
        "sceneIncludes": [
          "admission closed"
        ]
      },
      {
        "action": "short",
        "expect": {
          "inflight": 1,
          "completed": 1
        },
        "sceneIncludes": [
          "in flight"
        ]
      },
      {
        "action": "job",
        "expect": {
          "inflight": 0,
          "completed": 2,
          "jobAck": 1
        },
        "sceneIncludes": [
          "completed and acknowledged"
        ]
      }
    ]
  },
  {
    "name": "Late traffic is refused and deadline leaves recovery obligation",
    "config": {},
    "initial": {
      "redelivery": 0
    },
    "steps": [
      {
        "action": "shutdown",
        "expect": {
          "admitting": 0
        },
        "sceneIncludes": [
          "admission closed"
        ]
      },
      {
        "action": "late",
        "expect": {
          "rejected": 1,
          "inflight": 2
        },
        "sceneIncludes": [
          "late request rejected"
        ]
      },
      {
        "action": "short",
        "expect": {
          "inflight": 1
        },
        "sceneIncludes": [
          "in flight"
        ]
      },
      {
        "action": "deadline",
        "expect": {
          "inflight": 0,
          "jobAck": 0,
          "redelivery": 1
        },
        "sceneIncludes": [
          "redelivery owed"
        ]
      }
    ]
  },
  {
    "name": "Deadline cannot invent completion and duplicate job completion is bounded",
    "config": {},
    "initial": {
      "jobAck": 0
    },
    "steps": [
      {
        "action": "deadline",
        "expect": {
          "inflight": 2
        },
        "sceneIncludes": [
          "admission open"
        ]
      },
      {
        "action": "job",
        "expect": {
          "jobAck": 1,
          "completed": 1
        },
        "sceneIncludes": [
          "completed and acknowledged"
        ]
      },
      {
        "action": "job",
        "expect": {
          "completed": 1
        },
        "sceneIncludes": [
          "completed and acknowledged"
        ]
      },
      {
        "action": "shutdown",
        "expect": {
          "admitting": 0
        },
        "sceneIncludes": [
          "admission closed"
        ]
      },
      {
        "action": "deadline",
        "expect": {
          "redelivery": 0,
          "jobAck": 1
        },
        "sceneIncludes": [
          "completed and acknowledged"
        ]
      }
    ]
  },
  {
    "name": "Job completion does not imply short request completion at deadline",
    "config": {},
    "initial": {
      "shortCompleted": 0,
      "shortStopped": 0
    },
    "steps": [
      {
        "action": "job",
        "expect": {
          "jobAck": 1,
          "shortCompleted": 0,
          "inflight": 1
        },
        "sceneIncludes": [
          "completed and acknowledged"
        ]
      },
      {
        "action": "shutdown",
        "expect": {
          "admitting": 0
        },
        "sceneIncludes": [
          "admission closed"
        ]
      },
      {
        "action": "deadline",
        "expect": {
          "inflight": 0,
          "shortCompleted": 0,
          "shortStopped": 1,
          "jobAck": 1,
          "redelivery": 0
        },
        "sceneIncludes": [
          "stopped at deadline",
          "completed and acknowledged"
        ]
      }
    ]
  }
];
