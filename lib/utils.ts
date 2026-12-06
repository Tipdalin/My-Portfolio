/** Join class names, skipping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Fill the `{lang}` placeholder of a language-switch label (ui.command.switchLang,
 * ui.a11y.switchLang) with the target language's name. Both arguments are
 * already resolved for the active locale.
 */
export function formatLang(template: string, langName: string): string {
  return template.replace("{lang}", langName);
}
