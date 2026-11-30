const modelGrid = document.querySelector(".model-grid");
for (const [familyIndex, [family, models]] of exampleModelFamilies.entries()) {
  const card = document.createElement("div");
  card.className = "model-family";
  card.setAttribute("role", "group");
  const title = document.createElement("h3");
  title.id = "model-family-" + familyIndex;
  title.dir = "ltr";
  title.textContent = family;
  if (family === "Doubao") title.dataset.text = "doubao";
  card.setAttribute("aria-labelledby", title.id);
  card.append(title);
  for (const [modelIndex, model] of models.entries()) {
    const label = document.createElement("label");
    label.className = "model-option";
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "sample-model";
    input.value = model;
    input.defaultChecked = familyIndex === 0 && modelIndex === 0;
    const code = document.createElement("code");
    code.dir = "ltr";
    code.textContent = model;
    label.append(input, code);
    card.append(label);
  }
  modelGrid.append(card);
}

const textElements = document.querySelectorAll("[data-text]");
const labelElements = document.querySelectorAll("[data-label]");
const status = document.getElementById("status");
const copyTimers = new WeakMap();
let translations;

function applyLanguage(language) {
  const next = homeTranslations[language];
  if (translations === next) return;
  translations = next;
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
const message = { role: "user", content: "Hello!" };
const requests = {
  chat: {
    path: "/chat/completions",
    headers: { Authorization: "Bearer $NEW_API_KEY" },
    payload: { messages: [message] },
  },
  messages: {
    path: "/messages",
    headers: { "x-api-key": "$NEW_API_KEY", "anthropic-version": "2023-06-01" },
    payload: { max_tokens: 256, messages: [message] },
  },
  models: {
    path: "/models",
    headers: { Authorization: "Bearer $NEW_API_KEY" },
  },
};

function renderCurl(request) {
  const rows = ["curl " + baseUrl + request.path];
  for (const [key, value] of Object.entries(request.headers)) {
    rows.push('  -H "' + key + ": " + value + '"');
  }
  if (request.payload) {
    rows.push('  -H "Content-Type: application/json"');
    rows.push("  -d '" + JSON.stringify(request.payload, null, 2) + "'");
  }
  return rows.join(" \\\n");
}

function headerValue(value, keyVariable) {
  const placeholder = "$NEW_API_KEY";
  if (!value.endsWith(placeholder)) return JSON.stringify(value);
  const prefix = value.slice(0, -placeholder.length);
  return prefix ? JSON.stringify(prefix) + " + " + keyVariable : keyVariable;
}

function renderPython(request) {
  const method = request.payload ? "post" : "get";
  const headers = Object.entries(request.headers).map(([key, value]) =>
    "    " + JSON.stringify(key) + ": " + headerValue(value, "api_key") + ","
  );
  const rows = [
    "# pip install requests",
    "import os",
    "import requests",
    "",
    'api_key = os.environ["NEW_API_KEY"]',
    "headers = {",
    ...headers,
    "}",
    "",
  ];
  if (request.payload) {
    rows.push("payload = " + JSON.stringify(request.payload, null, 4), "");
  }
  const argumentsList = ['"' + baseUrl + request.path + '"', "headers=headers", "timeout=30"];
  if (request.payload) argumentsList.push("json=payload");
  rows.push("response = requests." + method + "(", "    " + argumentsList.join(",\n    "), ")");
  rows.push("response.raise_for_status()", "print(response.json())");
  return rows.join("\n");
}

function renderNode(request) {
  const headers = { ...request.headers };
  if (request.payload) headers["Content-Type"] = "application/json";
  const rows = [
    'const apiKey = process.env.NEW_API_KEY;',
    'const response = await fetch("' + baseUrl + request.path + '", {',
    '  method: "' + (request.payload ? "POST" : "GET") + '",',
    "  headers: {",
    ...Object.entries(headers).map(([key, value]) =>
      "    " + JSON.stringify(key) + ": " +
      headerValue(value, "apiKey") + ","
    ),
    "  },",
  ];
  if (request.payload) {
    rows.push("  body: JSON.stringify(" + JSON.stringify(request.payload, null, 2).replaceAll("\n", "\n  ") + "),");
  }
  rows.push("});", "if (!response.ok) throw new Error(await response.text());", "console.log(await response.json());");
  return rows.join("\n");
}

document.getElementById("endpoint").textContent = baseUrl;
const exampleCode = document.getElementById("example");
const examplePanel = document.getElementById("example-panel");
const tabList = document.querySelector(".tabs");
const tabs = [...tabList.querySelectorAll("[role=tab]")];
const modelPicker = document.querySelector(".model-picker");
const requestOptions = [...document.querySelectorAll("[data-request]")];
const renderers = { curl: renderCurl, python: renderPython, node: renderNode };
let requestType = "chat";
let activeTab = tabs[0];

function renderExample() {
  const request = requests[requestType];
  const model = modelPicker.querySelector("input:checked").value;
  const example = request.payload
    ? { ...request, payload: { model, ...request.payload } }
    : request;
  const code = renderers[activeTab.dataset.example](example);
  const fragment = document.createDocumentFragment();
  const tokens = /"(?:\\.|[^"\\])*"|'[^'\n]*'|^#.*$/gm;
  let offset = 0;
  for (const match of code.matchAll(tokens)) {
    fragment.append(code.slice(offset, match.index));
    const token = document.createElement("span");
    token.className = match[0].startsWith("#") ? "code-comment" : "code-string";
    token.textContent = match[0];
    fragment.append(token);
    offset = match.index + match[0].length;
  }
  fragment.append(code.slice(offset));
  exampleCode.replaceChildren(fragment);
  exampleCode.parentElement.scrollLeft = 0;
}

function selectExample(tab) {
  activeTab = tab;
  for (const candidate of tabs) {
    candidate.setAttribute("aria-selected", String(candidate === tab));
    candidate.tabIndex = candidate === tab ? 0 : -1;
  }
  examplePanel.setAttribute("aria-labelledby", tab.id);
  renderExample();
}

modelPicker.addEventListener("change", renderExample);
for (const option of requestOptions) {
  option.addEventListener("click", () => {
    requestType = option.dataset.request;
    for (const candidate of requestOptions) {
      candidate.setAttribute("aria-pressed", String(candidate === option));
    }
    renderExample();
  });
}
selectExample(activeTab);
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
