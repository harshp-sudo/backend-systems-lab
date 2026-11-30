export const cases=[
  {
    "name": "ordinary text sink displays markup-shaped note as text",
    "config": {},
    "initial": {
      "risk": false
    },
    "steps": [
      {
        "action": "markup-note",
        "expect": {
          "payload": "markup",
          "risk": false
        },
        "sceneIncludes": [
          "Markup-shaped note"
        ]
      },
      {
        "action": "use-text",
        "expect": {
          "context": "text",
          "risk": false
        },
        "sceneIncludes": [
          "Text node only"
        ]
      }
    ]
  },
  {
    "name": "unsafe HTML interpretation differs from reviewed sanitization",
    "config": {},
    "initial": {
      "context": "text"
    },
    "steps": [
      {
        "action": "markup-note",
        "expect": {
          "payload": "markup"
        },
        "sceneIncludes": [
          "Markup-shaped note"
        ]
      },
      {
        "action": "unsafe-html",
        "expect": {
          "context": "html",
          "risk": true
        },
        "sceneIncludes": [
          "Symbolic HTML risk"
        ]
      },
      {
        "action": "sanitize-html",
        "expect": {
          "risk": false
        },
        "sceneIncludes": [
          "Sanitized allowed markup"
        ]
      }
    ]
  },
  {
    "name": "URL context requires scheme validation not HTML escaping alone",
    "config": {},
    "initial": {
      "risk": false
    },
    "steps": [
      {
        "action": "unsafe-url",
        "expect": {
          "context": "url",
          "risk": true
        },
        "sceneIncludes": [
          "Unsafe URL scheme"
        ]
      },
      {
        "action": "validate-url",
        "expect": {
          "risk": false,
          "blocked": true
        },
        "sceneIncludes": [
          "URL rejected"
        ]
      }
    ]
  }
];
