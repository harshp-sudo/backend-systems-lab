export const cases=[
  {
    "name": "Complete only after both required local records",
    "config": {},
    "initial": {
      "transactionVersion": 7,
      "jobRegistered": 0,
      "partial": 0
    },
    "steps": [
      {
        "action": "save",
        "expect": {
          "partial": 1
        },
        "sceneIncludes": [
          "version 8",
          "no job"
        ]
      },
      {
        "action": "register-job",
        "expect": {
          "jobRegistered": 1,
          "partial": 0
        },
        "sceneIncludes": [
          "job registered"
        ]
      },
      {
        "action": "check",
        "expect": {
          "completed": 1
        },
        "sceneIncludes": [
          "complete"
        ]
      }
    ]
  },
  {
    "name": "Failure leaves a durable partial outcome",
    "config": {},
    "initial": {
      "completed": 0
    },
    "steps": [
      {
        "action": "save",
        "expect": {
          "transactionVersion": 8
        },
        "sceneIncludes": [
          "version 8"
        ]
      },
      {
        "action": "fail-job",
        "expect": {
          "partial": 1,
          "jobRegistered": 0
        },
        "sceneIncludes": [
          "registration failed"
        ]
      },
      {
        "action": "check",
        "expect": {
          "completed": 0
        },
        "sceneIncludes": [
          "pending"
        ]
      }
    ]
  },
  {
    "name": "Out-of-order registration has no effect and same-ID recovery is bounded",
    "config": {},
    "initial": {
      "jobRegistered": 0
    },
    "steps": [
      {
        "action": "register-job",
        "expect": {
          "jobRegistered": 0
        },
        "sceneIncludes": [
          "no job"
        ]
      },
      {
        "action": "save",
        "expect": {
          "partial": 1
        },
        "sceneIncludes": [
          "partial state visible"
        ]
      },
      {
        "action": "register-job",
        "expect": {
          "jobRegistered": 1
        },
        "sceneIncludes": [
          "job registered"
        ]
      },
      {
        "action": "register-job",
        "expect": {
          "jobRegistered": 1
        },
        "sceneIncludes": [
          "job registered"
        ]
      }
    ]
  }
];
