export const cases=[
  {
    "name": "bounded failure isolates and repaired identity completes",
    "config": {},
    "initial": {
      "attempts": 0,
      "effects": 0
    },
    "steps": [
      {
        "action": "attempt-job",
        "expect": {
          "attempts": 1,
          "location": "main"
        },
        "sceneIncludes": [
          "Attempt 1"
        ]
      },
      {
        "action": "attempt-job",
        "expect": {
          "attempts": 2,
          "location": "dlq"
        },
        "sceneIncludes": [
          "DLQ job-7"
        ]
      },
      {
        "action": "repair-schema",
        "expect": {
          "repaired": true
        },
        "sceneIncludes": [
          "Schema repaired"
        ]
      },
      {
        "action": "redrive-job",
        "expect": {
          "location": "main"
        },
        "sceneIncludes": [
          "Main queue job-7"
        ]
      },
      {
        "action": "attempt-job",
        "expect": {
          "location": "complete",
          "effects": 1
        },
        "sceneIncludes": [
          "Completed job-7"
        ]
      }
    ]
  },
  {
    "name": "redrive without repair is refused",
    "config": {},
    "initial": {
      "location": "main"
    },
    "steps": [
      {
        "action": "attempt-job",
        "expect": {
          "attempts": 1
        },
        "sceneIncludes": [
          "Attempt 1"
        ]
      },
      {
        "action": "attempt-job",
        "expect": {
          "location": "dlq"
        },
        "sceneIncludes": [
          "DLQ job-7"
        ]
      },
      {
        "action": "redrive-job",
        "expect": {
          "location": "dlq",
          "blockedRedrives": 1
        },
        "sceneIncludes": [
          "1 redrives blocked"
        ]
      }
    ]
  },
  {
    "name": "confirmed prior effect is not repeated on repaired redrive",
    "config": {},
    "initial": {
      "effects": 0
    },
    "steps": [
      {
        "action": "record-prior-effect",
        "expect": {
          "effects": 1
        },
        "sceneIncludes": [
          "1 transfer effects"
        ]
      },
      {
        "action": "attempt-job",
        "expect": {
          "attempts": 1
        },
        "sceneIncludes": [
          "Attempt 1"
        ]
      },
      {
        "action": "attempt-job",
        "expect": {
          "location": "dlq"
        },
        "sceneIncludes": [
          "DLQ job-7"
        ]
      },
      {
        "action": "repair-schema",
        "expect": {
          "repaired": true
        },
        "sceneIncludes": [
          "Schema repaired"
        ]
      },
      {
        "action": "redrive-job",
        "expect": {
          "location": "main"
        },
        "sceneIncludes": [
          "Main queue job-7"
        ]
      },
      {
        "action": "attempt-job",
        "expect": {
          "effects": 1,
          "suppressed": 1
        },
        "sceneIncludes": [
          "1 effects suppressed"
        ]
      }
    ]
  }
];
