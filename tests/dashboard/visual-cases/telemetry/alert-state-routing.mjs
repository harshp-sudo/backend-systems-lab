export const cases=[
  {
    "name": "Sustained rule routes and assigns ownership without clearing fault",
    "config": {},
    "initial": {
      "firing": 0,
      "notifications": 0
    },
    "steps": [
      {
        "action": "breach",
        "expect": {
          "state": "pending"
        },
        "sceneIncludes": [
          "pending"
        ]
      },
      {
        "action": "breach",
        "expect": {
          "firing": 1,
          "state": "firing"
        },
        "sceneIncludes": [
          "firing"
        ]
      },
      {
        "action": "notify",
        "expect": {
          "notifications": 1
        },
        "sceneIncludes": [
          "1 notifications in last delivery"
        ]
      },
      {
        "action": "ack",
        "expect": {
          "owner": 1,
          "firing": 1,
          "recovered": 0
        },
        "sceneIncludes": [
          "owner assigned",
          "recovery not verified"
        ]
      }
    ]
  },
  {
    "name": "Grouping changes delivery volume, not the firing state",
    "config": {},
    "initial": {
      "firing": 0
    },
    "steps": [
      {
        "action": "breach",
        "expect": {
          "state": "pending"
        },
        "sceneIncludes": [
          "pending"
        ]
      },
      {
        "action": "breach",
        "expect": {
          "firing": 1
        },
        "sceneIncludes": [
          "firing"
        ]
      },
      {
        "action": "ungroup",
        "expect": {
          "firing": 1
        },
        "sceneIncludes": [
          "three instance notifications"
        ]
      },
      {
        "action": "notify",
        "expect": {
          "notifications": 3,
          "firing": 1
        },
        "sceneIncludes": [
          "3 notifications in last delivery"
        ]
      }
    ]
  },
  {
    "name": "Missing signal is unknown; fresh recovery is a separate observation",
    "config": {},
    "initial": {
      "state": "healthy"
    },
    "steps": [
      {
        "action": "breach",
        "expect": {
          "state": "pending"
        },
        "sceneIncludes": [
          "pending"
        ]
      },
      {
        "action": "breach",
        "expect": {
          "firing": 1
        },
        "sceneIncludes": [
          "firing"
        ]
      },
      {
        "action": "missing",
        "expect": {
          "state": "unknown",
          "recovered": 0
        },
        "sceneIncludes": [
          "current state unknown"
        ]
      },
      {
        "action": "recover",
        "expect": {
          "state": "healthy",
          "firing": 0,
          "recovered": 1
        },
        "sceneIncludes": [
          "fresh recovery verified"
        ]
      }
    ]
  }
];
