export const cases=[
  {
    "name": "Release corrects a failed transfer but retains observed history",
    "config": {},
    "initial": {
      "reserved": 0,
      "observedEffects": 0
    },
    "steps": [
      {
        "action": "reserve",
        "expect": {
          "reserved": 1
        },
        "sceneIncludes": [
          "held"
        ]
      },
      {
        "action": "notify",
        "expect": {
          "observedEffects": 1
        },
        "sceneIncludes": [
          "already observed"
        ]
      },
      {
        "action": "fail-transfer",
        "expect": {
          "compensationPending": 1
        },
        "sceneIncludes": [
          "recovery obligation pending"
        ]
      },
      {
        "action": "compensate",
        "expect": {
          "reserved": 0,
          "released": 1,
          "observedEffects": 1
        },
        "sceneIncludes": [
          "released",
          "already observed"
        ]
      }
    ]
  },
  {
    "name": "Failed compensation is still owed",
    "config": {},
    "initial": {
      "compensationPending": 0
    },
    "steps": [
      {
        "action": "reserve",
        "expect": {
          "reserved": 1
        },
        "sceneIncludes": [
          "held"
        ]
      },
      {
        "action": "fail-transfer",
        "expect": {
          "compensationPending": 1
        },
        "sceneIncludes": [
          "failed"
        ]
      },
      {
        "action": "fail-compensate",
        "expect": {
          "compensationPending": 1,
          "reserved": 1,
          "released": 0
        },
        "sceneIncludes": [
          "held",
          "recovery obligation pending"
        ]
      }
    ]
  },
  {
    "name": "Out-of-order and duplicate corrections do not create effects",
    "config": {},
    "initial": {
      "released": 0
    },
    "steps": [
      {
        "action": "compensate",
        "expect": {
          "released": 0
        },
        "sceneIncludes": [
          "not started"
        ]
      },
      {
        "action": "reserve",
        "expect": {
          "reserved": 1
        },
        "sceneIncludes": [
          "held"
        ]
      },
      {
        "action": "fail-transfer",
        "expect": {
          "compensationPending": 1
        },
        "sceneIncludes": [
          "failed"
        ]
      },
      {
        "action": "compensate",
        "expect": {
          "released": 1
        },
        "sceneIncludes": [
          "released"
        ]
      },
      {
        "action": "compensate",
        "expect": {
          "released": 1,
          "reserved": 0
        },
        "sceneIncludes": [
          "released"
        ]
      }
    ]
  }
];
