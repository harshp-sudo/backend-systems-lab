export const cases=[
  {
    "name": "additive field keeps existing meaning",
    "config": {},
    "initial": {
      "oldCompatible": true,
      "versions": 1
    },
    "steps": [
      {
        "action": "add-field",
        "expect": {
          "oldCompatible": true,
          "newCompatible": true
        },
        "sceneIncludes": [
          "displayName added"
        ]
      }
    ]
  },
  {
    "name": "unit change breaks old interpretation",
    "config": {},
    "initial": {
      "oldCompatible": true
    },
    "steps": [
      {
        "action": "change-units",
        "expect": {
          "oldCompatible": false,
          "versions": 1
        },
        "sceneIncludes": [
          "Old client misreads"
        ]
      }
    ]
  },
  {
    "name": "parallel boundary restores old semantics and reset is baseline",
    "config": {},
    "initial": {
      "versions": 1
    },
    "steps": [
      {
        "action": "change-units",
        "expect": {
          "oldCompatible": false
        },
        "sceneIncludes": [
          "Dollars replaces cents"
        ]
      },
      {
        "action": "route-versions",
        "expect": {
          "oldCompatible": true,
          "newCompatible": true,
          "versions": 2
        },
        "sceneIncludes": [
          "v1 cents; v2 dollars"
        ]
      }
    ]
  }
];
