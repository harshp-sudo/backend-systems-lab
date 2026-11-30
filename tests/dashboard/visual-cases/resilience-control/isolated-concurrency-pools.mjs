export const cases=[
  {
    "name": "Provider saturation preserves separate Quote admission",
    "config": {},
    "initial": {
      "vehicleActive": 0,
      "quoteActive": 0
    },
    "steps": [
      {
        "action": "vehicle",
        "expect": {
          "vehicleActive": 1
        },
        "sceneIncludes": [
          "1 / 2 active"
        ]
      },
      {
        "action": "vehicle",
        "expect": {
          "vehicleActive": 2
        },
        "sceneIncludes": [
          "2 / 2 active"
        ]
      },
      {
        "action": "vehicle",
        "expect": {
          "vehicleActive": 2,
          "rejected": 1
        },
        "sceneIncludes": [
          "1 rejected admissions"
        ]
      },
      {
        "action": "quote",
        "expect": {
          "quoteActive": 1,
          "total": 3
        },
        "sceneIncludes": [
          "1 / 3 active"
        ]
      }
    ]
  },
  {
    "name": "Global cap applies even below local Quote limit",
    "config": {},
    "initial": {
      "total": 0
    },
    "steps": [
      {
        "action": "vehicle",
        "expect": {
          "total": 1
        },
        "sceneIncludes": [
          "1 / 2 active"
        ]
      },
      {
        "action": "vehicle",
        "expect": {
          "total": 2
        },
        "sceneIncludes": [
          "2 / 2 active"
        ]
      },
      {
        "action": "quote",
        "expect": {
          "total": 3
        },
        "sceneIncludes": [
          "1 / 3 active"
        ]
      },
      {
        "action": "quote",
        "expect": {
          "total": 4
        },
        "sceneIncludes": [
          "2 / 3 active"
        ]
      },
      {
        "action": "quote",
        "expect": {
          "total": 4,
          "quoteActive": 2,
          "rejected": 1
        },
        "sceneIncludes": [
          "4 / 4 active"
        ]
      }
    ]
  },
  {
    "name": "Timeout keeps occupancy until real completion; reset returns zero",
    "config": {},
    "initial": {
      "abandoned": 0
    },
    "steps": [
      {
        "action": "vehicle",
        "expect": {
          "vehicleActive": 1
        },
        "sceneIncludes": [
          "1 / 2 active"
        ]
      },
      {
        "action": "timeout",
        "expect": {
          "vehicleActive": 1,
          "abandoned": 1
        },
        "sceneIncludes": [
          "caller left; work still occupies slot"
        ]
      },
      {
        "action": "finish-vehicle",
        "expect": {
          "vehicleActive": 0,
          "abandoned": 0
        },
        "sceneIncludes": [
          "0 / 2 active"
        ]
      },
      {
        "action": "finish-vehicle",
        "expect": {
          "total": 0
        },
        "sceneIncludes": [
          "0 / 4 active"
        ]
      }
    ]
  }
];
