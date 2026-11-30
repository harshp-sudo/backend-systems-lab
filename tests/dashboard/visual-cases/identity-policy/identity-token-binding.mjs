export const cases=[
  {
    "name": "identity result is for the relying party not resource API",
    "config": {},
    "initial": {
      "identityAccepted": false
    },
    "steps": [
      {
        "action": "validate-identity",
        "expect": {
          "identityAccepted": true
        },
        "sceneIncludes": [
          "Login identity accepted"
        ]
      },
      {
        "action": "send-id-token-to-api",
        "expect": {
          "apiAccepted": false,
          "identityAccepted": true,
          "apiAttempted": true
        },
        "sceneIncludes": [
          "ID Token rejected",
          "ID Token is not API access"
        ]
      }
    ]
  },
  {
    "name": "nonce belongs to the initiating login transaction",
    "config": {},
    "initial": {
      "nonce": true
    },
    "steps": [
      {
        "action": "wrong-nonce",
        "expect": {
          "nonce": false
        },
        "sceneIncludes": [
          "Nonce mismatch"
        ]
      },
      {
        "action": "validate-identity",
        "expect": {
          "identityAccepted": false,
          "gate": "nonce"
        },
        "sceneIncludes": [
          "Identity rejected nonce"
        ]
      }
    ]
  },
  {
    "name": "issuer and audience are checked independently after reset",
    "config": {},
    "initial": {
      "issuer": true,
      "audience": true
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
        "action": "validate-identity",
        "expect": {
          "gate": "issuer"
        },
        "sceneIncludes": [
          "Identity rejected issuer"
        ]
      },
      {
        "action": "restore-identity",
        "expect": {
          "issuer": true
        },
        "sceneIncludes": [
          "Issuer configured"
        ]
      },
      {
        "action": "wrong-audience",
        "expect": {
          "audience": false
        },
        "sceneIncludes": [
          "Audience another client"
        ]
      },
      {
        "action": "validate-identity",
        "expect": {
          "identityAccepted": false,
          "gate": "audience"
        },
        "sceneIncludes": [
          "Identity rejected audience"
        ]
      }
    ]
  },
  {
    "name": "changed identity binding clears previous acceptance",
    "config": {},
    "initial": {
      "identityAccepted": false
    },
    "steps": [
      {
        "action": "validate-identity",
        "expect": {
          "identityAccepted": true
        },
        "sceneIncludes": [
          "Login identity accepted"
        ]
      },
      {
        "action": "wrong-nonce",
        "expect": {
          "identityAccepted": false,
          "gate": "unchecked"
        },
        "sceneIncludes": [
          "Claims changed; validate again"
        ]
      },
      {
        "action": "validate-identity",
        "expect": {
          "identityAccepted": false,
          "gate": "nonce"
        },
        "sceneIncludes": [
          "Identity rejected nonce"
        ]
      }
    ]
  }
];
