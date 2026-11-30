export const cases=[
  {
    "name": "same identity reuses committed Offer outcome",
    "config": {},
    "initial": {
      "effects": 0,
      "replays": 0
    },
    "steps": [
      {
        "action": "save-offer",
        "expect": {
          "effects": 1,
          "amount": 3000000
        },
        "sceneIncludes": [
          "Offer 1"
        ]
      },
      {
        "action": "retry-same",
        "expect": {
          "effects": 1,
          "replays": 1
        },
        "sceneIncludes": [
          "Replayed outcome"
        ]
      }
    ]
  },
  {
    "name": "same key different payload conflicts",
    "config": {},
    "initial": {
      "effects": 0
    },
    "steps": [
      {
        "action": "save-offer",
        "expect": {
          "effects": 1
        },
        "sceneIncludes": [
          "Offer 1"
        ]
      },
      {
        "action": "reuse-different",
        "expect": {
          "effects": 1,
          "conflicts": 1
        },
        "sceneIncludes": [
          "Intent conflict"
        ]
      }
    ]
  },
  {
    "name": "reset has no record and rollback creates no Offer",
    "config": {},
    "initial": {
      "effects": 0,
      "amount": 0
    },
    "steps": [
      {
        "action": "crash-before-commit",
        "expect": {
          "effects": 0,
          "amount": 0
        },
        "sceneIncludes": [
          "Rolled back"
        ]
      },
      {
        "action": "retry-same",
        "expect": {
          "effects": 1
        },
        "sceneIncludes": [
          "Offer 1"
        ]
      }
    ]
  }
];
