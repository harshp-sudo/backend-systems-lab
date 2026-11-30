export const cases=[
  {
    "name": "Valid child respects parent identity",
    "config": {},
    "initial": {
      "offers": 0,
      "rejected": 0
    },
    "steps": [
      {
        "action": "valid-offer",
        "expect": {
          "offers": 1
        },
        "sceneIncludes": [
          "Offer O1 attached to A1"
        ]
      }
    ]
  },
  {
    "name": "Missing parent and duplicate unique reference are rejected separately",
    "config": {},
    "initial": {
      "offers": 0,
      "rejected": 0
    },
    "steps": [
      {
        "action": "missing-parent",
        "expect": {
          "offers": 0,
          "rejected": 1
        },
        "sceneIncludes": [
          "Foreign key rejected"
        ]
      },
      {
        "action": "valid-offer",
        "expect": {
          "offers": 1
        },
        "sceneIncludes": [
          "Offer O1 attached to A1"
        ]
      },
      {
        "action": "duplicate-reference",
        "expect": {
          "offers": 1,
          "rejected": 2
        },
        "sceneIncludes": [
          "Unique reference rejected"
        ]
      }
    ]
  },
  {
    "name": "Repeat valid insert still respects uniqueness; reset removes child",
    "config": {},
    "initial": {
      "offers": 0
    },
    "steps": [
      {
        "action": "valid-offer",
        "expect": {
          "offers": 1
        },
        "sceneIncludes": [
          "O1 / A1"
        ]
      },
      {
        "action": "valid-offer",
        "expect": {
          "offers": 1,
          "rejected": 1
        },
        "sceneIncludes": [
          "Unique reference rejected"
        ]
      }
    ]
  }
];
