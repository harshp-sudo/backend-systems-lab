export const cases=[
  {
    "name": "Enough observed healthy cohort evidence passes this stated gate",
    "config": {},
    "initial": {
      "candidateRequests": 5,
      "gateCode": 0
    },
    "steps": [
      {
        "action": "volume",
        "expect": {
          "candidateRequests": 50
        },
        "sceneIncludes": [
          "50 requests, 0% errors"
        ]
      },
      {
        "action": "evaluate",
        "expect": {
          "gateCode": 1
        },
        "sceneIncludes": [
          "pass"
        ]
      }
    ]
  },
  {
    "name": "Candidate-only failures are diluted globally but stop promotion",
    "config": {},
    "initial": {
      "globalErrorPercent": 0
    },
    "steps": [
      {
        "action": "bad",
        "expect": {
          "candidateErrorPercent": 20,
          "globalErrorPercent": 1
        },
        "sceneIncludes": [
          "20% errors",
          "1% errors"
        ]
      },
      {
        "action": "evaluate",
        "expect": {
          "gateCode": 0
        },
        "sceneIncludes": [
          "pause for evidence"
        ]
      },
      {
        "action": "volume",
        "expect": {
          "candidateRequests": 50
        },
        "sceneIncludes": [
          "50 requests"
        ]
      },
      {
        "action": "evaluate",
        "expect": {
          "gateCode": -1
        },
        "sceneIncludes": [
          "stop"
        ]
      }
    ]
  },
  {
    "name": "Missing telemetry is unknown and reset restores observed small cohort",
    "config": {},
    "initial": {
      "observed": 1
    },
    "steps": [
      {
        "action": "volume",
        "expect": {
          "candidateRequests": 50
        },
        "sceneIncludes": [
          "50 requests"
        ]
      },
      {
        "action": "missing",
        "expect": {
          "observed": 0,
          "candidateRequests": "unknown"
        },
        "sceneIncludes": [
          "telemetry missing"
        ]
      },
      {
        "action": "evaluate",
        "expect": {
          "candidateErrorPercent": "unknown",
          "gateCode": 0
        },
        "sceneIncludes": [
          "unknown",
          "pause for evidence"
        ]
      }
    ]
  }
];
