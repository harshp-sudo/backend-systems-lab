export const cases=[
  {
    "name": "an event completes the held request",
    "config": {},
    "initial": {
      "requests": 0,
      "responses": 0,
      "queued": 0
    },
    "steps": [
      {
        "action": "open-poll",
        "expect": {
          "requests": 1,
          "held": true
        },
        "sceneIncludes": [
          "Request held"
        ]
      },
      {
        "action": "publish-event",
        "expect": {
          "responses": 1,
          "held": false,
          "queued": 0
        },
        "sceneIncludes": [
          "1 responses"
        ]
      }
    ]
  },
  {
    "name": "event in the reissue gap waits for the next request",
    "config": {},
    "initial": {
      "time": 0
    },
    "steps": [
      {
        "action": "open-poll",
        "expect": {
          "held": true
        },
        "sceneIncludes": [
          "Request held"
        ]
      },
      {
        "action": "advance-time",
        "expect": {
          "time": 1
        },
        "sceneIncludes": [
          "Tick 1"
        ]
      },
      {
        "action": "advance-time",
        "expect": {
          "time": 2,
          "responses": 1,
          "held": false
        },
        "sceneIncludes": [
          "No held request"
        ]
      },
      {
        "action": "publish-event",
        "expect": {
          "queued": 1
        },
        "sceneIncludes": [
          "1 queued"
        ]
      },
      {
        "action": "open-poll",
        "expect": {
          "requests": 2,
          "responses": 2,
          "queued": 0
        },
        "sceneIncludes": [
          "2 responses"
        ]
      }
    ]
  },
  {
    "name": "one subscription rejects overlapping holds",
    "config": {},
    "initial": {
      "overlapBlocked": 0
    },
    "steps": [
      {
        "action": "open-poll",
        "expect": {
          "requests": 1,
          "held": true
        },
        "sceneIncludes": [
          "Request held"
        ]
      },
      {
        "action": "open-poll",
        "expect": {
          "requests": 1,
          "overlapBlocked": 1
        },
        "sceneIncludes": [
          "1 overlap rejected"
        ]
      }
    ]
  }
];
