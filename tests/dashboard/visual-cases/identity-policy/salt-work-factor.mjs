export const cases=[
  {
    "name": "equal symbolic passwords under distinct salts differ",
    "config": {},
    "initial": {
      "generated": false,
      "workUnits": 1
    },
    "steps": [
      {
        "action": "derive-verifiers",
        "expect": {
          "generated": true,
          "distinct": true,
          "assumedCost": 10
        },
        "sceneIncludes": [
          "H(P,S-A,w1)",
          "H(P,S-B,w1)"
        ]
      }
    ]
  },
  {
    "name": "reusing a salt reveals equality in this symbolic model",
    "config": {},
    "initial": {
      "sameSalt": false
    },
    "steps": [
      {
        "action": "reuse-salt",
        "expect": {
          "sameSalt": true
        },
        "sceneIncludes": [
          "Salt B = S-A"
        ]
      },
      {
        "action": "derive-verifiers",
        "expect": {
          "distinct": false
        },
        "sceneIncludes": [
          "H(P,S-A,w1)"
        ]
      }
    ]
  },
  {
    "name": "more assumed work increases cost only after fresh derivation",
    "config": {},
    "initial": {
      "workUnits": 1
    },
    "steps": [
      {
        "action": "increase-work",
        "expect": {
          "workUnits": 2,
          "generated": false
        },
        "sceneIncludes": [
          "Work 2"
        ]
      },
      {
        "action": "derive-verifiers",
        "expect": {
          "assumedCost": 20,
          "distinct": true
        },
        "sceneIncludes": [
          "H(P,S-A,w2)",
          "H(P,S-B,w2)"
        ]
      }
    ]
  }
];
