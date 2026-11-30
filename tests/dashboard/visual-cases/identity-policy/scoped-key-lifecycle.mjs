export const cases=[
  {
    "name": "planned overlap permits old and new credentials briefly",
    "config": {},
    "initial": {
      "oldActive": true,
      "newActive": false
    },
    "steps": [
      {
        "action": "issue-replacement",
        "expect": {
          "newActive": true
        },
        "sceneIncludes": [
          "New active"
        ]
      },
      {
        "action": "use-key",
        "expect": {
          "status": 200
        },
        "sceneIncludes": [
          "Old key permitted"
        ]
      },
      {
        "action": "select-new",
        "expect": {
          "selected": "new"
        },
        "sceneIncludes": [
          "Selected new"
        ]
      },
      {
        "action": "use-key",
        "expect": {
          "status": 200
        },
        "sceneIncludes": [
          "New key permitted"
        ]
      }
    ]
  },
  {
    "name": "retire old key and verify rejection",
    "config": {},
    "initial": {
      "oldActive": true
    },
    "steps": [
      {
        "action": "issue-replacement",
        "expect": {
          "newActive": true
        },
        "sceneIncludes": [
          "New active"
        ]
      },
      {
        "action": "revoke-old",
        "expect": {
          "oldActive": false
        },
        "sceneIncludes": [
          "Old revoked"
        ]
      },
      {
        "action": "use-key",
        "expect": {
          "status": 401
        },
        "sceneIncludes": [
          "Old key rejected"
        ]
      }
    ]
  },
  {
    "name": "scope remains narrower than valid credential after reset",
    "config": {},
    "initial": {
      "status": 0
    },
    "steps": [
      {
        "action": "request-archive",
        "expect": {
          "operation": "archive"
        },
        "sceneIncludes": [
          "Archive requested"
        ]
      },
      {
        "action": "use-key",
        "expect": {
          "status": 403
        },
        "sceneIncludes": [
          "Scope denied"
        ]
      }
    ]
  }
];
