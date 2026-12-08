---
paths:
  - "**/*.tsx"
  - "**/*.css"
  - "**/*.scss"
---

<!-- Generated from dv-docs/standards/tailwind/styling.md @ d8888ab. Edit it there; changes made here are overwritten. -->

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

## What the linter enforces

Repositories that wire `eslint/standards/tailwind.mjs` check only part of this standard, and only in
JS and TS files. Passing lint does not mean the code follows the standard; review covers the rest.

- `dv-tailwind/no-classname-template`: a `className` written as a template literal with
  expressions. A static template, or a template outside `className`, passes.
- `dv-tailwind/no-literal-values`: an arbitrary value in a class string (any string or template,
  including `cn()` and `cva` arguments) that is
  - a number with a unit after `text-`, the padding, margin, `gap` and `space-` prefixes, or
    `rounded`: `text-[14px]`, `p-[13px]`, `rounded-[6px]`;
  - a colour after any prefix: `bg-[#3b82f6]`, `text-[rgb(0_0_0)]`.

Not checked: other prefixes (`leading`, `tracking`, `w`, `h`, `size`, positioning, `border`,
`shadow`), values built with `calc()` or `clamp()`, inline `style` objects, and CSS or SCSS files.

Frozen violations and `eslint-suppressions.json`: see the engineering standard.
