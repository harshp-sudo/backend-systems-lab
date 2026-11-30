export const cases=[
  {
    "name": "durable job moves through responsibility states",
    "config": {},
    "initial": {
      "ready": 0,
      "effects": 0
    },
    "steps": [
      {
        "action": "enqueue-job",
        "expect": {
          "ready": 1
        },
        "sceneIncludes": [
          "1 ready"
        ]
      },
      {
        "action": "dispatch-job",
        "expect": {
          "ready": 0,
          "inFlight": 1
        },
        "sceneIncludes": [
          "job-1"
        ]
      },
      {
        "action": "commit-result",
        "expect": {
          "effects": 1
        },
        "sceneIncludes": [
          "1 artifacts"
        ]
      },
      {
        "action": "acknowledge-job",
        "expect": {
          "inFlight": 0,
          "acknowledged": 1
        },
        "sceneIncludes": [
          "1 acknowledged"
        ]
      }
    ]
  },
  {
    "name": "lost acknowledgement redelivers without a second artifact",
    "config": {},
    "initial": {
      "effects": 0
    },
    "steps": [
      {
        "action": "enqueue-job",
        "expect": {
          "ready": 1
        },
        "sceneIncludes": [
          "1 ready"
        ]
      },
      {
        "action": "dispatch-job",
        "expect": {
          "inFlight": 1
        },
        "sceneIncludes": [
          "job-1"
        ]
      },
      {
        "action": "commit-result",
        "expect": {
          "effects": 1
        },
        "sceneIncludes": [
          "1 artifacts"
        ]
      },
      {
        "action": "lose-ack",
        "expect": {
          "ready": 1,
          "redeliveries": 1
        },
        "sceneIncludes": [
          "1 ready"
        ]
      },
      {
        "action": "dispatch-job",
        "expect": {
          "inFlight": 1
        },
        "sceneIncludes": [
          "job-1"
        ]
      },
      {
        "action": "commit-result",
        "expect": {
          "effects": 1,
          "deduplicated": 1
        },
        "sceneIncludes": [
          "1 duplicate suppressed"
        ]
      }
    ]
  },
  {
    "name": "reset restores empty queue not completed work",
    "config": {},
    "initial": {
      "ready": 0,
      "acknowledged": 0
    },
    "steps": [
      {
        "action": "enqueue-job",
        "expect": {
          "ready": 1
        },
        "sceneIncludes": [
          "1 ready"
        ]
      },
      {
        "action": "enqueue-job",
        "expect": {
          "ready": 2
        },
        "sceneIncludes": [
          "2 ready"
        ]
      },
      {
        "action": "dispatch-job",
        "expect": {
          "ready": 1,
          "inFlight": 1
        },
        "sceneIncludes": [
          "job-1"
        ]
      }
    ]
  }
];
