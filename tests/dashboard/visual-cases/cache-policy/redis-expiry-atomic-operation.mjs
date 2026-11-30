export const cases=[
  {
    "name": "Two atomic increments preserve the existing expiry",
    "config": {},
    "initial": {
      "value": 10,
      "ttl": 2,
      "increments": 0
    },
    "steps": [
      {
        "action": "atomic-incr",
        "expect": {
          "value": 11,
          "ttl": 2
        },
        "sceneIncludes": [
          "11",
          "Expires at 2"
        ]
      },
      {
        "action": "atomic-incr",
        "expect": {
          "value": 12,
          "ttl": 2,
          "increments": 2
        },
        "sceneIncludes": [
          "12"
        ]
      }
    ]
  },
  {
    "name": "Expired counter recreation does not inherit its old TTL",
    "config": {},
    "initial": {
      "value": 10
    },
    "steps": [
      {
        "action": "advance-expiry",
        "expect": {
          "value": null,
          "ttl": -2
        },
        "sceneIncludes": [
          "Absent"
        ]
      },
      {
        "action": "atomic-incr",
        "expect": {
          "value": 1,
          "ttl": -1
        },
        "sceneIncludes": [
          "No expiry"
        ]
      }
    ]
  },
  {
    "name": "Explicit TTL SET restores an expiring value; reset restores time zero",
    "config": {},
    "initial": {
      "value": 10,
      "ttl": 2
    },
    "steps": [
      {
        "action": "advance-expiry",
        "expect": {
          "value": null
        },
        "sceneIncludes": [
          "Absent"
        ]
      },
      {
        "action": "set-with-ttl",
        "expect": {
          "value": 10,
          "ttl": 2
        },
        "sceneIncludes": [
          "Expires at 4"
        ]
      }
    ]
  }
];
