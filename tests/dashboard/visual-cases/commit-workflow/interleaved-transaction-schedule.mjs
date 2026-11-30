export const cases=[
{"name": "Reverse-order CAS marks editor A as the stale editor", "config": {}, "initial": {"value": 100, "version": 1, "conflictEditor": "none"}, "steps": [{"action": "check-version", "expect": {"checked": true}, "sceneIncludes": ["Expected-version condition enabled"]}, {"action": "read-both", "expect": {"version": 1}, "sceneIncludes": ["Both editors read version 1"]}, {"action": "save-b", "expect": {"value": 120, "version": 2, "conflictEditor": "none"}, "sceneIncludes": ["B saved 120", "Saved"]}, {"action": "save-a", "expect": {"value": 120, "version": 2, "conflicts": 1, "conflictEditor": "A"}, "sceneIncludes": ["Stale edit rejected (editor A)", "Conflict", "Saved"]}]},

  {
    "name": "Unchecked stale replacement loses A edit",
    "config": {},
    "initial": {
      "value": 100,
      "version": 1,
      "conflicts": 0,
      "lost": 0,
      "checked": false
    },
    "steps": [
      {
        "action": "read-both",
        "expect": {
          "version": 1
        },
        "sceneIncludes": [
          "Both editors read version 1"
        ]
      },
      {
        "action": "save-a",
        "expect": {
          "value": 110,
          "version": 2
        },
        "sceneIncludes": [
          "A saved 110"
        ]
      },
      {
        "action": "save-b",
        "expect": {
          "value": 120,
          "version": 3,
          "lost": 1
        },
        "sceneIncludes": [
          "B saved 120"
        ]
      }
    ]
  },
  {
    "name": "Atomic expected-version condition rejects stale B",
    "config": {},
    "initial": {
      "value": 100
    },
    "steps": [
      {
        "action": "check-version",
        "expect": {
          "checked": true
        },
        "sceneIncludes": [
          "Expected-version condition enabled"
        ]
      },
      {
        "action": "read-both",
        "expect": {
          "version": 1
        },
        "sceneIncludes": [
          "Both editors read version 1"
        ]
      },
      {
        "action": "save-a",
        "expect": {
          "value": 110,
          "version": 2
        },
        "sceneIncludes": [
          "A saved 110"
        ]
      },
      {
        "action": "save-b",
        "expect": {
          "value": 110,
          "version": 2,
          "conflicts": 1,
          "lost": 0
        },
        "sceneIncludes": [
          "Stale edit rejected"
        ]
      }
    ]
  },
  {
    "name": "A write before reading is refused; reset clears the schedule",
    "config": {},
    "initial": {
      "value": 100,
      "version": 1
    },
    "steps": [
      {
        "action": "save-a",
        "expect": {
          "value": 100,
          "version": 1
        },
        "sceneIncludes": [
          "Read the edit base first"
        ]
      },
      {
        "action": "read-both",
        "expect": {
          "version": 1
        },
        "sceneIncludes": [
          "Both editors read version 1"
        ]
      },
      {
        "action": "save-b",
        "expect": {
          "value": 120,
          "version": 2
        },
        "sceneIncludes": [
          "B saved 120"
        ]
      }
    ]
  }
];
