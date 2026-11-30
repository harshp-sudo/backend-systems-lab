export const cases=[
  {
    "name": "Completed export remains reachable through registry",
    "config": {},
    "initial": {
      "retainedMiB": 0,
      "reachable": 0
    },
    "steps": [
      {
        "action": "allocate",
        "expect": {
          "retainedMiB": 64,
          "reachable": 1
        },
        "sceneIncludes": [
          "64 MiB retained",
          "reference present"
        ]
      },
      {
        "action": "complete",
        "expect": {
          "completed": 1
        },
        "sceneIncludes": [
          "64 MiB retained"
        ]
      },
      {
        "action": "drop-local",
        "expect": {
          "registryReference": 1
        },
        "sceneIncludes": [
          "no reference"
        ]
      },
      {
        "action": "collect",
        "expect": {
          "retainedMiB": 64,
          "reclaimedMiB": 0
        },
        "sceneIncludes": [
          "64 MiB retained"
        ]
      }
    ]
  },
  {
    "name": "Removing the final owner permits reclamation",
    "config": {},
    "initial": {
      "reclaimedMiB": 0
    },
    "steps": [
      {
        "action": "allocate",
        "expect": {
          "retainedMiB": 64
        },
        "sceneIncludes": [
          "Export buffer"
        ]
      },
      {
        "action": "drop-local",
        "expect": {
          "reachable": 1
        },
        "sceneIncludes": [
          "Live job registry"
        ]
      },
      {
        "action": "drop-registry",
        "expect": {
          "reachable": 0,
          "retainedMiB": 64
        },
        "sceneIncludes": [
          "no reference"
        ]
      },
      {
        "action": "collect",
        "expect": {
          "retainedMiB": 0,
          "reclaimedMiB": 64
        },
        "sceneIncludes": [
          "0 MiB retained"
        ]
      }
    ]
  },
  {
    "name": "Registry cleanup alone cannot erase live local ownership; reset starts empty",
    "config": {},
    "initial": {
      "registryReference": 0
    },
    "steps": [
      {
        "action": "allocate",
        "expect": {
          "reachable": 1
        },
        "sceneIncludes": [
          "reference present"
        ]
      },
      {
        "action": "drop-registry",
        "expect": {
          "registryReference": 0,
          "reachable": 1
        },
        "sceneIncludes": [
          "Local request scope"
        ]
      },
      {
        "action": "collect",
        "expect": {
          "retainedMiB": 64
        },
        "sceneIncludes": [
          "64 MiB retained"
        ]
      },
      {
        "action": "drop-local",
        "expect": {
          "reachable": 0
        },
        "sceneIncludes": [
          "no reference"
        ]
      },
      {
        "action": "collect",
        "expect": {
          "retainedMiB": 0
        },
        "sceneIncludes": [
          "0 MiB retained"
        ]
      }
    ]
  }
];
