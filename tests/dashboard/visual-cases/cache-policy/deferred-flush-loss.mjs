export const cases=[
  {
    "name": "Early acknowledgment precedes authoritative commit",
    "config": {},
    "initial": {
      "origin": 100,
      "buffer": null,
      "acks": 0,
      "lost": 0
    },
    "steps": [
      {
        "action": "buffer-write",
        "expect": {
          "origin": 100,
          "buffer": 120,
          "acks": 1
        },
        "sceneIncludes": [
          "120 dirty",
          "Buffered acknowledgment"
        ]
      },
      {
        "action": "flush-buffer",
        "expect": {
          "origin": 120,
          "buffer": null,
          "lost": 0
        },
        "sceneIncludes": [
          "Backing store committed"
        ]
      }
    ]
  },
  {
    "name": "A process crash can lose an acknowledged unflushed write",
    "config": {},
    "initial": {
      "origin": 100,
      "lost": 0
    },
    "steps": [
      {
        "action": "buffer-write",
        "expect": {
          "acks": 1,
          "buffer": 120
        },
        "sceneIncludes": [
          "120 dirty"
        ]
      },
      {
        "action": "crash-buffer",
        "expect": {
          "origin": 100,
          "buffer": null,
          "lost": 1,
          "acks": 1
        },
        "sceneIncludes": [
          "Volatile buffer lost"
        ]
      }
    ]
  },
  {
    "name": "Full/failed queue does not invent durable success; reset clears it",
    "config": {},
    "initial": {
      "errors": 0,
      "refused": 0
    },
    "steps": [
      {
        "action": "buffer-write",
        "expect": {
          "acks": 1
        },
        "sceneIncludes": [
          "120 dirty"
        ]
      },
      {
        "action": "buffer-write",
        "expect": {
          "acks": 1,
          "refused": 1
        },
        "sceneIncludes": [
          "Buffer full"
        ]
      },
      {
        "action": "fail-origin",
        "expect": {
          "origin": 100
        },
        "sceneIncludes": [
          "Unavailable"
        ]
      },
      {
        "action": "flush-buffer",
        "expect": {
          "errors": 1,
          "buffer": 120
        },
        "sceneIncludes": [
          "Flush failed"
        ]
      },
      {
        "action": "restore-origin",
        "expect": {
          "errors": 1
        },
        "sceneIncludes": [
          "Available"
        ]
      },
      {
        "action": "flush-buffer",
        "expect": {
          "origin": 120,
          "buffer": null
        },
        "sceneIncludes": [
          "Backing store committed"
        ]
      }
    ]
  }
];
