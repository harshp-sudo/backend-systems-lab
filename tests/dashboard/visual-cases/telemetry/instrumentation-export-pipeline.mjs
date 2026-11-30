export const cases=[
  {
    "name": "Optional enrichment absence does not imply export absence",
    "config": {},
    "initial": {
      "generated": 0,
      "enriched": 0
    },
    "steps": [
      {
        "action": "processor",
        "expect": {
          "enriched": 0
        },
        "sceneIncludes": [
          "not enabled"
        ]
      },
      {
        "action": "emit",
        "expect": {
          "generated": 2,
          "received": 2,
          "enriched": 0,
          "exported": 2,
          "lost": 0
        },
        "sceneIncludes": [
          "0 enriched",
          "2 exported"
        ]
      }
    ]
  },
  {
    "name": "Exporter loss fills Collector queue then drops",
    "config": {},
    "initial": {
      "collectorBuffered": 0
    },
    "steps": [
      {
        "action": "exporter",
        "expect": {
          "exported": 0
        },
        "sceneIncludes": [
          "delivery broken"
        ]
      },
      {
        "action": "emit",
        "expect": {
          "generated": 2,
          "collectorBuffered": 2
        },
        "sceneIncludes": [
          "2 / 3 Collector buffered"
        ]
      },
      {
        "action": "emit",
        "expect": {
          "generated": 4,
          "collectorBuffered": 3,
          "lost": 1
        },
        "sceneIncludes": [
          "1 dropped by finite policy"
        ]
      },
      {
        "action": "restore",
        "expect": {
          "collectorBuffered": 3
        },
        "sceneIncludes": [
          "delivery available"
        ]
      },
      {
        "action": "flush",
        "expect": {
          "exported": 3,
          "collectorBuffered": 0,
          "lost": 1
        },
        "sceneIncludes": [
          "3 exported"
        ]
      }
    ]
  },
  {
    "name": "Paused reception uses SDK queue and reset restores all stages",
    "config": {},
    "initial": {
      "sdkBuffered": 0
    },
    "steps": [
      {
        "action": "collector",
        "expect": {
          "received": 0
        },
        "sceneIncludes": [
          "paused"
        ]
      },
      {
        "action": "emit",
        "expect": {
          "generated": 2,
          "sdkBuffered": 2
        },
        "sceneIncludes": [
          "2 / 2 SDK buffered"
        ]
      },
      {
        "action": "emit",
        "expect": {
          "generated": 4,
          "sdkBuffered": 2,
          "lost": 2,
          "received": 0
        },
        "sceneIncludes": [
          "2 dropped by finite policy"
        ]
      },
      {
        "action": "restore",
        "expect": {
          "sdkBuffered": 2
        },
        "sceneIncludes": [
          "receiving"
        ]
      },
      {
        "action": "flush",
        "expect": {
          "sdkBuffered": 0,
          "received": 2,
          "exported": 2,
          "lost": 2
        },
        "sceneIncludes": [
          "2 exported"
        ]
      }
    ]
  }
];
