export const cases=[
  {
    "name": "Prepared green receives new traffic while blue drains",
    "config": {},
    "initial": {
      "greenReady": 0,
      "greenTraffic": 0,
      "blueConnections": 2
    },
    "steps": [
      {
        "action": "warm",
        "expect": {
          "greenReady": 1
        },
        "sceneIncludes": [
          "permitted"
        ]
      },
      {
        "action": "cutover",
        "expect": {
          "greenTraffic": 100,
          "blueConnections": 2
        },
        "sceneIncludes": [
          "green",
          "2 old connections"
        ]
      },
      {
        "action": "drain",
        "expect": {
          "blueConnections": 0
        },
        "sceneIncludes": [
          "0 old connections"
        ]
      },
      {
        "action": "reverse",
        "expect": {
          "greenTraffic": 0,
          "blocked": 0
        },
        "sceneIncludes": [
          "blue"
        ]
      }
    ]
  },
  {
    "name": "Unready cutover is blocked",
    "config": {},
    "initial": {
      "greenReady": 0
    },
    "steps": [
      {
        "action": "cutover",
        "expect": {
          "greenTraffic": 0,
          "blocked": 1
        },
        "sceneIncludes": [
          "blocked"
        ]
      }
    ]
  },
  {
    "name": "Persisted incompatible writes survive and block simple reversal",
    "config": {},
    "initial": {
      "dataFormat": 1
    },
    "steps": [
      {
        "action": "warm",
        "expect": {
          "greenReady": 1
        },
        "sceneIncludes": [
          "permitted"
        ]
      },
      {
        "action": "cutover",
        "expect": {
          "greenTraffic": 100
        },
        "sceneIncludes": [
          "green"
        ]
      },
      {
        "action": "format",
        "expect": {
          "dataFormat": 2
        },
        "sceneIncludes": [
          "blue cannot read this format"
        ]
      },
      {
        "action": "reverse",
        "expect": {
          "greenTraffic": 100,
          "blocked": 1,
          "dataFormat": 2
        },
        "sceneIncludes": [
          "blocked",
          "format 2"
        ]
      }
    ]
  }
];
