export const cases=[
  {
    "name": "Partial apply retains the successful provider action",
    "config": {},
    "initial": {
      "actualResources": 0,
      "recordedResources": 0
    },
    "steps": [
      {
        "action": "plan",
        "expect": {
          "plannedChanges": 2,
          "planCurrent": 1
        },
        "sceneIncludes": [
          "2 proposed changes"
        ]
      },
      {
        "action": "apply-fail",
        "expect": {
          "actualResources": 1,
          "recordedResources": 1,
          "failed": 1,
          "planCurrent": 0
        },
        "sceneIncludes": [
          "network exists",
          "permission absent",
          "replan required"
        ]
      }
    ]
  },
  {
    "name": "Repair and fresh plan finish only remaining resource",
    "config": {},
    "initial": {
      "actualResources": 0
    },
    "steps": [
      {
        "action": "plan",
        "expect": {
          "plannedChanges": 2
        },
        "sceneIncludes": [
          "2 proposed changes"
        ]
      },
      {
        "action": "apply-fail",
        "expect": {
          "actualResources": 1
        },
        "sceneIncludes": [
          "network exists"
        ]
      },
      {
        "action": "repair",
        "expect": {
          "actualResources": 1
        },
        "sceneIncludes": [
          "permission absent"
        ]
      },
      {
        "action": "plan",
        "expect": {
          "plannedChanges": 1
        },
        "sceneIncludes": [
          "1 proposed changes"
        ]
      },
      {
        "action": "apply",
        "expect": {
          "actualResources": 2,
          "recordedResources": 2,
          "failed": 0
        },
        "sceneIncludes": [
          "permission exists"
        ]
      }
    ]
  },
  {
    "name": "No valid plan/permission means no unsupported apply; reset starts empty",
    "config": {},
    "initial": {
      "actualResources": 0
    },
    "steps": [
      {
        "action": "apply",
        "expect": {
          "actualResources": 0
        },
        "sceneIncludes": [
          "network absent"
        ]
      },
      {
        "action": "repair",
        "expect": {
          "actualResources": 0
        },
        "sceneIncludes": [
          "network absent"
        ]
      },
      {
        "action": "apply",
        "expect": {
          "actualResources": 0
        },
        "sceneIncludes": [
          "replan required"
        ]
      },
      {
        "action": "plan",
        "expect": {
          "plannedChanges": 2
        },
        "sceneIncludes": [
          "2 proposed changes"
        ]
      },
      {
        "action": "apply",
        "expect": {
          "actualResources": 2
        },
        "sceneIncludes": [
          "2 managed resources"
        ]
      }
    ]
  },
  {
    "name": "A complete stack and zero-change plan cannot regress on forced failure",
    "config": {},
    "initial": {
      "actualResources": 0
    },
    "steps": [
      {
        "action": "repair",
        "expect": {
          "planCurrent": 0
        },
        "sceneIncludes": [
          "replan required"
        ]
      },
      {
        "action": "plan",
        "expect": {
          "plannedChanges": 2
        },
        "sceneIncludes": [
          "2 proposed changes"
        ]
      },
      {
        "action": "apply",
        "expect": {
          "actualResources": 2,
          "recordedResources": 2
        },
        "sceneIncludes": [
          "permission exists"
        ]
      },
      {
        "action": "plan",
        "expect": {
          "plannedChanges": 0,
          "planCurrent": 1
        },
        "sceneIncludes": [
          "0 proposed changes"
        ]
      },
      {
        "action": "apply-fail",
        "expect": {
          "actualResources": 2,
          "recordedResources": 2,
          "failed": 0
        },
        "sceneIncludes": [
          "2 managed resources",
          "permission exists"
        ]
      }
    ]
  }
];
