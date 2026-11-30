export const cases=[
  {
    "name": "offset repeats a shifted Transaction",
    "config": {},
    "initial": {
      "page": 0,
      "duplicates": 0
    },
    "steps": [
      {
        "action": "first-page",
        "expect": {
          "page": 1
        },
        "sceneIncludes": [
          "50, 40"
        ]
      },
      {
        "action": "insert-new",
        "expect": {
          "rows": 5
        },
        "sceneIncludes": [
          "60, 50, 40, 30, 20"
        ]
      },
      {
        "action": "next-offset",
        "expect": {
          "page": 2,
          "duplicates": 1
        },
        "sceneIncludes": [
          "40, 30"
        ]
      }
    ]
  },
  {
    "name": "stable-key cursor avoids a newer insertion",
    "config": {},
    "initial": {
      "page": 0
    },
    "steps": [
      {
        "action": "first-page",
        "expect": {
          "page": 1
        },
        "sceneIncludes": [
          "50, 40"
        ]
      },
      {
        "action": "insert-new",
        "expect": {
          "rows": 5
        },
        "sceneIncludes": [
          "60, 50"
        ]
      },
      {
        "action": "next-cursor",
        "expect": {
          "page": 2,
          "duplicates": 0
        },
        "sceneIncludes": [
          "30, 20"
        ]
      }
    ]
  },
  {
    "name": "reset restores original collection and no boundary",
    "config": {},
    "initial": {
      "rows": 4,
      "page": 0
    },
    "steps": [
      {
        "action": "first-page",
        "expect": {
          "page": 1,
          "boundary": 40
        },
        "sceneIncludes": [
          "Boundary 40"
        ]
      },
      {
        "action": "next-cursor",
        "expect": {
          "page": 2,
          "duplicates": 0
        },
        "sceneIncludes": [
          "30, 20"
        ]
      }
    ]
  }
];
