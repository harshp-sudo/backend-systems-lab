export const cases=[
  {
    "name": "B installs newer authority before old write rejection",
    "config": {},
    "initial": {
      "leaseGeneration": 21,
      "resourceGeneration": 21
    },
    "steps": [
      {
        "action": "expire",
        "expect": {
          "ownerB": 0
        },
        "sceneIncludes": [
          "lease expired"
        ]
      },
      {
        "action": "acquire-b",
        "expect": {
          "ownerB": 1,
          "leaseGeneration": 22
        },
        "sceneIncludes": [
          "owner B"
        ]
      },
      {
        "action": "write-b",
        "expect": {
          "resourceGeneration": 22
        },
        "sceneIncludes": [
          "highest accepted 22"
        ]
      },
      {
        "action": "write-a",
        "expect": {
          "staleRejected": 1
        },
        "sceneIncludes": [
          "Document rejected generation 21"
        ]
      }
    ]
  },
  {
    "name": "Acquiring a lease alone does not inform the resource",
    "config": {},
    "initial": {
      "staleRejected": 0
    },
    "steps": [
      {
        "action": "expire",
        "expect": {
          "resourceGeneration": 21
        },
        "sceneIncludes": [
          "lease expired"
        ]
      },
      {
        "action": "acquire-b",
        "expect": {
          "leaseGeneration": 22,
          "resourceGeneration": 21
        },
        "sceneIncludes": [
          "highest accepted 21"
        ]
      },
      {
        "action": "write-a",
        "expect": {
          "staleRejected": 0
        },
        "sceneIncludes": [
          "no rejection established"
        ]
      }
    ]
  },
  {
    "name": "Old release cannot delete B ownership and reset returns generation 21",
    "config": {},
    "initial": {
      "oldReleaseRejected": 0,
      "ownerB": 0
    },
    "steps": [
      {
        "action": "expire",
        "expect": {
          "ownerB": 0
        },
        "sceneIncludes": [
          "lease expired"
        ]
      },
      {
        "action": "acquire-b",
        "expect": {
          "ownerB": 1
        },
        "sceneIncludes": [
          "owner B"
        ]
      },
      {
        "action": "release-a",
        "expect": {
          "ownerB": 1,
          "oldReleaseRejected": 1
        },
        "sceneIncludes": [
          "old release rejected"
        ]
      }
    ]
  }
];
