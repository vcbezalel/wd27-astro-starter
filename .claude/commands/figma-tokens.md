---
description: Sync tokens.css with the Figma file's variables
argument-hint: <figma file or frame link>
---

Read the variables and styles (colors, typography, spacing, radii) from this Figma file using the
Figma MCP: $ARGUMENTS

Then update `src/styles/tokens.css`:

- Keep the two layers: **primitives** (raw values) and **semantic** tokens (what they're for).
- Use the Figma variable names, converted to kebab-case CSS custom properties.
- Font sizes: if the design has desktop and mobile sizes, turn each pair into a `clamp()` value.
- Don't delete tokens that are used in the code (search the project first); rename them only if you
  update every usage.

Finish with a table that maps each Figma variable to its CSS token, plus anything in the design that
isn't a variable yet (one-off values) so the student can fix it in Figma. Run `npm run build` to check.
