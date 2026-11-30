export const cases=[
  {
    "name": "Age expires an item without needing memory pressure",
    "config": {},
    "initial": {
      "time": 0,
      "resident": 2,
      "expired": 0,
      "evicted": 0
    },
    "steps": [
      {
        "action": "advance-age",
        "expect": {
          "time": 2,
          "resident": 1,
          "expired": 1,
          "evicted": 0,
          "keys": "B"
        },
        "sceneIncludes": [
          "Expired 1; evicted 0"
        ]
      },
      {
        "action": "insert-c",
        "expect": {
          "resident": 2,
          "keys": "B,C",
          "evicted": 0
        },
        "sceneIncludes": [
          "Key C"
        ]
      }
    ]
  },
  {
    "name": "Capacity evicts a still-fresh item before TTL",
    "config": {},
    "initial": {
      "time": 0,
      "evicted": 0
    },
    "steps": [
      {
        "action": "touch-a",
        "expect": {
          "keys": "B,A"
        },
        "sceneIncludes": [
          "A touched"
        ]
      },
      {
        "action": "insert-c",
        "expect": {
          "keys": "A,C",
          "evicted": 1,
          "expired": 0
        },
        "sceneIncludes": [
          "Expired 0; evicted 1"
        ]
      }
    ]
  },
  {
    "name": "Reading does not extend absolute lifetime; reset restores both keys",
    "config": {},
    "initial": {
      "keys": "A,B",
      "time": 0
    },
    "steps": [
      {
        "action": "touch-a",
        "expect": {
          "keys": "B,A"
        },
        "sceneIncludes": [
          "Expires 2"
        ]
      },
      {
        "action": "advance-age",
        "expect": {
          "keys": "B",
          "expired": 1
        },
        "sceneIncludes": [
          "Expired 1"
        ]
      }
    ]
  }
];
