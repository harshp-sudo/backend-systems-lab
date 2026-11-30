export const cases=[
  {
    "name": "Mismatch is rejected then corrected deliberately",
    "config": {},
    "initial": {
      "line": 28000,
      "total": 30000,
      "version": 1,
      "rejected": 0
    },
    "steps": [
      {
        "action": "change-line",
        "expect": {
          "line": 29000,
          "total": 30000
        },
        "sceneIncludes": [
          "Draft total mismatch"
        ]
      },
      {
        "action": "accept-offer",
        "expect": {
          "version": 1,
          "rejected": 1
        },
        "sceneIncludes": [
          "Aggregate rejected mismatch"
        ]
      },
      {
        "action": "reconcile-total",
        "expect": {
          "total": 31000
        },
        "sceneIncludes": [
          "31000"
        ]
      },
      {
        "action": "accept-offer",
        "expect": {
          "version": 2
        },
        "sceneIncludes": [
          "Offer accepted"
        ]
      }
    ]
  },
  {
    "name": "No acceptance fact can become document readiness",
    "config": {},
    "initial": {
      "version": 1
    },
    "steps": [
      {
        "action": "translate-context",
        "expect": {
          "version": 1
        },
        "sceneIncludes": [
          "No acceptance fact"
        ]
      },
      {
        "action": "change-line",
        "expect": {
          "line": 29000
        },
        "sceneIncludes": [
          "Draft total mismatch"
        ]
      },
      {
        "action": "accept-offer",
        "expect": {
          "rejected": 1,
          "version": 1
        },
        "sceneIncludes": [
          "Aggregate rejected mismatch"
        ]
      }
    ]
  },
  {
    "name": "Accepted snapshot survives later draft edits until the next acceptance",
    "config": {},
    "initial": {
      "version": 1,
      "acceptedVersion": 0,
      "acceptedTotal": null
    },
    "steps": [
      {
        "action": "accept-offer",
        "expect": {
          "version": 2,
          "acceptedVersion": 2,
          "acceptedTotal": 30000
        },
        "sceneIncludes": [
          "v2 total 30000"
        ]
      },
      {
        "action": "change-line",
        "expect": {
          "line": 29000,
          "acceptedTotal": 30000
        },
        "sceneIncludes": [
          "v2 total 30000"
        ]
      },
      {
        "action": "reconcile-total",
        "expect": {
          "total": 31000,
          "acceptedVersion": 2,
          "acceptedTotal": 30000
        },
        "sceneIncludes": [
          "v2 total 30000"
        ]
      },
      {
        "action": "translate-context",
        "expect": {
          "acceptedVersion": 2,
          "acceptedTotal": 30000
        },
        "sceneIncludes": [
          "Document-ready fact mapped"
        ]
      },
      {
        "action": "accept-offer",
        "expect": {
          "version": 3,
          "acceptedVersion": 3,
          "acceptedTotal": 31000
        },
        "sceneIncludes": [
          "v3 total 31000"
        ]
      }
    ]
  }
];
