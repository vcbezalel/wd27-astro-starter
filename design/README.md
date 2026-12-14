# Design

Put links to your design here, so you (and the agent) always know where the source of truth is.

- Figma file: <!-- paste the link -->
- Main frames:
  - Home: <!-- link to frame -->
  - Chapter: <!-- link to frame -->
  - Object: <!-- link to frame -->

You can also put exported references here (PNG screenshots of frames, a PDF of the design). They're
for reference only; nothing in this folder is published.

## Preparing the Figma file for development

The agent reads your Figma file through the Figma MCP. It does a much better job when:

- colors, type styles and spacing are **variables/styles**, not one-off values
- frames and layers have **meaningful names** ("Chapter / Desktop", "Object card"), not "Frame 248"
- layouts use **auto layout**
- you have a **mobile and a desktop** version of each template
- repeated elements are **components**
