function supportedLanguage(value) {
  if (typeof value !== "string") return undefined;
  const tag = value.trim().replaceAll("_", "-").toLowerCase();
  const base = tag.split("-")[0];
  switch (base) {
    case "zhtw":
      return "zh-TW";
    case "zh":
      return /^zh-(tw|hk|mo|hant)(-|$)/i.test(tag) ? "zh-TW" : "zh-CN";
    case "zhcn":
      return "zh-CN";
    case "en":
    case "fr":
    case "ru":
    case "ar":
    case "ja":
    case "vi":
      return base;
  }
}
