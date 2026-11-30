export const cases=[
  {
    "name": "Majority election installs a new authority",
    "config": {},
    "initial": {
      "term": 1,
      "resourceEpoch": 1
    },
    "steps": [
      {
        "action": "partition",
        "expect": {
          "votes": 2,
          "isolatedA": 1
        },
        "sceneIncludes": [
          "isolated, believes term 1"
        ]
      },
      {
        "action": "elect",
        "expect": {
          "term": 2
        },
        "sceneIncludes": [
          "leader B, term 2"
        ]
      },
      {
        "action": "install",
        "expect": {
          "resourceEpoch": 2
        },
        "sceneIncludes": [
          "epoch 2"
        ]
      }
    ]
  },
  {
    "name": "Election alone does not install external fencing",
    "config": {},
    "initial": {
      "oldRejected": 0
    },
    "steps": [
      {
        "action": "partition",
        "expect": {
          "votes": 2
        },
        "sceneIncludes": [
          "2 reachable voters"
        ]
      },
      {
        "action": "elect",
        "expect": {
          "term": 2,
          "resourceEpoch": 1
        },
        "sceneIncludes": [
          "epoch 1"
        ]
      },
      {
        "action": "old-command",
        "expect": {
          "oldRejected": 0
        },
        "sceneIncludes": [
          "no obsolete rejection yet"
        ]
      }
    ]
  },
  {
    "name": "Installed newer epoch rejects old command and reconnects",
    "config": {},
    "initial": {
      "term": 1
    },
    "steps": [
      {
        "action": "partition",
        "expect": {
          "isolatedA": 1
        },
        "sceneIncludes": [
          "isolated"
        ]
      },
      {
        "action": "elect",
        "expect": {
          "term": 2
        },
        "sceneIncludes": [
          "leader B"
        ]
      },
      {
        "action": "install",
        "expect": {
          "resourceEpoch": 2
        },
        "sceneIncludes": [
          "epoch 2"
        ]
      },
      {
        "action": "old-command",
        "expect": {
          "oldRejected": 1
        },
        "sceneIncludes": [
          "rejected old instruction"
        ]
      },
      {
        "action": "heal",
        "expect": {
          "isolatedA": 0,
          "term": 2
        },
        "sceneIncludes": [
          "connected, observes term 2"
        ]
      }
    ]
  }
];
