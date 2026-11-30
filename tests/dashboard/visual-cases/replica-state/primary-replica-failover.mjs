export const cases=[
{"name": "An unavailable or fenced route cannot claim a new acknowledgment", "config": {}, "initial": {"oldVersion": 1, "blocked": 0}, "steps": [{"action": "fail-primary", "expect": {"oldVersion": 1}, "sceneIncludes": ["Unreachable"]}, {"action": "write-unreplicated", "expect": {"oldVersion": 1, "blocked": 1}, "sceneIncludes": ["No acknowledgment"]}, {"action": "fence-old", "expect": {"fenced": true}, "sceneIncludes": ["Write authority revoked"]}, {"action": "write-unreplicated", "expect": {"oldVersion": 1, "blocked": 2}, "sceneIncludes": ["No acknowledgment"]}]},

{"name": "Unreachable to one observer is still writable by another until fenced", "config": {}, "initial": {"oldVersion": 1, "blocked": 0, "fenced": false}, "steps": [{"action": "fail-primary", "expect": {"oldVersion": 1, "fenced": false}, "sceneIncludes": ["Unreachable"]}, {"action": "old-write", "expect": {"oldVersion": 2, "blocked": 0}, "sceneIncludes": ["Unfenced original accepted write"]}, {"action": "promote", "expect": {"promoted": false, "blocked": 1}, "sceneIncludes": ["Unsafe promotion blocked"]}, {"action": "fence-old", "expect": {"fenced": true}, "sceneIncludes": ["Write authority revoked"]}, {"action": "old-write", "expect": {"oldVersion": 2, "blocked": 2}, "sceneIncludes": ["Stale writer rejected"]}, {"action": "promote", "expect": {"promoted": true, "lost": 1}, "sceneIncludes": ["Promoted primary"]}]},

  {
    "name": "Fenced promotion exposes asynchronous loss",
    "config": {},
    "initial": {
      "oldVersion": 1,
      "replicaVersion": 1,
      "lost": 0,
      "promoted": false
    },
    "steps": [
      {
        "action": "write-unreplicated",
        "expect": {
          "oldVersion": 2
        },
        "sceneIncludes": [
          "Version 2 not replicated"
        ]
      },
      {
        "action": "fail-primary",
        "expect": {
          "promoted": false
        },
        "sceneIncludes": [
          "Unreachable"
        ]
      },
      {
        "action": "fence-old",
        "expect": {
          "fenced": true
        },
        "sceneIncludes": [
          "Write authority revoked"
        ]
      },
      {
        "action": "promote",
        "expect": {
          "promoted": true,
          "lost": 1
        },
        "sceneIncludes": [
          "Promoted primary",
          "Version 1"
        ]
      }
    ]
  },
  {
    "name": "Unfenced promotion is refused",
    "config": {},
    "initial": {
      "blocked": 0,
      "fenced": false
    },
    "steps": [
      {
        "action": "fail-primary",
        "expect": {
          "promoted": false
        },
        "sceneIncludes": [
          "Unreachable"
        ]
      },
      {
        "action": "promote",
        "expect": {
          "blocked": 1,
          "promoted": false
        },
        "sceneIncludes": [
          "Unsafe promotion blocked"
        ]
      }
    ]
  },
  {
    "name": "Returning old connection remains fenced; reset restores initial authority",
    "config": {},
    "initial": {
      "fenced": false,
      "promoted": false
    },
    "steps": [
      {
        "action": "fail-primary",
        "expect": {
          "promoted": false
        },
        "sceneIncludes": [
          "Unreachable"
        ]
      },
      {
        "action": "fence-old",
        "expect": {
          "fenced": true
        },
        "sceneIncludes": [
          "Write authority revoked"
        ]
      },
      {
        "action": "promote",
        "expect": {
          "promoted": true,
          "lost": 0
        },
        "sceneIncludes": [
          "Promoted primary"
        ]
      },
      {
        "action": "old-write",
        "expect": {
          "blocked": 1
        },
        "sceneIncludes": [
          "Stale writer rejected"
        ]
      }
    ]
  }
];
