export const cases=[
  {
    "name": "One facade call loads then later hits",
    "config": {},
    "initial": {
      "cache": null,
      "originReads": 0,
      "errors": 0,
      "hits": 0
    },
    "steps": [
      {
        "action": "get-through",
        "expect": {
          "cache": 10,
          "originReads": 1
        },
        "sceneIncludes": [
          "Facade loaded and returned facts"
        ]
      },
      {
        "action": "get-through",
        "expect": {
          "hits": 1,
          "originReads": 1
        },
        "sceneIncludes": [
          "Facade returned cached facts"
        ]
      }
    ]
  },
  {
    "name": "A failed cold load is not cached as absence",
    "config": {},
    "initial": {
      "errors": 0,
      "cache": null
    },
    "steps": [
      {
        "action": "fail-loader",
        "expect": {
          "cache": null
        },
        "sceneIncludes": [
          "Unavailable"
        ]
      },
      {
        "action": "get-through",
        "expect": {
          "errors": 1,
          "cache": null,
          "originReads": 1
        },
        "sceneIncludes": [
          "Loader error returned"
        ]
      },
      {
        "action": "get-through",
        "expect": {
          "errors": 2,
          "cache": null,
          "originReads": 2
        },
        "sceneIncludes": [
          "No mapping"
        ]
      }
    ]
  },
  {
    "name": "Repair permits a new load; reset restores a cold healthy loader",
    "config": {},
    "initial": {
      "cache": null,
      "errors": 0
    },
    "steps": [
      {
        "action": "fail-loader",
        "expect": {
          "cache": null
        },
        "sceneIncludes": [
          "Unavailable"
        ]
      },
      {
        "action": "get-through",
        "expect": {
          "errors": 1
        },
        "sceneIncludes": [
          "Loader error returned"
        ]
      },
      {
        "action": "repair-loader",
        "expect": {
          "cache": null
        },
        "sceneIncludes": [
          "Ready"
        ]
      },
      {
        "action": "get-through",
        "expect": {
          "cache": 10,
          "originReads": 2
        },
        "sceneIncludes": [
          "Vehicle facts 10"
        ]
      }
    ]
  }
];
