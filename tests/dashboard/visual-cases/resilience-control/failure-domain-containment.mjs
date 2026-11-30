export const cases=[
  {
    "name": "Local provider failure retains Quote capacity",
    "config": {},
    "initial": {
      "vehicleUseful": 2,
      "quoteUseful": 4
    },
    "steps": [
      {
        "action": "provider-fault",
        "expect": {
          "vehicleUseful": 0,
          "quoteUseful": 4
        },
        "sceneIncludes": [
          "pool failed",
          "4 useful slots"
        ]
      }
    ]
  },
  {
    "name": "Shared failure crosses both compartments",
    "config": {},
    "initial": {
      "physicalSlots": 6
    },
    "steps": [
      {
        "action": "oracle-fault",
        "expect": {
          "vehicleUseful": 0,
          "quoteUseful": 0,
          "physicalSlots": 6
        },
        "sceneIncludes": [
          "Shared Oracle",
          "failed",
          "0 useful slots"
        ]
      }
    ]
  },
  {
    "name": "Repair scopes and reset remain independent",
    "config": {},
    "initial": {
      "sharedDependency": 1
    },
    "steps": [
      {
        "action": "provider-fault",
        "expect": {
          "vehicleUseful": 0
        },
        "sceneIncludes": [
          "pool failed"
        ]
      },
      {
        "action": "oracle-fault",
        "expect": {
          "quoteUseful": 0
        },
        "sceneIncludes": [
          "failed"
        ]
      },
      {
        "action": "provider-repair",
        "expect": {
          "vehicleUseful": 0,
          "quoteUseful": 0
        },
        "sceneIncludes": [
          "pool available"
        ]
      },
      {
        "action": "oracle-repair",
        "expect": {
          "vehicleUseful": 2,
          "quoteUseful": 4
        },
        "sceneIncludes": [
          "2 useful slots",
          "4 useful slots"
        ]
      }
    ]
  }
];
