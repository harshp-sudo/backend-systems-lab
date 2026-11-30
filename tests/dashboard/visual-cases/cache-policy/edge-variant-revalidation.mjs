export const cases=[
  {
    "name": "Fresh reuse and conditional validation have different origin costs",
    "config": {},
    "initial": {
      "originRequests": 0,
      "validations": 0,
      "bodyBytes": 0,
      "hits": 0
    },
    "steps": [
      {
        "action": "request-asset",
        "expect": {
          "originRequests": 1,
          "bodyBytes": 1000
        },
        "sceneIncludes": [
          "Origin 200"
        ]
      },
      {
        "action": "request-asset",
        "expect": {
          "hits": 1,
          "originRequests": 1
        },
        "sceneIncludes": [
          "Fresh edge hit"
        ]
      },
      {
        "action": "expire-asset",
        "expect": {
          "validations": 0
        },
        "sceneIncludes": [
          "Needs validation"
        ]
      },
      {
        "action": "request-asset",
        "expect": {
          "originRequests": 2,
          "validations": 1,
          "bodyBytes": 1000
        },
        "sceneIncludes": [
          "Origin 304"
        ]
      }
    ]
  },
  {
    "name": "Edge scope and representation variation partition reusable copies",
    "config": {},
    "initial": {
      "representations": 0
    },
    "steps": [
      {
        "action": "request-asset",
        "expect": {
          "representations": 1
        },
        "sceneIncludes": [
          "East/en"
        ]
      },
      {
        "action": "edge-west",
        "expect": {
          "originRequests": 1
        },
        "sceneIncludes": [
          "West edge selected"
        ]
      },
      {
        "action": "request-asset",
        "expect": {
          "originRequests": 2,
          "representations": 2
        },
        "sceneIncludes": [
          "Origin 200"
        ]
      },
      {
        "action": "french-variant",
        "expect": {
          "representations": 2
        },
        "sceneIncludes": [
          "French variant selected"
        ]
      },
      {
        "action": "request-asset",
        "expect": {
          "representations": 3,
          "bodyBytes": 3000
        },
        "sceneIncludes": [
          "West/fr"
        ]
      }
    ]
  },
  {
    "name": "Private Quote responses never become edge entries; reset clears public variants",
    "config": {},
    "initial": {
      "representations": 0,
      "originRequests": 0
    },
    "steps": [
      {
        "action": "private-quote",
        "expect": {
          "representations": 0,
          "originRequests": 1,
          "bodyBytes": 800
        },
        "sceneIncludes": [
          "Private Quote bypass"
        ]
      },
      {
        "action": "private-quote",
        "expect": {
          "representations": 0,
          "originRequests": 2,
          "hits": 0
        },
        "sceneIncludes": [
          "Private Quote bypass"
        ]
      }
    ]
  }
];
