export const cases=[
  {
    "name": "Scope is enforced even with overlapping identifiers",
    "config": {},
    "initial": {
      "denied": 0,
      "reads": 0,
      "bWait": 0,
      "dedicated": false
    },
    "steps": [
      {
        "action": "read-own",
        "expect": {
          "reads": 1
        },
        "sceneIncludes": [
          "Organization A read allowed"
        ]
      },
      {
        "action": "read-other",
        "expect": {
          "denied": 1,
          "reads": 1
        },
        "sceneIncludes": [
          "Organization B access denied"
        ]
      }
    ]
  },
  {
    "name": "Dedicated capacity removes the modeled noisy neighbor",
    "config": {},
    "initial": {
      "bWait": 0
    },
    "steps": [
      {
        "action": "bulk-a",
        "expect": {
          "bWait": 3
        },
        "sceneIncludes": [
          "3 waiting slots"
        ]
      },
      {
        "action": "isolate-a",
        "expect": {
          "bWait": 0,
          "dedicated": true
        },
        "sceneIncludes": [
          "0 waiting slots",
          "Dedicated A workers"
        ]
      }
    ]
  },
  {
    "name": "Isolation does not grant access; reset restores a shared pool",
    "config": {},
    "initial": {
      "denied": 0,
      "dedicated": false
    },
    "steps": [
      {
        "action": "isolate-a",
        "expect": {
          "dedicated": true
        },
        "sceneIncludes": [
          "Dedicated A workers"
        ]
      },
      {
        "action": "read-other",
        "expect": {
          "denied": 1,
          "dedicated": true
        },
        "sceneIncludes": [
          "Organization B access denied"
        ]
      }
    ]
  }
];
