export const cases=[
  {
    "name": "Timing changes peak while preserving attempt total",
    "config": {},
    "initial": {
      "extraAttempts": 0,
      "totalAttempts": 3
    },
    "steps": [
      {
        "action": "synchronized",
        "expect": {
          "extraAttempts": 3,
          "totalAttempts": 6,
          "peakRetries": 3
        },
        "sceneIncludes": [
          "Tick 2",
          "3 retries"
        ]
      },
      {
        "action": "jittered",
        "expect": {
          "extraAttempts": 3,
          "peakRetries": 1
        },
        "sceneIncludes": [
          "Tick 1",
          "1 retries"
        ]
      }
    ]
  },
  {
    "name": "Budget bounds aggregate extra work",
    "config": {},
    "initial": {
      "retryBudget": 3
    },
    "steps": [
      {
        "action": "jittered",
        "expect": {
          "extraAttempts": 3
        },
        "sceneIncludes": [
          "Tick 3",
          "1 retries"
        ]
      },
      {
        "action": "two-tokens",
        "expect": {
          "extraAttempts": 2,
          "totalAttempts": 5,
          "peakRetries": 1
        },
        "sceneIncludes": [
          "Tick 3",
          "0 retries"
        ]
      }
    ]
  },
  {
    "name": "Deadline includes next attempt allowance and reset restores budget",
    "config": {},
    "initial": {
      "deadline": 4
    },
    "steps": [
      {
        "action": "jittered",
        "expect": {
          "extraAttempts": 3
        },
        "sceneIncludes": [
          "1 retries"
        ]
      },
      {
        "action": "short-deadline",
        "expect": {
          "extraAttempts": 1,
          "totalAttempts": 4,
          "deadline": 2
        },
        "sceneIncludes": [
          "attempt cannot fit deadline"
        ]
      },
      {
        "action": "synchronized",
        "expect": {
          "extraAttempts": 0,
          "peakRetries": 0
        },
        "sceneIncludes": [
          "0 retries"
        ]
      }
    ]
  }
];
