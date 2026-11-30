export const cases=[
  {
    "name": "one publication creates one responsibility per subscriber",
    "config": {},
    "initial": {
      "published": 0,
      "documentLag": 0,
      "notificationLag": 0
    },
    "steps": [
      {
        "action": "publish-event",
        "expect": {
          "published": 1,
          "documentLag": 1,
          "notificationLag": 1
        },
        "sceneIncludes": [
          "Documents lag 1",
          "Notifications lag 1"
        ]
      },
      {
        "action": "process-documents",
        "expect": {
          "documentLag": 0,
          "notificationLag": 1
        },
        "sceneIncludes": [
          "Documents lag 0"
        ]
      }
    ]
  },
  {
    "name": "paused notifications do not stop document progress",
    "config": {},
    "initial": {
      "notificationDone": 0
    },
    "steps": [
      {
        "action": "pause-notifications",
        "expect": {
          "paused": true
        },
        "sceneIncludes": [
          "Notifications paused"
        ]
      },
      {
        "action": "publish-event",
        "expect": {
          "documentLag": 1,
          "notificationLag": 1
        },
        "sceneIncludes": [
          "Documents lag 1"
        ]
      },
      {
        "action": "process-documents",
        "expect": {
          "documentDone": 1,
          "notificationDone": 0
        },
        "sceneIncludes": [
          "Documents lag 0"
        ]
      },
      {
        "action": "resume-notifications",
        "expect": {
          "paused": false
        },
        "sceneIncludes": [
          "Notifications running"
        ]
      },
      {
        "action": "process-notifications",
        "expect": {
          "notificationDone": 1
        },
        "sceneIncludes": [
          "Notifications lag 0"
        ]
      }
    ]
  },
  {
    "name": "reset restores independent empty subscriptions",
    "config": {},
    "initial": {
      "published": 0,
      "documentDone": 0,
      "notificationDone": 0
    },
    "steps": [
      {
        "action": "publish-event",
        "expect": {
          "documentLag": 1,
          "notificationLag": 1
        },
        "sceneIncludes": [
          "Documents lag 1",
          "Notifications lag 1"
        ]
      }
    ]
  }
];
