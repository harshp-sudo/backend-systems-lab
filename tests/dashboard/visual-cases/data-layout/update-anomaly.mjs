export const cases=[
  {
    "name": "Partial duplicated update creates contradiction",
    "config": {},
    "initial": {
      "normalized": false,
      "inconsistent": false,
      "writes": 0
    },
    "steps": [
      {
        "action": "rename-one-copy",
        "expect": {
          "inconsistent": true,
          "writes": 1
        },
        "sceneIncludes": [
          "North Auto",
          "North Motors"
        ]
      },
      {
        "action": "normalize-owner",
        "expect": {
          "normalized": true,
          "inconsistent": false,
          "logicalReadRecords": 2
        },
        "sceneIncludes": [
          "Organization A reference"
        ]
      }
    ]
  },
  {
    "name": "One owner update changes both joined views",
    "config": {},
    "initial": {
      "normalized": false
    },
    "steps": [
      {
        "action": "normalize-owner",
        "expect": {
          "normalized": true
        },
        "sceneIncludes": [
          "North Auto"
        ]
      },
      {
        "action": "rename-owner",
        "expect": {
          "writes": 1,
          "inconsistent": false
        },
        "sceneIncludes": [
          "North Vehicles"
        ]
      }
    ]
  },
  {
    "name": "Unnormalized later rename remains a partial update; reset restores both copies",
    "config": {},
    "initial": {
      "inconsistent": false,
      "writes": 0
    },
    "steps": [
      {
        "action": "rename-owner",
        "expect": {
          "inconsistent": true,
          "writes": 1
        },
        "sceneIncludes": [
          "North Vehicles",
          "North Motors"
        ]
      }
    ]
  }
];
