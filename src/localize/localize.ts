import * as en from "./languages/en.json";
import * as de from "./languages/de.json";

const languages: Record<string, any> = {
  en,
  de,
};

export function localize(string: string, search = "", replace = "", lang = "en"): string {
  const selectedLang = lang.startsWith("de") ? "de" : "en";
  const keys = string.split(".");

  let current: any = languages[selectedLang] || languages.en;
  for (const key of keys) {
    if (current && current[key] !== undefined) {
      current = current[key];
    } else {
      current = undefined;
      break;
    }
  }

  // Fallback to English if translation is missing in selected language
  if (current === undefined && selectedLang !== "en") {
    current = languages.en;
    for (const key of keys) {
      if (current && current[key] !== undefined) {
        current = current[key];
      } else {
        current = undefined;
        break;
      }
    }
  }

  let text = typeof current === "string" ? current : string;

  if (search !== "" && replace !== "") {
    text = text.replace(search, replace);
  }

  return text;
}

/** Localizes a key and substitutes `{name}` placeholders. */
export function localizeParams(key: string, lang = "en", params: Record<string, string | number> = {}): string {
  return localize(key, "", "", lang).replace(/\{(\w+)\}/g, (match, name: string) =>
    params[name] === undefined ? match : String(params[name]),
  );
}
