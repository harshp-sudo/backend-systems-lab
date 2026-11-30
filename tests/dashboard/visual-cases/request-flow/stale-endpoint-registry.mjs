export const cases=[
  {
    "name": "Registry change does not instantly rewrite caller cache",
    "config": {},
    "initial": {
      "success": 0,
      "failed": 0,
      "cached": "Quote-A"
    },
    "steps": [
      {
        "action": "replace-instance",
        "expect": {
          "registry": "Quote-B",
          "cached": "Quote-A"
        },
        "sceneIncludes": [
          "Quote-A stopped"
        ]
      },
      {
        "action": "call-cached",
        "expect": {
          "failed": 1,
          "success": 0
        },
        "sceneIncludes": [
          "Quote-A stopped"
        ]
      },
      {
        "action": "refresh-registry",
        "expect": {
          "cached": "Quote-B"
        },
        "sceneIncludes": [
          "Quote-B serving"
        ]
      },
      {
        "action": "call-cached",
        "expect": {
          "success": 1
        },
        "sceneIncludes": [
          "Quote-B serving"
        ]
      }
    ]
  },
  {
    "name": "Expiry triggers refresh on the next call",
    "config": {},
    "initial": {
      "age": 0
    },
    "steps": [
      {
        "action": "replace-instance",
        "expect": {
          "registry": "Quote-B"
        },
        "sceneIncludes": [
          "Quote-A stopped"
        ]
      },
      {
        "action": "age-cache",
        "expect": {
          "age": 6
        },
        "sceneIncludes": [
          "age 6"
        ]
      },
      {
        "action": "call-cached",
        "expect": {
          "age": 0,
          "cached": "Quote-B",
          "success": 1,
          "failed": 0
        },
        "sceneIncludes": [
          "Quote-B serving"
        ]
      }
    ]
  },
  {
    "name": "Warm original endpoint succeeds; reset restores original mapping",
    "config": {},
    "initial": {
      "cached": "Quote-A",
      "success": 0
    },
    "steps": [
      {
        "action": "call-cached",
        "expect": {
          "success": 1
        },
        "sceneIncludes": [
          "Quote-A serving"
        ]
      },
      {
        "action": "replace-instance",
        "expect": {
          "registry": "Quote-B"
        },
        "sceneIncludes": [
          "Quote-A stopped"
        ]
      }
    ]
  }
];
