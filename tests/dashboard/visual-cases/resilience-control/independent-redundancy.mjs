export const cases=[
  {
    "name": "One independent replica fault retains half capacity",
    "config": {},
    "initial": {
      "replicas": 2,
      "computeCapacity": 20,
      "usefulCapacity": 20
    },
    "steps": [
      {
        "action": "lose-a",
        "expect": {
          "replicas": 1,
          "usefulCapacity": 10
        },
        "sceneIncludes": [
          "Pricing A",
          "failed",
          "10 useful units"
        ]
      }
    ]
  },
  {
    "name": "Shared dependency failure defeats surviving compute",
    "config": {},
    "initial": {
      "usefulCapacity": 20
    },
    "steps": [
      {
        "action": "lose-db",
        "expect": {
          "replicas": 2,
          "computeCapacity": 20,
          "usefulCapacity": 0
        },
        "sceneIncludes": [
          "both replicas lack required data",
          "0 useful units"
        ]
      }
    ]
  },
  {
    "name": "Repair dependency and replica, then reset to original topology",
    "config": {},
    "initial": {
      "replicas": 2,
      "sharedDependency": 1
    },
    "steps": [
      {
        "action": "lose-a",
        "expect": {
          "replicas": 1
        },
        "sceneIncludes": [
          "0 compute units"
        ]
      },
      {
        "action": "lose-db",
        "expect": {
          "usefulCapacity": 0
        },
        "sceneIncludes": [
          "both replicas lack required data"
        ]
      },
      {
        "action": "repair-a",
        "expect": {
          "replicas": 2,
          "usefulCapacity": 0
        },
        "sceneIncludes": [
          "20 compute units",
          "0 useful units"
        ]
      },
      {
        "action": "repair-db",
        "expect": {
          "usefulCapacity": 20
        },
        "sceneIncludes": [
          "20 useful units"
        ]
      }
    ]
  }
];
