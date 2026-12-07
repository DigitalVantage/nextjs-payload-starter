---
paths:
  - "**/*.tsx"
  - "**/*.css"
  - "**/*.scss"
---

<!-- Generated from dv-docs/standards/tailwind/styling.md @ ae35f54. Edit it there; changes made here are overwritten. -->

# Styling (Tailwind)

- **Tailwind classes on the JSX by default.** Conditions with `cn()` (the repository's `clsx` +
  `tailwind-merge` helper), component variants (size, intent, tone) with `cva`.
- **Long class lists** go into a `const` composed with `cn()`, not into a wrapper CSS class.
- **No template literals in `className`.** Use `cn()`.
- **No `@apply` to wrap utilities in a named class.** Use a `cva` variant instead.
- **Inline `style={{}}` only for runtime values:** scroll offsets, progress, CSS custom properties,
  colours computed from CMS data. Never static values such as `padding: '10px'`.
- **Design tokens, not literals.** Colours, font sizes, spacing and radii come from the project's
  tokens or theme scale. No arbitrary values such as `text-[14px]`, `text-[0.85em]` or `#3b82f6`.
  When the scale lacks a size, add a token to the theme first, then use it.
- **CSS files only for what utilities cannot express:** global resets and tokens, rich text rendered
  from the CMS, complex `@keyframes`, scrollbar and other pseudo-element selectors, third-party
  widget overrides.
- **At most two styling mechanisms in one component.**
- **Accessibility is part of styling:** visible focus states, sufficient contrast, no information
  carried by colour alone, motion that respects `prefers-reduced-motion`.
