export const cases=[
  {
    "name": "Complete recent chain meets the stated fifteen-minute RPO after verification",
    "config": {},
    "initial": {
      "primaryLost": 0,
      "restoreVerified": 0
    },
    "steps": [
      {
        "action": "lose",
        "expect": {
          "primaryLost": 1
        },
        "sceneIncludes": [
          "12:00 failure"
        ]
      },
      {
        "action": "recent",
        "expect": {
          "dataLossMinutes": 5,
          "chainUsable": 1
        },
        "sceneIncludes": [
          "selected 11:55"
        ]
      },
      {
        "action": "restore",
        "expect": {
          "restoreVerified": 1,
          "rpoMet": 1,
          "planningRecoveryMinutes": 145
        },
        "sceneIncludes": [
          "restore verified"
        ]
      }
    ]
  },
  {
    "name": "Required log gap blocks the recent point but older point remains explicit",
    "config": {},
    "initial": {
      "chainUsable": 1
    },
    "steps": [
      {
        "action": "lose",
        "expect": {
          "primaryLost": 1
        },
        "sceneIncludes": [
          "12:00 failure"
        ]
      },
      {
        "action": "recent",
        "expect": {
          "dataLossMinutes": 5
        },
        "sceneIncludes": [
          "11:55"
        ]
      },
      {
        "action": "gap",
        "expect": {
          "chainUsable": 0
        },
        "sceneIncludes": [
          "selected restore blocked"
        ]
      },
      {
        "action": "restore",
        "expect": {
          "restoreVerified": 0,
          "rpoMet": 0
        },
        "sceneIncludes": [
          "restore not verified"
        ]
      },
      {
        "action": "old",
        "expect": {
          "chainUsable": 1,
          "dataLossMinutes": 18
        },
        "sceneIncludes": [
          "11:42"
        ]
      },
      {
        "action": "restore",
        "expect": {
          "restoreVerified": 1,
          "rpoMet": 0
        },
        "sceneIncludes": [
          "18 minute data-loss window"
        ]
      }
    ]
  },
  {
    "name": "Surviving bytes without key access cannot restore; reset restores prerequisites",
    "config": {},
    "initial": {
      "restoreVerified": 0
    },
    "steps": [
      {
        "action": "lose",
        "expect": {
          "primaryLost": 1
        },
        "sceneIncludes": [
          "12:00 failure"
        ]
      },
      {
        "action": "keys",
        "expect": {
          "chainUsable": 0
        },
        "sceneIncludes": [
          "access missing"
        ]
      },
      {
        "action": "restore",
        "expect": {
          "restoreVerified": 0
        },
        "sceneIncludes": [
          "restore not verified"
        ]
      }
    ]
  }
];
