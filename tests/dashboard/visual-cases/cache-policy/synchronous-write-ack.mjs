export const cases=[
  {
    "name": "Caller waits for both defined synchronous boundaries",
    "config": {},
    "initial": {
      "origin": 100,
      "cache": 100,
      "acks": 0,
      "errors": 0
    },
    "steps": [
      {
        "action": "start-write",
        "expect": {
          "phase": "waiting",
          "acks": 0
        },
        "sceneIncludes": [
          "Waiting for origin"
        ]
      },
      {
        "action": "commit-origin",
        "expect": {
          "origin": 120,
          "cache": 100,
          "acks": 0
        },
        "sceneIncludes": [
          "Origin committed; cache pending"
        ]
      },
      {
        "action": "publish-cache",
        "expect": {
          "cache": 120,
          "acks": 1,
          "phase": "complete"
        },
        "sceneIncludes": [
          "Complete acknowledgment"
        ]
      }
    ]
  },
  {
    "name": "Origin failure cannot become a successful cached save",
    "config": {},
    "initial": {
      "origin": 100,
      "acks": 0
    },
    "steps": [
      {
        "action": "start-write",
        "expect": {
          "phase": "waiting"
        },
        "sceneIncludes": [
          "Write pending"
        ]
      },
      {
        "action": "reject-origin",
        "expect": {
          "origin": 100,
          "cache": 100,
          "acks": 0,
          "errors": 1
        },
        "sceneIncludes": [
          "Origin rejected; no success"
        ]
      }
    ]
  },
  {
    "name": "Publication failure preserves committed origin and repair responsibility; reset clears it",
    "config": {},
    "initial": {
      "origin": 100,
      "cache": 100,
      "acks": 0
    },
    "steps": [
      {
        "action": "start-write",
        "expect": {
          "phase": "waiting"
        },
        "sceneIncludes": [
          "Waiting for origin"
        ]
      },
      {
        "action": "commit-origin",
        "expect": {
          "origin": 120
        },
        "sceneIncludes": [
          "Origin committed; cache pending"
        ]
      },
      {
        "action": "fail-publication",
        "expect": {
          "origin": 120,
          "cache": 100,
          "errors": 1,
          "acks": 0
        },
        "sceneIncludes": [
          "Committed; cache repair pending"
        ]
      },
      {
        "action": "publish-cache",
        "expect": {
          "cache": 120,
          "acks": 1
        },
        "sceneIncludes": [
          "Cache synchronized"
        ]
      }
    ]
  }
];
