export const cases=[
  {
    "name": "receive process delete is explicit",
    "config": {},
    "initial": {
      "receives": 0,
      "deleted": false
    },
    "steps": [
      {
        "action": "receive-job",
        "expect": {
          "receives": 1,
          "visible": false
        },
        "sceneIncludes": [
          "Invisible"
        ]
      },
      {
        "action": "apply-effect",
        "expect": {
          "effects": 1
        },
        "sceneIncludes": [
          "1 transfers"
        ]
      },
      {
        "action": "delete-job",
        "expect": {
          "deleted": true
        },
        "sceneIncludes": [
          "Deleted"
        ]
      }
    ]
  },
  {
    "name": "expired visibility can repeat an unprotected effect",
    "config": {},
    "initial": {
      "effects": 0
    },
    "steps": [
      {
        "action": "receive-job",
        "expect": {
          "receives": 1
        },
        "sceneIncludes": [
          "Invisible"
        ]
      },
      {
        "action": "apply-effect",
        "expect": {
          "effects": 1
        },
        "sceneIncludes": [
          "1 transfers"
        ]
      },
      {
        "action": "expire-visibility",
        "expect": {
          "visible": true
        },
        "sceneIncludes": [
          "Visible"
        ]
      },
      {
        "action": "receive-job",
        "expect": {
          "receives": 2
        },
        "sceneIncludes": [
          "Receipt 2"
        ]
      },
      {
        "action": "apply-effect",
        "expect": {
          "effects": 2
        },
        "sceneIncludes": [
          "2 transfers"
        ]
      }
    ]
  },
  {
    "name": "bounded failed receives reach quarantine after reset",
    "config": {},
    "initial": {
      "receives": 0,
      "dlq": false
    },
    "steps": [
      {
        "action": "receive-job",
        "expect": {
          "receives": 1
        },
        "sceneIncludes": [
          "Receipt 1"
        ]
      },
      {
        "action": "expire-visibility",
        "expect": {
          "visible": true
        },
        "sceneIncludes": [
          "Visible"
        ]
      },
      {
        "action": "receive-job",
        "expect": {
          "receives": 2
        },
        "sceneIncludes": [
          "Receipt 2"
        ]
      },
      {
        "action": "expire-visibility",
        "expect": {
          "visible": true
        },
        "sceneIncludes": [
          "Visible"
        ]
      },
      {
        "action": "receive-job",
        "expect": {
          "dlq": true,
          "receives": 2
        },
        "sceneIncludes": [
          "DLQ"
        ]
      }
    ]
  }
];
