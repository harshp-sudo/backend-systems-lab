export const cases=[
  {
    "name": "Normal propagation shares one update",
    "config": {},
    "initial": {
      "converged": 1,
      "aFee": 1,
      "bFee": 1
    },
    "steps": [
      {
        "action": "edit-a",
        "expect": {
          "aFee": 2,
          "bFee": 2,
          "converged": 1
        },
        "sceneIncludes": [
          "fee 2, term 36"
        ]
      }
    ]
  },
  {
    "name": "Whole-object resolution can converge while losing an edit",
    "config": {},
    "initial": {
      "lostEdits": 0
    },
    "steps": [
      {
        "action": "pause",
        "expect": {
          "paused": 1
        },
        "sceneIncludes": [
          "propagation paused"
        ]
      },
      {
        "action": "edit-a",
        "expect": {
          "converged": 0
        },
        "sceneIncludes": [
          "fee 2, term 36"
        ]
      },
      {
        "action": "edit-b",
        "expect": {
          "aTerm": 36,
          "bTerm": 48
        },
        "sceneIncludes": [
          "fee 1, term 48"
        ]
      },
      {
        "action": "whole-object",
        "expect": {
          "converged": 1,
          "lostEdits": 1,
          "aFee": 1
        },
        "sceneIncludes": [
          "known edit lost"
        ]
      }
    ]
  },
  {
    "name": "Known independent fields merge; reset restores baseline",
    "config": {},
    "initial": {
      "aFee": 1,
      "bTerm": 36
    },
    "steps": [
      {
        "action": "pause",
        "expect": {
          "paused": 1
        },
        "sceneIncludes": [
          "propagation paused"
        ]
      },
      {
        "action": "edit-a",
        "expect": {
          "aFee": 2
        },
        "sceneIncludes": [
          "fee 2, term 36"
        ]
      },
      {
        "action": "edit-b",
        "expect": {
          "bTerm": 48
        },
        "sceneIncludes": [
          "fee 1, term 48"
        ]
      },
      {
        "action": "merge-fields",
        "expect": {
          "converged": 1,
          "aFee": 2,
          "bTerm": 48,
          "lostEdits": 0,
          "paused": 0
        },
        "sceneIncludes": [
          "explicit independent-field merge",
          "fee 2, term 48"
        ]
      }
    ]
  },
  {
    "name": "No fee edit means B whole-object winner loses no edit",
    "config": {},
    "initial": {
      "lostEdits": 0
    },
    "steps": [
      {
        "action": "whole-object",
        "expect": {
          "lostEdits": 0,
          "aFee": 1
        },
        "sceneIncludes": [
          "fee 1, term 36"
        ]
      }
    ]
  },
  {
    "name": "Resuming A-authoritative copy can lose a real B term edit",
    "config": {},
    "initial": {
      "lostEdits": 0
    },
    "steps": [
      {
        "action": "pause",
        "expect": {
          "paused": 1
        },
        "sceneIncludes": [
          "propagation paused"
        ]
      },
      {
        "action": "edit-b",
        "expect": {
          "bTerm": 48,
          "aTerm": 36
        },
        "sceneIncludes": [
          "fee 1, term 48"
        ]
      },
      {
        "action": "resume",
        "expect": {
          "lostEdits": 1,
          "converged": 1,
          "bTerm": 36
        },
        "sceneIncludes": [
          "A authoritative copy",
          "known edit lost"
        ]
      }
    ]
  }
];
