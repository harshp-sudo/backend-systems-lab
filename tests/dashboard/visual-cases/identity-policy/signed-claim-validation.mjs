export const cases=[
  {
    "name": "valid access profile still needs resource authorization",
    "config": {},
    "initial": {
      "accepted": false
    },
    "steps": [
      {
        "action": "validate-token",
        "expect": {
          "accepted": true,
          "status": 200
        },
        "sceneIncludes": [
          "Accepted profile"
        ]
      },
      {
        "action": "other-organization",
        "expect": {
          "organizationMatch": false
        },
        "sceneIncludes": [
          "Organization B"
        ]
      },
      {
        "action": "request-transaction",
        "expect": {
          "accepted": true,
          "status": 403
        },
        "sceneIncludes": [
          "Resource denied"
        ]
      }
    ]
  },
  {
    "name": "signature failure rejects before claims grant access",
    "config": {},
    "initial": {
      "signature": true
    },
    "steps": [
      {
        "action": "bad-signature",
        "expect": {
          "signature": false
        },
        "sceneIncludes": [
          "Signature invalid"
        ]
      },
      {
        "action": "validate-token",
        "expect": {
          "accepted": false,
          "status": 401,
          "gate": "signature"
        },
        "sceneIncludes": [
          "Rejected signature"
        ]
      }
    ]
  },
  {
    "name": "issuer audience and expiry are independent rejection gates",
    "config": {},
    "initial": {
      "accepted": false
    },
    "steps": [
      {
        "action": "wrong-issuer",
        "expect": {
          "issuer": false
        },
        "sceneIncludes": [
          "Issuer untrusted"
        ]
      },
      {
        "action": "validate-token",
        "expect": {
          "gate": "issuer"
        },
        "sceneIncludes": [
          "Rejected issuer"
        ]
      },
      {
        "action": "restore-token",
        "expect": {
          "issuer": true
        },
        "sceneIncludes": [
          "Issuer trusted"
        ]
      },
      {
        "action": "wrong-audience",
        "expect": {
          "audience": false
        },
        "sceneIncludes": [
          "Audience wrong"
        ]
      },
      {
        "action": "validate-token",
        "expect": {
          "gate": "audience"
        },
        "sceneIncludes": [
          "Rejected audience"
        ]
      },
      {
        "action": "restore-token",
        "expect": {
          "audience": true
        },
        "sceneIncludes": [
          "Audience Transaction API"
        ]
      },
      {
        "action": "expire-token",
        "expect": {
          "expired": true
        },
        "sceneIncludes": [
          "Expired"
        ]
      },
      {
        "action": "validate-token",
        "expect": {
          "gate": "expiry"
        },
        "sceneIncludes": [
          "Rejected expiry"
        ]
      }
    ]
  },
  {
    "name": "changed claims invalidate the previous visible decision",
    "config": {},
    "initial": {
      "accepted": false
    },
    "steps": [
      {
        "action": "validate-token",
        "expect": {
          "accepted": true,
          "status": 200
        },
        "sceneIncludes": [
          "Accepted profile"
        ]
      },
      {
        "action": "wrong-audience",
        "expect": {
          "accepted": false,
          "status": 0,
          "gate": "unchecked"
        },
        "sceneIncludes": [
          "Claims changed; validate again"
        ]
      },
      {
        "action": "validate-token",
        "expect": {
          "accepted": false,
          "status": 401,
          "gate": "audience"
        },
        "sceneIncludes": [
          "Rejected audience"
        ]
      }
    ]
  }
];
