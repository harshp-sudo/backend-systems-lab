export const cases=[
  {
    "name": "Same image gives independent instances and disposable local writes",
    "config": {},
    "initial": {
      "instances": 1,
      "imageRevision": 1
    },
    "steps": [
      {
        "action": "second",
        "expect": {
          "instances": 2,
          "imageRevision": 1
        },
        "sceneIncludes": [
          "running pricing:A1"
        ]
      },
      {
        "action": "write",
        "expect": {
          "localFile": 1,
          "visibleFile": 1
        },
        "sceneIncludes": [
          "local file 1"
        ]
      },
      {
        "action": "recreate",
        "expect": {
          "instanceGeneration": 2,
          "visibleFile": 0,
          "imageRevision": 1
        },
        "sceneIncludes": [
          "local file 0"
        ]
      }
    ]
  },
  {
    "name": "Explicit volume data survives container recreation",
    "config": {},
    "initial": {
      "volumeFile": 0
    },
    "steps": [
      {
        "action": "volume",
        "expect": {
          "visibleFile": 0
        },
        "sceneIncludes": [
          "mounted"
        ]
      },
      {
        "action": "write",
        "expect": {
          "volumeFile": 1,
          "visibleFile": 1
        },
        "sceneIncludes": [
          "volume file 1"
        ]
      },
      {
        "action": "recreate",
        "expect": {
          "instanceGeneration": 2,
          "visibleFile": 1
        },
        "sceneIncludes": [
          "volume file 1"
        ]
      }
    ]
  },
  {
    "name": "Mounting does not migrate local data; reset restores empty state",
    "config": {},
    "initial": {
      "localFile": 0
    },
    "steps": [
      {
        "action": "write",
        "expect": {
          "localFile": 1,
          "visibleFile": 1
        },
        "sceneIncludes": [
          "local file 1"
        ]
      },
      {
        "action": "volume",
        "expect": {
          "localFile": 1,
          "volumeFile": 0,
          "visibleFile": 0
        },
        "sceneIncludes": [
          "volume file 0"
        ]
      },
      {
        "action": "second",
        "expect": {
          "instances": 2
        },
        "sceneIncludes": [
          "running pricing:A1"
        ]
      }
    ]
  }
];
