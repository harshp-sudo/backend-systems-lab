export const cases=[
  {
    "name": "Date bounds prune month partitions",
    "config": {},
    "initial": {
      "inspected": 0,
      "key": "month",
      "hosts": 1
    },
    "steps": [
      {
        "action": "run-range",
        "expect": {
          "inspected": 1
        },
        "sceneIncludes": [
          "June",
          "Pruned"
        ]
      },
      {
        "action": "organization-only",
        "expect": {
          "inspected": 3
        },
        "sceneIncludes": [
          "Inspected"
        ]
      }
    ]
  },
  {
    "name": "Changing the key changes which predicate prunes",
    "config": {},
    "initial": {
      "hosts": 1
    },
    "steps": [
      {
        "action": "partition-by-organization",
        "expect": {
          "key": "organization",
          "inspected": 0
        },
        "sceneIncludes": [
          "Organization A"
        ]
      },
      {
        "action": "run-range",
        "expect": {
          "inspected": 2,
          "hosts": 1
        },
        "sceneIncludes": [
          "Organization B",
          "Inspected"
        ]
      },
      {
        "action": "organization-only",
        "expect": {
          "inspected": 1
        },
        "sceneIncludes": [
          "Pruned"
        ]
      }
    ]
  },
  {
    "name": "Reset restores monthly layout and no prior query",
    "config": {},
    "initial": {
      "key": "month",
      "inspected": 0
    },
    "steps": [
      {
        "action": "organization-only",
        "expect": {
          "inspected": 3
        },
        "sceneIncludes": [
          "Inspected"
        ]
      },
      {
        "action": "run-range",
        "expect": {
          "inspected": 1
        },
        "sceneIncludes": [
          "Pruned"
        ]
      }
    ]
  }
];
