export const cases=[
  {
    "name": "bound code yields narrow delegated access",
    "config": {},
    "initial": {
      "codeIssued": false,
      "redeemed": false
    },
    "steps": [
      {
        "action": "grant-read-consent",
        "expect": {
          "codeIssued": true
        },
        "sceneIncludes": [
          "Read consent granted"
        ]
      },
      {
        "action": "redeem-code",
        "expect": {
          "redeemed": true
        },
        "sceneIncludes": [
          "Access token issued"
        ]
      },
      {
        "action": "call-resource",
        "expect": {
          "status": 200
        },
        "sceneIncludes": [
          "Read allowed"
        ]
      }
    ]
  },
  {
    "name": "mismatched verifier prevents exchange",
    "config": {},
    "initial": {
      "verifierMatch": true
    },
    "steps": [
      {
        "action": "grant-read-consent",
        "expect": {
          "codeIssued": true
        },
        "sceneIncludes": [
          "Read consent granted"
        ]
      },
      {
        "action": "wrong-verifier",
        "expect": {
          "verifierMatch": false
        },
        "sceneIncludes": [
          "Verifier mismatch"
        ]
      },
      {
        "action": "redeem-code",
        "expect": {
          "redeemed": false,
          "status": 400
        },
        "sceneIncludes": [
          "Code binding rejected"
        ]
      }
    ]
  },
  {
    "name": "redirect mismatch and scope cannot escalate after reset",
    "config": {},
    "initial": {
      "requested": "read"
    },
    "steps": [
      {
        "action": "grant-read-consent",
        "expect": {
          "codeIssued": true
        },
        "sceneIncludes": [
          "Read consent granted"
        ]
      },
      {
        "action": "wrong-redirect",
        "expect": {
          "redirectMatch": false
        },
        "sceneIncludes": [
          "Redirect mismatch"
        ]
      },
      {
        "action": "redeem-code",
        "expect": {
          "redeemed": false
        },
        "sceneIncludes": [
          "Code binding rejected"
        ]
      },
      {
        "action": "restore-bindings",
        "expect": {
          "redirectMatch": true
        },
        "sceneIncludes": [
          "Redirect registered"
        ]
      },
      {
        "action": "redeem-code",
        "expect": {
          "redeemed": true
        },
        "sceneIncludes": [
          "Access token issued"
        ]
      },
      {
        "action": "request-write",
        "expect": {
          "requested": "write"
        },
        "sceneIncludes": [
          "Write requested"
        ]
      },
      {
        "action": "call-resource",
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
