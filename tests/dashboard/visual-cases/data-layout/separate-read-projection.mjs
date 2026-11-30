export const cases=[
  {
    "name": "accepted write precedes read projection",
    "config": {},
    "initial": {
      "writeVersion": 0,
      "readVersion": 0
    },
    "steps": [
      {
        "action": "save-offer",
        "expect": {
          "writeVersion": 1,
          "lag": 1
        },
        "sceneIncludes": [
          "Write version 1"
        ]
      },
      {
        "action": "read-after-write",
        "expect": {
          "pending": true
        },
        "sceneIncludes": [
          "Read pending"
        ]
      },
      {
        "action": "project-change",
        "expect": {
          "readVersion": 1,
          "lag": 0,
          "pending": false
        },
        "sceneIncludes": [
          "Read version 1"
        ]
      }
    ]
  },
  {
    "name": "invalid command does not change write truth",
    "config": {},
    "initial": {
      "writeVersion": 0
    },
    "steps": [
      {
        "action": "reject-command",
        "expect": {
          "writeVersion": 0,
          "rejected": 1
        },
        "sceneIncludes": [
          "1 commands rejected"
        ]
      }
    ]
  },
  {
    "name": "reset restores aligned models and projection can catch up",
    "config": {},
    "initial": {
      "lag": 0
    },
    "steps": [
      {
        "action": "save-offer",
        "expect": {
          "writeVersion": 1
        },
        "sceneIncludes": [
          "Write version 1"
        ]
      },
      {
        "action": "save-offer",
        "expect": {
          "writeVersion": 2,
          "lag": 2
        },
        "sceneIncludes": [
          "Write version 2"
        ]
      },
      {
        "action": "project-change",
        "expect": {
          "readVersion": 2,
          "lag": 0
        },
        "sceneIncludes": [
          "Read version 2"
        ]
      }
    ]
  }
];
