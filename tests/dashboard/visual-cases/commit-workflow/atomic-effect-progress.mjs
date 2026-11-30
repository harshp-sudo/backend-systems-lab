export const cases=[
  {
    "name": "one commit includes marker effect and progress",
    "config": {},
    "initial": {
      "effects": 0,
      "progress": 0
    },
    "steps": [
      {
        "action": "stage-input",
        "expect": {
          "staged": true
        },
        "sceneIncludes": [
          "Pending local transaction"
        ]
      },
      {
        "action": "commit-local",
        "expect": {
          "effects": 1,
          "progress": 1,
          "marker": true
        },
        "sceneIncludes": [
          "Effect 1; position 1"
        ]
      },
      {
        "action": "replay-input",
        "expect": {
          "effects": 1,
          "duplicates": 1
        },
        "sceneIncludes": [
          "1 duplicate inputs"
        ]
      }
    ]
  },
  {
    "name": "crash before commit rolls back all local parts",
    "config": {},
    "initial": {
      "effects": 0,
      "marker": false
    },
    "steps": [
      {
        "action": "stage-input",
        "expect": {
          "staged": true
        },
        "sceneIncludes": [
          "Pending local transaction"
        ]
      },
      {
        "action": "crash-before-commit",
        "expect": {
          "effects": 0,
          "progress": 0,
          "marker": false,
          "staged": false
        },
        "sceneIncludes": [
          "Rolled back"
        ]
      },
      {
        "action": "replay-input",
        "expect": {
          "staged": true
        },
        "sceneIncludes": [
          "Pending local transaction"
        ]
      },
      {
        "action": "commit-local",
        "expect": {
          "effects": 1,
          "progress": 1
        },
        "sceneIncludes": [
          "Effect 1; position 1"
        ]
      }
    ]
  },
  {
    "name": "uncoordinated external transfer remains outside local guarantee",
    "config": {},
    "initial": {
      "externalEffects": 0
    },
    "steps": [
      {
        "action": "stage-input",
        "expect": {
          "staged": true
        },
        "sceneIncludes": [
          "Pending local transaction"
        ]
      },
      {
        "action": "commit-local",
        "expect": {
          "effects": 1
        },
        "sceneIncludes": [
          "Effect 1; position 1"
        ]
      },
      {
        "action": "call-external",
        "expect": {
          "externalEffects": 1
        },
        "sceneIncludes": [
          "1 external transfers"
        ]
      },
      {
        "action": "replay-input",
        "expect": {
          "effects": 1,
          "duplicates": 1
        },
        "sceneIncludes": [
          "1 duplicate inputs"
        ]
      },
      {
        "action": "call-external",
        "expect": {
          "effects": 1,
          "externalEffects": 2
        },
        "sceneIncludes": [
          "2 external transfers"
        ]
      }
    ]
  },
  {
    "name": "post-commit crash cannot roll back committed outcome",
    "config": {},
    "initial": {
      "effects": 0
    },
    "steps": [
      {
        "action": "stage-input",
        "expect": {
          "staged": true
        },
        "sceneIncludes": [
          "Pending local transaction"
        ]
      },
      {
        "action": "commit-local",
        "expect": {
          "effects": 1,
          "progress": 1
        },
        "sceneIncludes": [
          "Local commit complete"
        ]
      },
      {
        "action": "crash-before-commit",
        "expect": {
          "effects": 1,
          "progress": 1,
          "marker": true,
          "status": "Local commit complete"
        },
        "sceneIncludes": [
          "Local commit complete"
        ]
      },
      {
        "action": "replay-input",
        "expect": {
          "effects": 1,
          "duplicates": 1
        },
        "sceneIncludes": [
          "1 duplicate inputs"
        ]
      }
    ]
  }
];
