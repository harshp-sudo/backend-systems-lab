export const cases=[
  {
    "name": "opaque cookie finds a live server record",
    "config": {},
    "initial": {
      "cookie": false,
      "status": 0
    },
    "steps": [
      {
        "action": "issue-session",
        "expect": {
          "cookie": true
        },
        "sceneIncludes": [
          "Opaque cookie present"
        ]
      },
      {
        "action": "use-session",
        "expect": {
          "status": 200
        },
        "sceneIncludes": [
          "200 authenticated"
        ]
      }
    ]
  },
  {
    "name": "revocation invalidates a copied cookie",
    "config": {},
    "initial": {
      "recordActive": true
    },
    "steps": [
      {
        "action": "issue-session",
        "expect": {
          "cookie": true
        },
        "sceneIncludes": [
          "Opaque cookie present"
        ]
      },
      {
        "action": "revoke-session",
        "expect": {
          "recordActive": false
        },
        "sceneIncludes": [
          "Record revoked"
        ]
      },
      {
        "action": "use-session",
        "expect": {
          "status": 401
        },
        "sceneIncludes": [
          "401 revoked session"
        ]
      }
    ]
  },
  {
    "name": "expiry and unknown credential remain distinct after reset",
    "config": {},
    "initial": {
      "expired": false
    },
    "steps": [
      {
        "action": "issue-session",
        "expect": {
          "cookie": true
        },
        "sceneIncludes": [
          "Opaque cookie present"
        ]
      },
      {
        "action": "expire-session",
        "expect": {
          "expired": true
        },
        "sceneIncludes": [
          "Expired"
        ]
      },
      {
        "action": "use-session",
        "expect": {
          "status": 401
        },
        "sceneIncludes": [
          "401 expired session"
        ]
      },
      {
        "action": "unknown-cookie",
        "expect": {
          "known": false
        },
        "sceneIncludes": [
          "Unknown cookie"
        ]
      },
      {
        "action": "use-session",
        "expect": {
          "status": 401
        },
        "sceneIncludes": [
          "401 unknown session"
        ]
      }
    ]
  }
];
