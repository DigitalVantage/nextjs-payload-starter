// Generated from dv-docs/standards/tailwind/eslint.mjs @ bbefdb0. Edit it there; changes made here are overwritten.
// ESLint rules for the Tailwind styling standard (standards/tailwind/styling.md): the parts of it a
// linter can check. Wire it into a repository's eslint.config.mjs once:
//
//   import tailwindStandards from './eslint/standards/tailwind.mjs'
//   export default [...yourConfig, tailwindStandards.configs.recommended]
//
// Existing violations are frozen with `eslint --suppress-rule <rule>` (eslint-suppressions.json),
// so new code follows the standard and old code is fixed in its own change.

const SPACING = 'p|px|py|pt|pr|pb|pl|ps|pe|m|mx|my|mt|mr|mb|ml|ms|me|gap|gap-x|gap-y|space-x|space-y'
const RADIUS = 'rounded(?:-(?:t|r|b|l|s|e|tl|tr|br|bl|ss|se|es|ee))?'
const START = String.raw`(?:^|[\s"'\x60:!])`

/** `text-[14px]`, `p-[13px]`, `rounded-[6px]`: a size written as a number instead of a token. */
const literalSize = new RegExp(
  `${START}-?(?:text|${SPACING}|${RADIUS})-\\[(?:length:)?-?\\d*\\.?\\d+(?:px|r?em|%|vw|vh|svh|dvh|ch|pt)\\]`,
)
/** `bg-[#3b82f6]`, `text-[rgb(0_0_0)]`: a colour written as a value instead of a token. */
const literalColor = new RegExp(`${START}[a-z][\\w-]*-\\[(?:color:)?(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|oklch|oklab)\\()`, 'i')

/** Whether a class string holds a size or colour literal in an arbitrary value. */
export function hasLiteralValue(text) {
  return literalSize.test(text) || literalColor.test(text)
}

const noLiteralValues = {
  meta: {
    type: 'problem',
    docs: { description: 'Sizes, spacing, radii and colours come from tokens, not arbitrary literals' },
    messages: {
      literal:
        'Use the theme scale (text-sm, p-4, rounded-md) or a CSS variable (text-[length:var(--…)], bg-[var(--…)]). If the scale lacks the value, add a token to the theme first.',
    },
    schema: [],
  },
  create(context) {
    const check = (node, text) => {
      if (hasLiteralValue(text)) context.report({ node, messageId: 'literal' })
    }
    return {
      Literal(node) {
        if (typeof node.value === 'string') check(node, node.value)
      },
      TemplateElement(node) {
        check(node, node.value.raw)
      },
    }
  },
}

const noClassNameTemplate = {
  meta: {
    type: 'suggestion',
    docs: { description: 'Compose conditional classes with cn(), not a template literal' },
    messages: {
      template: 'Compose classes with cn() (clsx + tailwind-merge), not a template literal.',
    },
    schema: [],
  },
  create(context) {
    return {
      JSXAttribute(node) {
        const expression = node.value?.type === 'JSXExpressionContainer' ? node.value.expression : null
        if (node.name?.name === 'className' && expression?.type === 'TemplateLiteral' && expression.expressions.length) {
          context.report({ node, messageId: 'template' })
        }
      },
    }
  },
}

const plugin = {
  meta: { name: 'dv-tailwind' },
  rules: { 'no-literal-values': noLiteralValues, 'no-classname-template': noClassNameTemplate },
}

plugin.configs = {
  recommended: {
    files: ['**/*.{ts,tsx,js,jsx}'],
    plugins: { 'dv-tailwind': plugin },
    rules: {
      'dv-tailwind/no-literal-values': 'error',
      'dv-tailwind/no-classname-template': 'error',
    },
  },
}

export default plugin
