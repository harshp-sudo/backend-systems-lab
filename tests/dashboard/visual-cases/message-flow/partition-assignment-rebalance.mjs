export const cases=[
  {
    "name": "joining members share three partitions",
    "config": {},
    "initial": {
      "members": 1,
      "active": 1,
      "idle": 0
    },
    "steps": [
      {
        "action": "add-member",
        "expect": {
          "members": 2,
          "active": 2,
          "epoch": 2
        },
        "sceneIncludes": [
          "Partition 1: Worker B"
        ]
      },
      {
        "action": "add-member",
        "expect": {
          "members": 3,
          "active": 3
        },
        "sceneIncludes": [
          "Partition 2: Worker C"
        ]
      }
    ]
  },
  {
    "name": "fourth member cannot create fourth partition lane",
    "config": {},
    "initial": {
      "members": 1
    },
    "steps": [
      {
        "action": "add-member",
        "expect": {
          "members": 2
        },
        "sceneIncludes": [
          "Worker B"
        ]
      },
      {
        "action": "add-member",
        "expect": {
          "members": 3
        },
        "sceneIncludes": [
          "Worker C"
        ]
      },
      {
        "action": "add-member",
        "expect": {
          "members": 4,
          "active": 3,
          "idle": 1
        },
        "sceneIncludes": [
          "1 idle members"
        ]
      }
    ]
  },
  {
    "name": "member loss reassigns without stopping old external calls",
    "config": {},
    "initial": {
      "epoch": 1
    },
    "steps": [
      {
        "action": "add-member",
        "expect": {
          "members": 2
        },
        "sceneIncludes": [
          "Worker B"
        ]
      },
      {
        "action": "fail-first",
        "expect": {
          "members": 1,
          "epoch": 3,
          "active": 1
        },
        "sceneIncludes": [
          "Partition 0: Worker B"
        ]
      }
    ]
  },
  {
    "name": "losing the final member leaves all partitions unassigned",
    "config": {},
    "initial": {
      "members": 1,
      "active": 1
    },
    "steps": [
      {
        "action": "fail-first",
        "expect": {
          "members": 0,
          "active": 0,
          "epoch": 2
        },
        "sceneIncludes": [
          "Partition 0: Unassigned",
          "Partition 1: Unassigned"
        ]
      },
      {
        "action": "add-member",
        "expect": {
          "members": 1,
          "active": 1,
          "epoch": 3
        },
        "sceneIncludes": [
          "Partition 0: Worker B"
        ]
      }
    ]
  }
];
