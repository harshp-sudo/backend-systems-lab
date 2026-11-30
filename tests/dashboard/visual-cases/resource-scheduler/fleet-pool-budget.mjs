export const cases=[
  {
    "name": "Maximum task count follows anchor arithmetic",
    "config": {},
    "initial": {
      "sessions": 1440,
      "overBudget": 0
    },
    "steps": [
      {
        "action": "tasks",
        "expect": {
          "sessions": 2880,
          "tasks": 60
        },
        "sceneIncludes": [
          "2880 / 3000 potential sessions"
        ]
      }
    ]
  },
  {
    "name": "Rollout overlap crosses allocation; smaller pool restores it",
    "config": {},
    "initial": {
      "generations": 1
    },
    "steps": [
      {
        "action": "tasks",
        "expect": {
          "sessions": 2880
        },
        "sceneIncludes": [
          "60 tasks"
        ]
      },
      {
        "action": "overlap",
        "expect": {
          "sessions": 5760,
          "overBudget": 1
        },
        "sceneIncludes": [
          "over budget"
        ]
      },
      {
        "action": "pool",
        "expect": {
          "sessions": 2880,
          "overBudget": 0
        },
        "sceneIncludes": [
          "within budget"
        ]
      }
    ]
  },
  {
    "name": "Worker multiplicity matters and repeated choices are bounded",
    "config": {},
    "initial": {
      "workers": 4
    },
    "steps": [
      {
        "action": "tasks",
        "expect": {
          "tasks": 60
        },
        "sceneIncludes": [
          "60 tasks"
        ]
      },
      {
        "action": "overlap",
        "expect": {
          "generations": 2
        },
        "sceneIncludes": [
          "2 active generations"
        ]
      },
      {
        "action": "pool",
        "expect": {
          "pool": 6
        },
        "sceneIncludes": [
          "6 potential sessions"
        ]
      },
      {
        "action": "workers",
        "expect": {
          "workers": 1,
          "sessions": 720
        },
        "sceneIncludes": [
          "720 / 3000 potential sessions"
        ]
      },
      {
        "action": "workers",
        "expect": {
          "sessions": 720
        },
        "sceneIncludes": [
          "1 workers per task"
        ]
      }
    ]
  }
];
