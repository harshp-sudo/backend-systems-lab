export const cases=[
  {
    "name": "Only one client can replace the version both read",
    "config": {},
    "initial": {
      "items": 1,
      "value": 10,
      "success": 0,
      "conflicts": 0
    },
    "steps": [
      {
        "action": "gets-both",
        "expect": {
          "token": 1
        },
        "sceneIncludes": [
          "Token 1"
        ]
      },
      {
        "action": "cas-first",
        "expect": {
          "value": 11,
          "token": 2,
          "success": 1
        },
        "sceneIncludes": [
          "11 at token 2"
        ]
      },
      {
        "action": "cas-second",
        "expect": {
          "value": 11,
          "conflicts": 1
        },
        "sceneIncludes": [
          "CAS not stored"
        ]
      }
    ]
  },
  {
    "name": "Capacity can remove a live CAS target",
    "config": {},
    "initial": {
      "evicted": 0
    },
    "steps": [
      {
        "action": "gets-both",
        "expect": {
          "token": 1
        },
        "sceneIncludes": [
          "Token 1"
        ]
      },
      {
        "action": "add-b",
        "expect": {
          "items": 2
        },
        "sceneIncludes": [
          "A, B"
        ]
      },
      {
        "action": "add-c",
        "expect": {
          "items": 2,
          "evicted": 1,
          "value": null
        },
        "sceneIncludes": [
          "Evicted",
          "B, C"
        ]
      },
      {
        "action": "cas-first",
        "expect": {
          "conflicts": 1,
          "success": 0
        },
        "sceneIncludes": [
          "CAS not stored"
        ]
      }
    ]
  },
  {
    "name": "Refreshing the token permits a new replacement; reset restores original item",
    "config": {},
    "initial": {
      "value": 10,
      "token": 1
    },
    "steps": [
      {
        "action": "gets-both",
        "expect": {
          "token": 1
        },
        "sceneIncludes": [
          "Token 1"
        ]
      },
      {
        "action": "cas-first",
        "expect": {
          "token": 2
        },
        "sceneIncludes": [
          "11 at token 2"
        ]
      },
      {
        "action": "gets-both",
        "expect": {
          "token": 2
        },
        "sceneIncludes": [
          "Token 2"
        ]
      },
      {
        "action": "cas-second",
        "expect": {
          "value": 12,
          "token": 3,
          "success": 2
        },
        "sceneIncludes": [
          "12 at token 3"
        ]
      }
    ]
  }
];
