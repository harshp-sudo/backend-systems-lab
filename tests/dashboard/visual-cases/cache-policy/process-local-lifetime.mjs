export const cases=[
  {
    "name": "Warm one process then route to a cold one",
    "config": {},
    "initial": {
      "originReads": 0,
      "hits": 0,
      "copies": 0,
      "active": "A"
    },
    "steps": [
      {
        "action": "read-active",
        "expect": {
          "originReads": 1,
          "copies": 1
        },
        "sceneIncludes": [
          "Warm vehicle facts",
          "Process A"
        ]
      },
      {
        "action": "read-active",
        "expect": {
          "hits": 1,
          "originReads": 1
        },
        "sceneIncludes": [
          "Warm vehicle facts"
        ]
      },
      {
        "action": "route-b",
        "expect": {
          "active": "B"
        },
        "sceneIncludes": [
          "Process B",
          "Empty heap"
        ]
      },
      {
        "action": "read-active",
        "expect": {
          "originReads": 2,
          "copies": 2
        },
        "sceneIncludes": [
          "Warm vehicle facts"
        ]
      }
    ]
  },
  {
    "name": "Restart loses only the selected heap",
    "config": {},
    "initial": {
      "copies": 0
    },
    "steps": [
      {
        "action": "read-active",
        "expect": {
          "copies": 1
        },
        "sceneIncludes": [
          "Warm vehicle facts"
        ]
      },
      {
        "action": "route-b",
        "expect": {
          "active": "B"
        },
        "sceneIncludes": [
          "Process B"
        ]
      },
      {
        "action": "read-active",
        "expect": {
          "copies": 2
        },
        "sceneIncludes": [
          "Warm vehicle facts"
        ]
      },
      {
        "action": "restart-active",
        "expect": {
          "copies": 1
        },
        "sceneIncludes": [
          "Empty heap"
        ]
      },
      {
        "action": "read-active",
        "expect": {
          "originReads": 3,
          "copies": 2
        },
        "sceneIncludes": [
          "Warm vehicle facts"
        ]
      }
    ]
  },
  {
    "name": "Reset discards both warm copies",
    "config": {},
    "initial": {
      "copies": 0,
      "originReads": 0
    },
    "steps": [
      {
        "action": "read-active",
        "expect": {
          "copies": 1
        },
        "sceneIncludes": [
          "Warm vehicle facts"
        ]
      },
      {
        "action": "restart-active",
        "expect": {
          "copies": 0
        },
        "sceneIncludes": [
          "Empty heap"
        ]
      }
    ]
  }
];
