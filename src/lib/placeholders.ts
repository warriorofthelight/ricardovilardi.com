// Same pattern as scripts/check-placeholders.mjs. Splits a plain string so
// bracketed placeholders coming from frontmatter can be shown in red.
const PLACEHOLDER = /(\[[A-Z0-9][A-Z0-9 ,.'’:;/&()+\-–—]*[A-Z0-9)]\])/;

export function splitPlaceholders(text: string) {
  // With a capturing group, split() puts the matches at odd indices.
  return text
    .split(PLACEHOLDER)
    .map((part, i) => ({ text: part, placeholder: i % 2 === 1 }))
    .filter((p) => p.text !== '');
}
