export const cases=[
  {
    "name": "role bundles permit Quote read but restrict contract approval",
    "config": {},
    "initial": {
      "role": "sales",
      "allowed": 0
    },
    "steps": [
      {
        "action": "read-quote",
        "expect": {
          "status": 200,
          "allowed": 1
        },
        "sceneIncludes": [
          "Quote read allowed"
        ]
      },
      {
        "action": "approve-contract",
        "expect": {
          "status": 403,
          "denied": 1
        },
        "sceneIncludes": [
          "Contract approval denied"
        ]
      },
      {
        "action": "assign-manager",
        "expect": {
          "role": "manager"
        },
        "sceneIncludes": [
          "Current manager"
        ]
      },
      {
        "action": "approve-contract",
        "expect": {
          "status": 200,
          "allowed": 2
        },
        "sceneIncludes": [
          "Contract approval allowed"
        ]
      }
    ]
  },
  {
    "name": "Organization scope remains independent of manager role",
    "config": {},
    "initial": {
      "organizationMatch": true
    },
    "steps": [
      {
        "action": "assign-manager",
        "expect": {
          "role": "manager"
        },
        "sceneIncludes": [
          "Current manager"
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
        "action": "read-quote",
        "expect": {
          "status": 403
        },
        "sceneIncludes": [
          "Organization denied"
        ]
      }
    ]
  },
  {
    "name": "permission matrix changes invalidate prior approval authority",
    "config": {},
    "initial": {
      "contractPermission": true
    },
    "steps": [
      {
        "action": "assign-manager",
        "expect": {
          "role": "manager"
        },
        "sceneIncludes": [
          "Current manager"
        ]
      },
      {
        "action": "remove-contract-permission",
        "expect": {
          "contractPermission": false
        },
        "sceneIncludes": [
          "Approval removed"
        ]
      },
      {
        "action": "approve-contract",
        "expect": {
          "status": 403
        },
        "sceneIncludes": [
          "Contract approval denied"
        ]
      }
    ]
  }
];
