export const cases=[
  {
    "name": "append facts then replay to deterministic state",
    "config": {},
    "initial": {
      "events": 0,
      "projection": 0
    },
    "steps": [
      {
        "action": "append-offer",
        "expect": {
          "events": 1
        },
        "sceneIncludes": [
          "OfferSaved"
        ]
      },
      {
        "action": "append-discount",
        "expect": {
          "events": 2
        },
        "sceneIncludes": [
          "DiscountApplied"
        ]
      },
      {
        "action": "replay-tail",
        "expect": {
          "projection": 2900000,
          "checkpoint": 2
        },
        "sceneIncludes": [
          "2900000 cents"
        ]
      }
    ]
  },
  {
    "name": "correction is a new fact and stale append is rejected",
    "config": {},
    "initial": {
      "conflicts": 0
    },
    "steps": [
      {
        "action": "append-offer",
        "expect": {
          "events": 1
        },
        "sceneIncludes": [
          "OfferSaved"
        ]
      },
      {
        "action": "stale-append",
        "expect": {
          "events": 1,
          "conflicts": 1
        },
        "sceneIncludes": [
          "1 append conflicts"
        ]
      },
      {
        "action": "append-discount",
        "expect": {
          "events": 2
        },
        "sceneIncludes": [
          "DiscountApplied"
        ]
      },
      {
        "action": "append-correction",
        "expect": {
          "events": 3
        },
        "sceneIncludes": [
          "DiscountCorrected"
        ]
      },
      {
        "action": "replay-tail",
        "expect": {
          "projection": 3000000,
          "checkpoint": 3
        },
        "sceneIncludes": [
          "3000000 cents"
        ]
      }
    ]
  },
  {
    "name": "snapshot plus tail equals complete replay after reset",
    "config": {},
    "initial": {
      "projection": 0,
      "checkpoint": 0
    },
    "steps": [
      {
        "action": "append-offer",
        "expect": {
          "events": 1
        },
        "sceneIncludes": [
          "OfferSaved"
        ]
      },
      {
        "action": "replay-tail",
        "expect": {
          "projection": 3000000
        },
        "sceneIncludes": [
          "3000000 cents"
        ]
      },
      {
        "action": "take-snapshot",
        "expect": {
          "snapshotVersion": 1
        },
        "sceneIncludes": [
          "Snapshot 1"
        ]
      },
      {
        "action": "append-discount",
        "expect": {
          "events": 2
        },
        "sceneIncludes": [
          "DiscountApplied"
        ]
      },
      {
        "action": "clear-projection",
        "expect": {
          "projection": 0,
          "checkpoint": 0
        },
        "sceneIncludes": [
          "0 cents"
        ]
      },
      {
        "action": "restore-snapshot",
        "expect": {
          "checkpoint": 1,
          "projection": 3000000
        },
        "sceneIncludes": [
          "3000000 cents"
        ]
      },
      {
        "action": "replay-tail",
        "expect": {
          "checkpoint": 2,
          "projection": 2900000
        },
        "sceneIncludes": [
          "2900000 cents"
        ]
      }
    ]
  },
  {
    "name": "domain ordering rejects invalid history and create-at-zero is valid",
    "config": {},
    "initial": {
      "events": 0,
      "rejected": 0
    },
    "steps": [
      {
        "action": "append-discount",
        "expect": {
          "events": 0,
          "rejected": 1
        },
        "sceneIncludes": [
          "Rejected before Offer creation"
        ]
      },
      {
        "action": "stale-append",
        "expect": {
          "events": 1
        },
        "sceneIncludes": [
          "OfferSaved"
        ]
      },
      {
        "action": "append-offer",
        "expect": {
          "events": 1,
          "rejected": 2
        },
        "sceneIncludes": [
          "Offer already created"
        ]
      },
      {
        "action": "append-correction",
        "expect": {
          "events": 1,
          "rejected": 3
        },
        "sceneIncludes": [
          "No outstanding discount to correct"
        ]
      }
    ]
  }
];
