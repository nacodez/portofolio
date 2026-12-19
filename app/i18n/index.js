import en from "./en";

/**
 * t("hero.title") reads a text by its path; t("highlights.years.metric", { years: 9 }) fills {years}.
 * A missing key throws, so a typo can never ship as blank text.
 */
export function t(path, vars = {}) {
  const value = path.split(".").reduce((node, key) => node?.[key], en);
  if (value === undefined) throw new Error(`Missing text: ${path}`);
  if (typeof value !== "string") return value;
  return value.replace(/\{(\w+)\}/g, (_, name) => vars[name] ?? `{${name}}`);
}
