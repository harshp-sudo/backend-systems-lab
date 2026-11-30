export const cases=[
  {
    "name": "A passing artifact can be promoted",
    "config": {},
    "initial": {
      "artifactRevision": 0,
      "deployedRevision": 0
    },
    "steps": [
      {
        "action": "build",
        "expect": {
          "artifactRevision": 1,
          "checkPassed": 0
        },
        "sceneIncludes": [
          "digest A1",
          "required check unknown"
        ]
      },
      {
        "action": "pass",
        "expect": {
          "checkPassed": 1
        },
        "sceneIncludes": [
          "required check pass"
        ]
      },
      {
        "action": "promote",
        "expect": {
          "deployedRevision": 1,
          "promotionBlocked": 0
        },
        "sceneIncludes": [
          "digest A1"
        ]
      }
    ]
  },
  {
    "name": "Failed or missing gates block promotion",
    "config": {},
    "initial": {
      "promotionBlocked": 0
    },
    "steps": [
      {
        "action": "promote",
        "expect": {
          "deployedRevision": 0,
          "promotionBlocked": 1
        },
        "sceneIncludes": [
          "promotion blocked"
        ]
      },
      {
        "action": "build",
        "expect": {
          "artifactRevision": 1
        },
        "sceneIncludes": [
          "digest A1"
        ]
      },
      {
        "action": "fail",
        "expect": {
          "checkPassed": 0
        },
        "sceneIncludes": [
          "required check fail"
        ]
      },
      {
        "action": "promote",
        "expect": {
          "deployedRevision": 0
        },
        "sceneIncludes": [
          "none"
        ]
      }
    ]
  },
  {
    "name": "Rebuild cannot inherit prior artifact evidence; reset starts empty",
    "config": {},
    "initial": {
      "artifactRevision": 0
    },
    "steps": [
      {
        "action": "build",
        "expect": {
          "artifactRevision": 1
        },
        "sceneIncludes": [
          "digest A1"
        ]
      },
      {
        "action": "pass",
        "expect": {
          "checkPassed": 1
        },
        "sceneIncludes": [
          "pass"
        ]
      },
      {
        "action": "promote",
        "expect": {
          "deployedRevision": 1
        },
        "sceneIncludes": [
          "digest A1"
        ]
      },
      {
        "action": "rebuild",
        "expect": {
          "artifactRevision": 2,
          "checkPassed": 0
        },
        "sceneIncludes": [
          "digest A2",
          "required check unknown"
        ]
      },
      {
        "action": "promote",
        "expect": {
          "deployedRevision": 1,
          "promotionBlocked": 1
        },
        "sceneIncludes": [
          "promotion blocked"
        ]
      }
    ]
  }
];
