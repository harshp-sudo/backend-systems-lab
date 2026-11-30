export const cases=[
  {
    "name": "Inserting 60 moves only keys 45 and 55",
    "config": {},
    "initial": {
      "tokens": 3,
      "owners": 3,
      "remapped": 0,
      "maxKeys": 4
    },
    "steps": [
      {
        "action": "add-token",
        "expect": {
          "tokens": 4,
          "remapped": 2,
          "maxKeys": 2
        },
        "sceneIncludes": [
          "Key 45",
          "Owner D",
          "moved to D"
        ]
      }
    ]
  },
  {
    "name": "Virtual tokens change finer intervals but not key traffic",
    "config": {},
    "initial": {
      "remapped": 0
    },
    "steps": [
      {
        "action": "virtual-tokens",
        "expect": {
          "tokens": 5,
          "owners": 4,
          "remapped": 3,
          "maxKeys": 3
        },
        "sceneIncludes": [
          "Key 15",
          "Owner D",
          "Key 75",
          "Owner C"
        ]
      }
    ]
  },
  {
    "name": "Removal restores deterministic original mapping",
    "config": {},
    "initial": {
      "tokens": 3,
      "remapped": 0
    },
    "steps": [
      {
        "action": "add-token",
        "expect": {
          "remapped": 2
        },
        "sceneIncludes": [
          "moved to D"
        ]
      },
      {
        "action": "remove-d",
        "expect": {
          "tokens": 3,
          "remapped": 0,
          "maxKeys": 4
        },
        "sceneIncludes": [
          "Key 55",
          "Owner C",
          "unchanged"
        ]
      }
    ]
  }
];
