export const cases=[
  {
    "name": "Routing change can discard effective warmth",
    "config": {},
    "initial": {
      "owner": "A",
      "originReads": 0,
      "hits": 0
    },
    "steps": [
      {
        "action": "read-key",
        "expect": {
          "hits": 1
        },
        "sceneIncludes": [
          "Routed cache hit"
        ]
      },
      {
        "action": "move-key",
        "expect": {
          "owner": "B",
          "warmB": false
        },
        "sceneIncludes": [
          "Routing changed to cold node B"
        ]
      },
      {
        "action": "read-key",
        "expect": {
          "originReads": 1,
          "warmB": true
        },
        "sceneIncludes": [
          "Cold owner rebuilt from provider"
        ]
      }
    ]
  },
  {
    "name": "Removing the selected node does not remove provider authority",
    "config": {},
    "initial": {
      "originReads": 0
    },
    "steps": [
      {
        "action": "remove-a",
        "expect": {
          "warmA": false
        },
        "sceneIncludes": [
          "Removed"
        ]
      },
      {
        "action": "read-key",
        "expect": {
          "originReads": 0,
          "hits": 0
        },
        "sceneIncludes": [
          "No available cache owner"
        ]
      },
      {
        "action": "move-key",
        "expect": {
          "owner": "B"
        },
        "sceneIncludes": [
          "Routing changed"
        ]
      },
      {
        "action": "read-key",
        "expect": {
          "originReads": 1
        },
        "sceneIncludes": [
          "Authoritative record retained"
        ]
      }
    ]
  },
  {
    "name": "Restarting the selected cache loses its copy; reset restores original placement",
    "config": {},
    "initial": {
      "owner": "A",
      "warmA": true
    },
    "steps": [
      {
        "action": "move-key",
        "expect": {
          "owner": "B"
        },
        "sceneIncludes": [
          "Cold"
        ]
      },
      {
        "action": "read-key",
        "expect": {
          "warmB": true,
          "originReads": 1
        },
        "sceneIncludes": [
          "Warm"
        ]
      },
      {
        "action": "restart-b",
        "expect": {
          "warmB": false
        },
        "sceneIncludes": [
          "Cache B restarted cold"
        ]
      }
    ]
  },
  {
    "name": "Repeating a move preserves a rebuilt warm owner",
    "config": {},
    "initial": {
      "owner": "A",
      "originReads": 0,
      "hits": 0,
      "warmB": false
    },
    "steps": [
      {
        "action": "move-key",
        "expect": {
          "owner": "B",
          "originReads": 0,
          "hits": 0,
          "warmB": false
        },
        "sceneIncludes": [
          "Routing changed to cold node B"
        ]
      },
      {
        "action": "read-key",
        "expect": {
          "owner": "B",
          "originReads": 1,
          "hits": 0,
          "warmB": true
        },
        "sceneIncludes": [
          "Cold owner rebuilt from provider",
          "Warm"
        ]
      },
      {
        "action": "move-key",
        "expect": {
          "owner": "B",
          "originReads": 1,
          "hits": 0,
          "warmB": true
        },
        "sceneIncludes": [
          "Routing already selects warm node B"
        ]
      },
      {
        "action": "read-key",
        "expect": {
          "owner": "B",
          "originReads": 1,
          "hits": 1,
          "warmB": true
        },
        "sceneIncludes": [
          "Routed cache hit"
        ]
      }
    ]
  }
];
