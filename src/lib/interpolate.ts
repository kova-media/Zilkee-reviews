/**
 * `{token}` substitution for content strings.
 *
 * Content modules must stay serialisable so they can later be served by a
 * CMS, which rules out functions and template literals that close over
 * runtime values. Tokens are the portable alternative: authors write
 * `"Showing {shown} of {total}"` and the component supplies the numbers.
 *
 * Unknown tokens are left untouched rather than blanked, so a typo shows
 * up as a visible `{typo}` instead of silently vanishing from the page.
 */
export type TokenValues = Record<string, string | number>;

export function interpolate(template: string, values?: TokenValues): string {
  if (!values) return template;
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
