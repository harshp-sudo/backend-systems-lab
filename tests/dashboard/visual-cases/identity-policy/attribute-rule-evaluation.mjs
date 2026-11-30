export const cases=[
  {
    "name": "all required trusted predicates must hold",
    "config": {},
    "initial": {
      "assurance": false,
      "permitted": false
    },
    "steps": [
      {
        "action": "evaluate-policy",
        "expect": {
          "permitted": false,
          "reason": "assurance"
        },
        "sceneIncludes": [
          "Denied assurance"
        ]
      },
      {
        "action": "verify-assurance",
        "expect": {
          "assurance": true
        },
        "sceneIncludes": [
          "Assurance current"
        ]
      },
      {
        "action": "evaluate-policy",
        "expect": {
          "permitted": true
        },
        "sceneIncludes": [
          "Permit document read"
        ]
      }
    ]
  },
  {
    "name": "cross-Organization access fails despite assurance",
    "config": {},
    "initial": {
      "organizationMatch": true
    },
    "steps": [
      {
        "action": "verify-assurance",
        "expect": {
          "assurance": true
        },
        "sceneIncludes": [
          "Assurance current"
        ]
      },
      {
        "action": "other-organization",
        "expect": {
          "organizationMatch": false
        },
        "sceneIncludes": [
          "Organization mismatch"
        ]
      },
      {
        "action": "evaluate-policy",
        "expect": {
          "permitted": false,
          "reason": "organization"
        },
        "sceneIncludes": [
          "Denied organization"
        ]
      }
    ]
  },
  {
    "name": "missing classification is indeterminate and denied",
    "config": {},
    "initial": {
      "classificationKnown": true
    },
    "steps": [
      {
        "action": "verify-assurance",
        "expect": {
          "assurance": true
        },
        "sceneIncludes": [
          "Assurance current"
        ]
      },
      {
        "action": "lose-classification",
        "expect": {
          "classificationKnown": false
        },
        "sceneIncludes": [
          "Classification missing"
        ]
      },
      {
        "action": "evaluate-policy",
        "expect": {
          "permitted": false,
          "reason": "missing-classification"
        },
        "sceneIncludes": [
          "Denied missing-classification"
        ]
      },
      {
        "action": "restore-resource",
        "expect": {
          "classificationKnown": true
        },
        "sceneIncludes": [
          "Classification confidential"
        ]
      },
      {
        "action": "unassign-user",
        "expect": {
          "assigned": false
        },
        "sceneIncludes": [
          "User not assigned"
        ]
      },
      {
        "action": "evaluate-policy",
        "expect": {
          "permitted": false,
          "reason": "assignment"
        },
        "sceneIncludes": [
          "Denied assignment"
        ]
      }
    ]
  }
];
