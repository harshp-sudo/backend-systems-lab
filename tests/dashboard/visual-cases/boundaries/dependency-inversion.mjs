export const cases=[
  {
    "name": "Adapter replacement retains the inner contract",
    "config": {},
    "initial": {
      "accepted": 0,
      "rejected": 0,
      "providerImports": 0,
      "adapter": "Oracle"
    },
    "steps": [
      {
        "action": "replace-adapter",
        "expect": {
          "adapter": "Memory",
          "providerImports": 0
        },
        "sceneIncludes": [
          "Memory adapter"
        ]
      },
      {
        "action": "execute-use-case",
        "expect": {
          "accepted": 1
        },
        "sceneIncludes": [
          "1 accepted"
        ]
      }
    ]
  },
  {
    "name": "Policy rejects invalid input through the replacement too",
    "config": {},
    "initial": {
      "accepted": 0
    },
    "steps": [
      {
        "action": "invalid-offer",
        "expect": {
          "rejected": 0
        },
        "sceneIncludes": [
          "Invalid Offer"
        ]
      },
      {
        "action": "replace-adapter",
        "expect": {
          "adapter": "Memory"
        },
        "sceneIncludes": [
          "Memory adapter"
        ]
      },
      {
        "action": "execute-use-case",
        "expect": {
          "accepted": 0,
          "rejected": 1
        },
        "sceneIncludes": [
          "Invalid Offer"
        ]
      }
    ]
  },
  {
    "name": "Original adapter executes policy and reset restores Oracle",
    "config": {},
    "initial": {
      "adapter": "Oracle",
      "accepted": 0
    },
    "steps": [
      {
        "action": "execute-use-case",
        "expect": {
          "accepted": 1
        },
        "sceneIncludes": [
          "Oracle adapter"
        ]
      },
      {
        "action": "replace-adapter",
        "expect": {
          "adapter": "Memory",
          "accepted": 1
        },
        "sceneIncludes": [
          "Memory adapter"
        ]
      }
    ]
  }
];
