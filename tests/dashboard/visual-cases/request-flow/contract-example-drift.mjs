export const cases=[
  {
    "name": "matching contract and response example",
    "config": {},
    "initial": {
      "violations": 0,
      "checks": 0
    },
    "steps": [
      {
        "action": "check-contract",
        "expect": {
          "violations": 0,
          "checks": 1
        },
        "sceneIncludes": [
          "Contract matches"
        ]
      }
    ]
  },
  {
    "name": "runtime makes an undocumented field required",
    "config": {},
    "initial": {
      "violations": 0
    },
    "steps": [
      {
        "action": "require-runtime-field",
        "expect": {
          "violations": 1
        },
        "sceneIncludes": [
          "Runtime requires term"
        ]
      },
      {
        "action": "check-contract",
        "expect": {
          "failures": 1
        },
        "sceneIncludes": [
          "Drift detected"
        ]
      }
    ]
  },
  {
    "name": "response example drift and repair preserve reset contract",
    "config": {},
    "initial": {
      "violations": 0
    },
    "steps": [
      {
        "action": "remove-example-state",
        "expect": {
          "violations": 1
        },
        "sceneIncludes": [
          "state missing"
        ]
      },
      {
        "action": "check-contract",
        "expect": {
          "failures": 1
        },
        "sceneIncludes": [
          "Drift detected"
        ]
      },
      {
        "action": "align-contract",
        "expect": {
          "violations": 0
        },
        "sceneIncludes": [
          "Required state present"
        ]
      },
      {
        "action": "check-contract",
        "expect": {
          "checks": 2,
          "failures": 1
        },
        "sceneIncludes": [
          "Contract matches"
        ]
      }
    ]
  }
];
