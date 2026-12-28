import { en } from "./en";
import { ja } from "./ja";
import type { Content } from "./types";

export type Locale = "en" | "ja";

/** `path` is relative to the site root; `name` is the language's name for itself. */
export const locales: Record<Locale, { name: string; path: string; ogLocale: string; content: Content }> = {
  en: { name: "English", path: "", ogLocale: "en_US", content: en },
  ja: { name: "日本語", path: "ja/", ogLocale: "ja_JP", content: ja },
};

export const localeCodes = Object.keys(locales) as Locale[];
