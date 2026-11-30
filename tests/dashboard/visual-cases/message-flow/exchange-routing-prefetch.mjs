export const cases=[
  {
    "name": "matching route honors prefetch before ack",
    "config": {},
    "initial": {
      "ready": 0,
      "inFlight": 0
    },
    "steps": [
      {
        "action": "publish-job",
        "expect": {
          "ready": 1,
          "confirms": 1
        },
        "sceneIncludes": [
          "1 ready"
        ]
      },
      {
        "action": "publish-job",
        "expect": {
          "ready": 2
        },
        "sceneIncludes": [
          "2 ready"
        ]
      },
      {
        "action": "deliver-job",
        "expect": {
          "ready": 1,
          "inFlight": 1
        },
        "sceneIncludes": [
          "1 unacknowledged"
        ]
      },
      {
        "action": "increase-prefetch",
        "expect": {
          "prefetch": 2
        },
        "sceneIncludes": [
          "Prefetch 2"
        ]
      },
      {
        "action": "deliver-job",
        "expect": {
          "inFlight": 2,
          "ready": 0
        },
        "sceneIncludes": [
          "2 unacknowledged"
        ]
      }
    ]
  },
  {
    "name": "unroutable confirmed publish still has no worker job",
    "config": {},
    "initial": {
      "unroutable": 0
    },
    "steps": [
      {
        "action": "unmatched-key",
        "expect": {
          "routingKey": "document.archive"
        },
        "sceneIncludes": [
          "document.archive"
        ]
      },
      {
        "action": "publish-job",
        "expect": {
          "ready": 0,
          "confirms": 1,
          "unroutable": 1
        },
        "sceneIncludes": [
          "1 unroutable"
        ]
      },
      {
        "action": "bind-current-key",
        "expect": {
          "binding": "document.archive"
        },
        "sceneIncludes": [
          "Binding document.archive"
        ]
      },
      {
        "action": "publish-job",
        "expect": {
          "ready": 1
        },
        "sceneIncludes": [
          "1 ready"
        ]
      }
    ]
  },
  {
    "name": "nack returns unacknowledged work and reset restores budget",
    "config": {},
    "initial": {
      "prefetch": 1
    },
    "steps": [
      {
        "action": "publish-job",
        "expect": {
          "ready": 1
        },
        "sceneIncludes": [
          "1 ready"
        ]
      },
      {
        "action": "deliver-job",
        "expect": {
          "inFlight": 1
        },
        "sceneIncludes": [
          "1 unacknowledged"
        ]
      },
      {
        "action": "nack-requeue",
        "expect": {
          "ready": 1,
          "inFlight": 0
        },
        "sceneIncludes": [
          "1 ready"
        ]
      }
    ]
  }
];
