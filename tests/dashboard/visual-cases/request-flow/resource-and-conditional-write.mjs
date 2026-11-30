export const cases=[
  {
    "name": "two editors expose the stale precondition",
    "config": {},
    "initial": {
      "version": 8,
      "writes": 0,
      "conflicts": 0
    },
    "steps": [
      {
        "action": "save-first",
        "expect": {
          "version": 9,
          "writes": 1,
          "status": 200
        },
        "sceneIncludes": [
          "Version 9"
        ]
      },
      {
        "action": "save-stale",
        "expect": {
          "version": 9,
          "writes": 1,
          "conflicts": 1,
          "status": 412
        },
        "sceneIncludes": [
          "412 precondition failed"
        ]
      }
    ]
  },
  {
    "name": "refresh permits a new conditional edit",
    "config": {},
    "initial": {
      "version": 8
    },
    "steps": [
      {
        "action": "save-first",
        "expect": {
          "version": 9
        },
        "sceneIncludes": [
          "Version 9"
        ]
      },
      {
        "action": "refresh-second",
        "expect": {
          "editorB": 9
        },
        "sceneIncludes": [
          "Read version 9"
        ]
      },
      {
        "action": "save-second",
        "expect": {
          "version": 10,
          "writes": 2,
          "status": 200
        },
        "sceneIncludes": [
          "Version 10"
        ]
      }
    ]
  },
  {
    "name": "reset restarts from the original representation",
    "config": {},
    "initial": {
      "version": 8,
      "editorB": 8,
      "writes": 0
    },
    "steps": [
      {
        "action": "save-second",
        "expect": {
          "version": 9,
          "writes": 1
        },
        "sceneIncludes": [
          "Version 9"
        ]
      }
    ]
  }
];
