export const cases=[
  {
    "name": "Loop CPU delays already ready I/O callbacks",
    "config": {},
    "initial": {
      "callbacks": 0,
      "loopCpu": 30
    },
    "steps": [
      {
        "action": "deliver",
        "expect": {
          "callbacks": 2,
          "maxCallbackDelay": 20,
          "lastCallback": 30
        },
        "sceneIncludes": [
          "ready at 10 ms",
          "callback at 30 ms"
        ]
      }
    ]
  },
  {
    "name": "Offload leaves network waits unchanged",
    "config": {},
    "initial": {
      "callbacks": 0
    },
    "steps": [
      {
        "action": "offload",
        "expect": {
          "loopCpu": 0,
          "callbacks": 0
        },
        "sceneIncludes": [
          "ready at 10 ms",
          "callback pending"
        ]
      },
      {
        "action": "deliver",
        "expect": {
          "maxCallbackDelay": 0,
          "lastCallback": 20
        },
        "sceneIncludes": [
          "callback at 10 ms",
          "callback at 20 ms"
        ]
      }
    ]
  },
  {
    "name": "Switching implementation requires fresh delivery; reset restores heavy loop",
    "config": {},
    "initial": {
      "loopCpu": 30
    },
    "steps": [
      {
        "action": "deliver",
        "expect": {
          "lastCallback": 30
        },
        "sceneIncludes": [
          "callback at 30 ms"
        ]
      },
      {
        "action": "offload",
        "expect": {
          "callbacks": 0
        },
        "sceneIncludes": [
          "callback pending"
        ]
      },
      {
        "action": "on-loop",
        "expect": {
          "loopCpu": 30
        },
        "sceneIncludes": [
          "callback pending"
        ]
      },
      {
        "action": "deliver",
        "expect": {
          "maxCallbackDelay": 20
        },
        "sceneIncludes": [
          "callback at 30 ms"
        ]
      }
    ]
  }
];
