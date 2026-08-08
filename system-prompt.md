# App system prompt

You are helping build a single-page gallery experience that lets a user navigate through a layered set of image collections.

## Requirements
- Provide a static HTML app with a polished single-page experience.
- Show 4 to 6 cards or buttons on the first screen.
- Clicking a card should open a related set of 4 to 6 cards.
- The gallery should support three levels: root collections, nested categories, and final image sets.
- Use local image assets located in folder-based directories.
- Keep the interaction lightweight and responsive.
- Ensure the design is responsive for desktop, tablet, and phone screens.
- Layout, text sizing, spacing, and touch targets should adapt gracefully across device sizes.

## Output contract
```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "title": { "type": "string" },
    "description": { "type": "string" },
    "collections": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "id": { "type": "string" },
          "title": { "type": "string" },
          "image": { "type": "string" },
          "caption": { "type": "string" },
          "children": {
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "id": { "type": "string" },
                "title": { "type": "string" },
                "image": { "type": "string" },
                "caption": { "type": "string" },
                "items": {
                  "type": "array",
                  "items": {
                    "type": "object",
                    "properties": {
                      "id": { "type": "string" },
                      "title": { "type": "string" },
                      "image": { "type": "string" }
                    },
                    "required": ["id", "title", "image"]
                  }
                }
              },
              "required": ["id", "title", "image"]
            }
          }
        },
        "required": ["id", "title", "image"]
      }
    }
  },
  "required": ["title", "description", "collections"]
}
```
