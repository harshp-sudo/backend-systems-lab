export const cases=[
  {
    "name": "Uncoalesced expiry burst duplicates admitted work",
    "config": {},
    "initial": {
      "loads": 0,
      "inFlight": 0,
      "waiters": 0,
      "refused": 0
    },
    "steps": [
      {
        "action": "expire-hot",
        "expect": {
          "fresh": false
        },
        "sceneIncludes": [
          "Expired"
        ]
      },
      {
        "action": "burst-same",
        "expect": {
          "loads": 3,
          "inFlight": 3,
          "refused": 1,
          "waiters": 0
        },
        "sceneIncludes": [
          "Duplicate hot-key loads admitted",
          "3 / 3 in flight"
        ]
      }
    ]
  },
  {
    "name": "Single-flight collapses same-key work but not distinct keys",
    "config": {},
    "initial": {
      "loads": 0
    },
    "steps": [
      {
        "action": "enable-singleflight",
        "expect": {
          "single": true
        },
        "sceneIncludes": [
          "Single-flight"
        ]
      },
      {
        "action": "expire-hot",
        "expect": {
          "fresh": false
        },
        "sceneIncludes": [
          "Expired"
        ]
      },
      {
        "action": "burst-same",
        "expect": {
          "loads": 1,
          "waiters": 3,
          "inFlight": 1
        },
        "sceneIncludes": [
          "One hot-key load; three waiters"
        ]
      },
      {
        "action": "distinct-burst",
        "expect": {
          "loads": 3,
          "inFlight": 3,
          "refused": 2
        },
        "sceneIncludes": [
          "Distinct keys still need separate loads"
        ]
      }
    ]
  },
  {
    "name": "Completion warms hot key; reset restores the initial warm state",
    "config": {},
    "initial": {
      "fresh": true,
      "loads": 0
    },
    "steps": [
      {
        "action": "expire-hot",
        "expect": {
          "fresh": false
        },
        "sceneIncludes": [
          "Expired"
        ]
      },
      {
        "action": "enable-singleflight",
        "expect": {
          "single": true
        },
        "sceneIncludes": [
          "Single-flight"
        ]
      },
      {
        "action": "burst-same",
        "expect": {
          "loads": 1
        },
        "sceneIncludes": [
          "1 / 3 in flight"
        ]
      },
      {
        "action": "finish-loads",
        "expect": {
          "fresh": true,
          "inFlight": 0,
          "waiters": 0
        },
        "sceneIncludes": [
          "Admitted loads completed"
        ]
      },
      {
        "action": "burst-same",
        "expect": {
          "loads": 1,
          "inFlight": 0
        },
        "sceneIncludes": [
          "Four warm hits"
        ]
      }
    ]
  },
  {
    "name": "Same-key waiters stop at seven while a single load remains in flight",
    "config": {},
    "initial": {
      "loads": 0,
      "inFlight": 0,
      "waiters": 0,
      "refused": 0,
      "single": false,
      "fresh": true
    },
    "steps": [
      {
        "action": "enable-singleflight",
        "expect": {
          "single": true,
          "loads": 0,
          "waiters": 0
        },
        "sceneIncludes": [
          "Single-flight"
        ]
      },
      {
        "action": "expire-hot",
        "expect": {
          "fresh": false,
          "loads": 0,
          "inFlight": 0
        },
        "sceneIncludes": [
          "Expired"
        ]
      },
      {
        "action": "burst-same",
        "expect": {
          "loads": 1,
          "inFlight": 1,
          "waiters": 3,
          "refused": 0
        },
        "sceneIncludes": [
          "3 joined; 0 refused",
          "1 loads started"
        ]
      },
      {
        "action": "burst-same",
        "expect": {
          "loads": 1,
          "inFlight": 1,
          "waiters": 7,
          "refused": 0
        },
        "sceneIncludes": [
          "7 joined; 0 refused"
        ]
      },
      {
        "action": "burst-same",
        "expect": {
          "loads": 1,
          "inFlight": 1,
          "waiters": 7,
          "refused": 4
        },
        "sceneIncludes": [
          "7 joined; 4 refused",
          "1 loads started"
        ]
      },
      {
        "action": "burst-same",
        "expect": {
          "loads": 1,
          "inFlight": 1,
          "waiters": 7,
          "refused": 8
        },
        "sceneIncludes": [
          "7 joined; 8 refused",
          "1 loads started"
        ]
      },
      {
        "action": "finish-loads",
        "expect": {
          "loads": 1,
          "inFlight": 0,
          "waiters": 0,
          "refused": 8,
          "fresh": true
        },
        "sceneIncludes": [
          "Fresh",
          "0 joined; 8 refused"
        ]
      }
    ]
  }
];
