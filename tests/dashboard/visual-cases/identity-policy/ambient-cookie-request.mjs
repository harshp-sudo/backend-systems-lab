export const cases=[
  {
    "name": "ambient authentication alone admits forged action in unsafe baseline",
    "config": {},
    "initial": {
      "effects": 0,
      "tokenDefense": false
    },
    "steps": [
      {
        "action": "send-request",
        "expect": {
          "cookieSent": true,
          "accepted": true,
          "effects": 1
        },
        "sceneIncludes": [
          "Forged request accepted"
        ]
      },
      {
        "action": "enable-token-defense",
        "expect": {
          "tokenDefense": true
        },
        "sceneIncludes": [
          "Token binding required"
        ]
      },
      {
        "action": "send-request",
        "expect": {
          "accepted": false,
          "effects": 1
        },
        "sceneIncludes": [
          "CSRF token rejected"
        ]
      }
    ]
  },
  {
    "name": "SameSite Lax cross-site POST boundary differs from sibling origin",
    "config": {},
    "initial": {
      "sameSite": "None"
    },
    "steps": [
      {
        "action": "set-lax",
        "expect": {
          "sameSite": "Lax",
          "cookieSent": false
        },
        "sceneIncludes": [
          "Cross-site cookie withheld"
        ]
      },
      {
        "action": "sibling-origin",
        "expect": {
          "cookieSent": true
        },
        "sceneIncludes": [
          "Same-site sibling origin"
        ]
      },
      {
        "action": "send-request",
        "expect": {
          "accepted": true
        },
        "sceneIncludes": [
          "Forged request accepted"
        ]
      },
      {
        "action": "enable-origin-defense",
        "expect": {
          "originDefense": true
        },
        "sceneIncludes": [
          "Origin check required"
        ]
      },
      {
        "action": "send-request",
        "expect": {
          "accepted": false
        },
        "sceneIncludes": [
          "Origin rejected"
        ]
      }
    ]
  },
  {
    "name": "valid same-origin user request meets origin and token gates",
    "config": {},
    "initial": {
      "accepted": false
    },
    "steps": [
      {
        "action": "enable-token-defense",
        "expect": {
          "tokenDefense": true
        },
        "sceneIncludes": [
          "Token binding required"
        ]
      },
      {
        "action": "enable-origin-defense",
        "expect": {
          "originDefense": true
        },
        "sceneIncludes": [
          "Origin check required"
        ]
      },
      {
        "action": "legitimate-request",
        "expect": {
          "trustedOrigin": true,
          "validToken": true
        },
        "sceneIncludes": [
          "User-initiated request"
        ]
      },
      {
        "action": "send-request",
        "expect": {
          "accepted": true,
          "effects": 1
        },
        "sceneIncludes": [
          "Authorized request accepted"
        ]
      }
    ]
  }
];
