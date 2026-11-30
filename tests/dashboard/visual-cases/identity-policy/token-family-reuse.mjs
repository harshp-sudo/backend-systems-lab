export const cases=[
  {
    "name": "each successful refresh spends its predecessor",
    "config": {},
    "initial": {
      "current": 0,
      "issued": 0
    },
    "steps": [
      {
        "action": "rotate-current",
        "expect": {
          "current": 1,
          "issued": 1
        },
        "sceneIncludes": [
          "Current R1"
        ]
      },
      {
        "action": "rotate-current",
        "expect": {
          "current": 2,
          "issued": 2
        },
        "sceneIncludes": [
          "Current R2"
        ]
      }
    ]
  },
  {
    "name": "old refresh reuse revokes the active family",
    "config": {},
    "initial": {
      "revoked": false
    },
    "steps": [
      {
        "action": "rotate-current",
        "expect": {
          "current": 1
        },
        "sceneIncludes": [
          "Current R1"
        ]
      },
      {
        "action": "replay-old",
        "expect": {
          "revoked": true
        },
        "sceneIncludes": [
          "Family revoked"
        ]
      },
      {
        "action": "rotate-current",
        "expect": {
          "current": 1,
          "issued": 1
        },
        "sceneIncludes": [
          "Refresh denied"
        ]
      }
    ]
  },
  {
    "name": "access token lifetime remains separate after reset",
    "config": {},
    "initial": {
      "accessValid": true
    },
    "steps": [
      {
        "action": "rotate-current",
        "expect": {
          "current": 1
        },
        "sceneIncludes": [
          "Current R1"
        ]
      },
      {
        "action": "replay-old",
        "expect": {
          "revoked": true
        },
        "sceneIncludes": [
          "Family revoked"
        ]
      },
      {
        "action": "use-access-token",
        "expect": {
          "accessAllowed": true
        },
        "sceneIncludes": [
          "Access still accepted"
        ]
      },
      {
        "action": "expire-access",
        "expect": {
          "accessValid": false
        },
        "sceneIncludes": [
          "Access expired"
        ]
      },
      {
        "action": "use-access-token",
        "expect": {
          "accessAllowed": false
        },
        "sceneIncludes": [
          "Access rejected"
        ]
      }
    ]
  }
];
