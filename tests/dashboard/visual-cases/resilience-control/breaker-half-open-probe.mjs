export const cases=[
  {
    "name": "Failures open and successful probe closes",
    "config": {},
    "initial": {
      "open": 0,
      "attempts": 0
    },
    "steps": [
      {
        "action": "fail",
        "expect": {
          "attempts": 1,
          "open": 0
        },
        "sceneIncludes": [
          "closed"
        ]
      },
      {
        "action": "fail",
        "expect": {
          "attempts": 2,
          "open": 1
        },
        "sceneIncludes": [
          "open"
        ]
      },
      {
        "action": "call",
        "expect": {
          "attempts": 2,
          "shortCircuits": 1
        },
        "sceneIncludes": [
          "Skipped attempts",
          "1"
        ]
      },
      {
        "action": "cooldown",
        "expect": {
          "halfOpen": 1
        },
        "sceneIncludes": [
          "half-open"
        ]
      },
      {
        "action": "probe-success",
        "expect": {
          "open": 0,
          "halfOpen": 0,
          "attempts": 3
        },
        "sceneIncludes": [
          "closed",
          "0 completed failures"
        ]
      }
    ]
  },
  {
    "name": "One in-flight probe bounds half-open admission",
    "config": {},
    "initial": {
      "inflightProbe": 0
    },
    "steps": [
      {
        "action": "fail",
        "expect": {
          "attempts": 1
        },
        "sceneIncludes": [
          "closed"
        ]
      },
      {
        "action": "fail",
        "expect": {
          "open": 1
        },
        "sceneIncludes": [
          "open"
        ]
      },
      {
        "action": "cooldown",
        "expect": {
          "halfOpen": 1
        },
        "sceneIncludes": [
          "half-open"
        ]
      },
      {
        "action": "call",
        "expect": {
          "inflightProbe": 1,
          "attempts": 3
        },
        "sceneIncludes": [
          "one probe in flight"
        ]
      },
      {
        "action": "call",
        "expect": {
          "attempts": 3,
          "shortCircuits": 1
        },
        "sceneIncludes": [
          "one probe in flight"
        ]
      },
      {
        "action": "probe-failure",
        "expect": {
          "open": 1,
          "inflightProbe": 0
        },
        "sceneIncludes": [
          "open"
        ]
      }
    ]
  },
  {
    "name": "Cooldown is not recovery evidence and reset closes cleanly",
    "config": {},
    "initial": {
      "open": 0,
      "shortCircuits": 0
    },
    "steps": [
      {
        "action": "cooldown",
        "expect": {
          "open": 0,
          "attempts": 0
        },
        "sceneIncludes": [
          "closed"
        ]
      },
      {
        "action": "fail",
        "expect": {
          "attempts": 1
        },
        "sceneIncludes": [
          "closed"
        ]
      },
      {
        "action": "fail",
        "expect": {
          "open": 1
        },
        "sceneIncludes": [
          "open"
        ]
      },
      {
        "action": "cooldown",
        "expect": {
          "halfOpen": 1,
          "open": 0
        },
        "sceneIncludes": [
          "half-open"
        ]
      }
    ]
  }
];
