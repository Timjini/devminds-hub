import "server-only";

const dictionaries = {
  en: () => import("@/dictionaries/en.json").then((module) => module.default),
  fr: () => import("@/dictionaries/fr.json").then((module) => module.default),
  // de: () => import("@/dictionaries/de.json").then((module) => module.default),
};

export type Dictionary = Awaited<ReturnType<typeof dictionaries.en>>;

export const getDictionary = async (locale: string): Promise<Dictionary> => {
  const loadDictionary =
    dictionaries[locale as keyof typeof dictionaries] ?? dictionaries.en;
  return loadDictionary();
};
