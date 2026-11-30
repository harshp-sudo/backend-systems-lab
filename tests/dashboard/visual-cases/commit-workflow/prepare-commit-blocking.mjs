export const cases=[
  {
    "name": "Prepare then durable commit then apply",
    "config": {},
    "initial": {
      "prepared": 0,
      "committed": 0
    },
    "steps": [
      {
        "action": "prepare",
        "expect": {
          "prepared": 2
        },
        "sceneIncludes": [
          "holds required resources"
        ]
      },
      {
        "action": "commit",
        "expect": {
          "decisionKnown": 1,
          "committed": 0
        },
        "sceneIncludes": [
          "durable decision: commit"
        ]
      },
      {
        "action": "deliver",
        "expect": {
          "prepared": 0,
          "committed": 2
        },
        "sceneIncludes": [
          "committed"
        ]
      }
    ]
  },
  {
    "name": "No invented decision during coordinator outage",
    "config": {},
    "initial": {
      "coordinator": 1
    },
    "steps": [
      {
        "action": "prepare",
        "expect": {
          "prepared": 2
        },
        "sceneIncludes": [
          "prepared"
        ]
      },
      {
        "action": "crash",
        "expect": {
          "coordinator": 0
        },
        "sceneIncludes": [
          "unavailable"
        ]
      },
      {
        "action": "deliver",
        "expect": {
          "prepared": 2,
          "committed": 0,
          "decisionKnown": 0
        },
        "sceneIncludes": [
          "durable decision: none"
        ]
      },
      {
        "action": "recover",
        "expect": {
          "coordinator": 1,
          "prepared": 2
        },
        "sceneIncludes": [
          "reachable"
        ]
      }
    ]
  },
  {
    "name": "An initial no vote records abort and prevents commit",
    "config": {},
    "initial": {
      "committed": 0
    },
    "steps": [
      {
        "action": "abort",
        "expect": {
          "decisionKnown": 1,
          "prepared": 0
        },
        "sceneIncludes": [
          "durable decision: abort"
        ]
      },
      {
        "action": "commit",
        "expect": {
          "committed": 0
        },
        "sceneIncludes": [
          "durable decision: abort"
        ]
      },
      {
        "action": "deliver",
        "expect": {
          "prepared": 0,
          "committed": 0
        },
        "sceneIncludes": [
          "aborted"
        ]
      }
    ]
  },
  {
    "name": "Prepared yes cannot be withdrawn by a later no-vote action",
    "config": {},
    "initial": {
      "decisionKnown": 0
    },
    "steps": [
      {
        "action": "prepare",
        "expect": {
          "prepared": 2
        },
        "sceneIncludes": [
          "prepared"
        ]
      },
      {
        "action": "abort",
        "expect": {
          "prepared": 2,
          "decisionKnown": 0,
          "committed": 0
        },
        "sceneIncludes": [
          "durable decision: none"
        ]
      },
      {
        "action": "crash",
        "expect": {
          "prepared": 2,
          "coordinator": 0
        },
        "sceneIncludes": [
          "holds required resources"
        ]
      }
    ]
  }
];
