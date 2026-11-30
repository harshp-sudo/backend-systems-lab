export const cases=[
  {
    "name": "Overload creates backlog despite useful completions",
    "config": {},
    "initial": {
      "backlog": 0,
      "rejected": 0
    },
    "steps": [
      {
        "action": "overload",
        "expect": {
          "backlog": 2,
          "completed": 4
        },
        "sceneIncludes": [
          "2 / 12 queued"
        ]
      },
      {
        "action": "overload",
        "expect": {
          "backlog": 4,
          "completed": 8
        },
        "sceneIncludes": [
          "4 / 12 queued"
        ]
      },
      {
        "action": "overload",
        "expect": {
          "backlog": 6,
          "completed": 12
        },
        "sceneIncludes": [
          "6 / 12 queued"
        ]
      }
    ]
  },
  {
    "name": "Recovery drains by spare rather than total capacity",
    "config": {},
    "initial": {
      "backlog": 0
    },
    "steps": [
      {
        "action": "overload",
        "expect": {
          "backlog": 2
        },
        "sceneIncludes": [
          "2 / 12 queued"
        ]
      },
      {
        "action": "overload",
        "expect": {
          "backlog": 4
        },
        "sceneIncludes": [
          "4 / 12 queued"
        ]
      },
      {
        "action": "recover",
        "expect": {
          "backlog": 2
        },
        "sceneIncludes": [
          "2 / 12 queued"
        ]
      },
      {
        "action": "pause",
        "expect": {
          "backlog": 0
        },
        "sceneIncludes": [
          "0 / 12 queued"
        ]
      }
    ]
  },
  {
    "name": "Bounded queue sheds excess and reset starts empty",
    "config": {},
    "initial": {
      "rejected": 0
    },
    "steps": [
      {
        "action": "overload",
        "expect": {
          "backlog": 2
        },
        "sceneIncludes": [
          "queued"
        ]
      },
      {
        "action": "overload",
        "expect": {
          "backlog": 4
        },
        "sceneIncludes": [
          "queued"
        ]
      },
      {
        "action": "overload",
        "expect": {
          "backlog": 6
        },
        "sceneIncludes": [
          "queued"
        ]
      },
      {
        "action": "overload",
        "expect": {
          "backlog": 8
        },
        "sceneIncludes": [
          "queued"
        ]
      },
      {
        "action": "overload",
        "expect": {
          "backlog": 10
        },
        "sceneIncludes": [
          "queued"
        ]
      },
      {
        "action": "overload",
        "expect": {
          "backlog": 12,
          "rejected": 0
        },
        "sceneIncludes": [
          "12 / 12 queued"
        ]
      },
      {
        "action": "overload",
        "expect": {
          "backlog": 12,
          "rejected": 2
        },
        "sceneIncludes": [
          "2 rejected"
        ]
      }
    ]
  }
];
