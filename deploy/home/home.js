const textElements = document.querySelectorAll("[data-text]");
const labelElements = document.querySelectorAll("[data-label]");
const status = document.getElementById("status");
const copyTimers = new WeakMap();
let translations;

function supportedLanguage(value) {
  if (typeof value !== "string") return undefined;
  const base = value.toLowerCase().split("-")[0];
  switch (base) {
    case "zhtw":
      return "zh-TW";
    case "zh":
      return /^zh-(tw|hk|mo|hant)(-|$)/i.test(value) ? "zh-TW" : "zh-CN";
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

function applyLanguage(language) {
  translations = homeTranslations[language];
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.querySelector('meta[name="description"]').content = translations.intro;
  status.textContent = "";
  for (const node of textElements) {
    clearTimeout(copyTimers.get(node));
    delete node.dataset.copied;
    node.textContent = translations[node.dataset.text];
  }
  for (const node of labelElements) {
    node.setAttribute("aria-label", translations[node.dataset.label]);
  }
}

const pageLanguage = supportedLanguage(new URLSearchParams(location.search).get("lang"));
const browserLanguage = navigator.languages.map(supportedLanguage).find(Boolean);
applyLanguage(pageLanguage || browserLanguage || "zh-CN");

window.addEventListener("message", (event) => {
  if (window.parent === window || event.source !== window.parent || event.origin !== location.origin) return;
  const theme = event.data?.themeMode;
  if (theme === "light" || theme === "dark") {
    document.documentElement.dataset.parentTheme = theme;
  }
  if (typeof event.data?.lang === "string") {
    applyLanguage(supportedLanguage(event.data.lang) || "en");
  }
});

const baseUrl = location.origin + "/v1";
const shellLine = " " + "\\";
const examples = {
  chat: [
    "curl " + baseUrl + "/chat/completions" + shellLine,
    '  -H "Authorization: Bearer $NEW_API_KEY"' + shellLine,
    '  -H "Content-Type: application/json"' + shellLine,
    "  -d '{",
    '    "model": "YOUR_MODEL_ID",',
    '    "messages": [{"role": "user", "content": "Hello!"}]',
    "  }'",
  ],
  models: [
    "curl " + baseUrl + "/models" + shellLine,
    '  -H "Authorization: Bearer $NEW_API_KEY"',
  ],
  messages: [
    "curl " + baseUrl + "/messages" + shellLine,
    '  -H "x-api-key: $NEW_API_KEY"' + shellLine,
    '  -H "anthropic-version: 2023-06-01"' + shellLine,
    '  -H "Content-Type: application/json"' + shellLine,
    "  -d '{",
    '    "model": "YOUR_MODEL_ID",',
    '    "max_tokens": 256,',
    '    "messages": [{"role": "user", "content": "Hello!"}]',
    "  }'",
  ],
};
document.getElementById("endpoint").textContent = baseUrl;
const exampleCode = document.getElementById("example");
const examplePanel = document.getElementById("example-panel");
const tabList = document.querySelector(".tabs");
const tabs = [...tabList.querySelectorAll("[role=tab]")];

function selectExample(tab) {
  for (const candidate of tabs) {
    candidate.setAttribute("aria-selected", String(candidate === tab));
    candidate.tabIndex = candidate === tab ? 0 : -1;
  }
  exampleCode.textContent = examples[tab.dataset.example].join("\n");
  examplePanel.setAttribute("aria-labelledby", tab.id);
  exampleCode.parentElement.scrollLeft = 0;
}

selectExample(tabs[0]);
for (const tab of tabs) {
  tab.addEventListener("click", () => selectExample(tab));
}
tabList.addEventListener("keydown", (event) => {
  const current = tabs.indexOf(event.target);
  if (current < 0) return;
  const rtl = document.documentElement.dir === "rtl";
  const offsets = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 };
  let next;
  if (event.key === "Home") next = 0;
  else if (event.key === "End") next = tabs.length - 1;
  else if (event.key in offsets) next = (current + offsets[event.key] + tabs.length) % tabs.length;
  else return;
  event.preventDefault();
  tabs[next].focus();
  selectExample(tabs[next]);
});

async function copyText(source) {
  try {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(source.textContent);
      return true;
    }
  } catch {
    // Embedded pages may be denied access to the Clipboard API.
  }
  const range = document.createRange();
  range.selectNodeContents(source);
  const selection = window.getSelection();
  if (!selection) return false;
  selection.removeAllRanges();
  selection.addRange(range);
  try {
    if (document.execCommand("copy")) {
      selection.removeAllRanges();
      return true;
    }
  } catch {
    // Leave the text selected so the user can copy it manually.
  }
  return false;
}

for (const button of document.querySelectorAll("[data-copy]")) {
  button.addEventListener("click", async () => {
    const copied = await copyText(document.getElementById(button.dataset.copy));
    status.textContent = copied ? translations.copied : translations.copySelected;
    if (!copied) return;
    clearTimeout(copyTimers.get(button));
    button.dataset.copied = "";
    button.textContent = translations.copied;
    copyTimers.set(button, setTimeout(() => {
      delete button.dataset.copied;
      button.textContent = translations.copy;
    }, 1800));
  });
}
