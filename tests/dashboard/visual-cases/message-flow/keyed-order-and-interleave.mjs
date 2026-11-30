export const cases=[
  {
    "name": "independent Transactions interleave while each version stays ordered",
    "config": {},
    "initial": {
      "aVersion": 0,
      "bVersion": 0
    },
    "steps": [
      {
        "action": "deliver-a-one",
        "expect": {
          "aVersion": 1
        },
        "sceneIncludes": [
          "A version 1"
        ]
      },
      {
        "action": "deliver-b-one",
        "expect": {
          "aVersion": 1,
          "bVersion": 1
        },
        "sceneIncludes": [
          "B version 1"
        ]
      },
      {
        "action": "deliver-a-two",
        "expect": {
          "aVersion": 2
        },
        "sceneIncludes": [
          "A version 2"
        ]
      }
    ]
  },
  {
    "name": "gap cannot silently skip a dependent version",
    "config": {},
    "initial": {
      "aVersion": 0,
      "gaps": 0
    },
    "steps": [
      {
        "action": "deliver-a-two",
        "expect": {
          "aVersion": 0,
          "gaps": 1
        },
        "sceneIncludes": [
          "Gap waiting for 1"
        ]
      },
      {
        "action": "deliver-a-one",
        "expect": {
          "aVersion": 1
        },
        "sceneIncludes": [
          "A version 1"
        ]
      },
      {
        "action": "deliver-a-two",
        "expect": {
          "aVersion": 2
        },
        "sceneIncludes": [
          "A version 2"
        ]
      }
    ]
  },
  {
    "name": "stale retry does not overwrite and reset restores both keys",
    "config": {},
    "initial": {
      "aVersion": 0,
      "stale": 0
    },
    "steps": [
      {
        "action": "deliver-a-one",
        "expect": {
          "aVersion": 1
        },
        "sceneIncludes": [
          "A version 1"
        ]
      },
      {
        "action": "deliver-a-two",
        "expect": {
          "aVersion": 2
        },
        "sceneIncludes": [
          "A version 2"
        ]
      },
      {
        "action": "retry-a-one",
        "expect": {
          "aVersion": 2,
          "stale": 1
        },
        "sceneIncludes": [
          "Stale duplicate ignored"
        ]
      }
    ]
  }
];
