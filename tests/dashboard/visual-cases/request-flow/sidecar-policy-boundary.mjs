export const cases=[
{"name": "Strict policy rejects missing workload identity independently of organization authorization", "config": {}, "initial": {"proxyDenied": 0, "untrustedReached": 0, "denied": 0}, "steps": [{"action": "untrusted-workload", "expect": {"untrustedReached": 1, "proxyDenied": 0, "completed": 0}, "sceneIncludes": ["Untrusted reached application boundary"]}, {"action": "require-mtls", "expect": {"strict": true}, "sceneIncludes": ["Proxy mTLS required"]}, {"action": "untrusted-workload", "expect": {"proxyDenied": 1, "untrustedReached": 1, "denied": 0}, "sceneIncludes": ["Proxy rejected untrusted workload"]}, {"action": "wrong-organization", "expect": {"proxyDenied": 1, "denied": 1}, "sceneIncludes": ["Application denied organization"]}]},

  {
    "name": "Connection policy protects a normal request path",
    "config": {},
    "initial": {
      "strict": false,
      "completed": 0,
      "timeouts": 0,
      "denied": 0
    },
    "steps": [
      {
        "action": "require-mtls",
        "expect": {
          "strict": true
        },
        "sceneIncludes": [
          "Proxy mTLS required"
        ]
      },
      {
        "action": "send-request",
        "expect": {
          "completed": 1
        },
        "sceneIncludes": [
          "Quote read completed"
        ]
      }
    ]
  },
  {
    "name": "Slow downstream is bounded without invented success",
    "config": {},
    "initial": {
      "timeouts": 0,
      "completed": 0
    },
    "steps": [
      {
        "action": "slow-pricing",
        "expect": {
          "timeouts": 0
        },
        "sceneIncludes": [
          "Beyond deadline"
        ]
      },
      {
        "action": "send-request",
        "expect": {
          "timeouts": 1,
          "completed": 0
        },
        "sceneIncludes": [
          "Proxy deadline exceeded"
        ]
      }
    ]
  },
  {
    "name": "mTLS does not grant organization permission; reset clears policy",
    "config": {},
    "initial": {
      "strict": false,
      "denied": 0
    },
    "steps": [
      {
        "action": "require-mtls",
        "expect": {
          "strict": true
        },
        "sceneIncludes": [
          "Proxy mTLS required"
        ]
      },
      {
        "action": "wrong-organization",
        "expect": {
          "denied": 1,
          "completed": 0
        },
        "sceneIncludes": [
          "Application denied organization"
        ]
      }
    ]
  }
];
