const languageKey = "i18nextLng";
const themeKey = "newapi:theme:v1:mode";
const topLinks = document.getElementById("top-links");
const chapterList = document.getElementById("chapter-list");
const outlineLinks = document.getElementById("outline-links");
const chapterLinks = document.getElementById("chapter-links");
const article = document.getElementById("article");
const searchInput = document.getElementById("doc-search");
const searchResults = document.getElementById("search-results");
const chapterToggle = document.getElementById("chapter-toggle");
const copyStatus = document.getElementById("copy-status");
const requested = new URLSearchParams(location.search).get("page");
const pageIndex = Math.max(0, guideChapters.findIndex(([id]) => id === requested));
const baseUrl = location.origin + "/v1";
let language;
let docsCopy;
let siteCopy;

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function prose(text, className) {
  const paragraph = element("p", null, className);
  const technicalTerms = /\/v1(?:\/[a-z-]+)*|\b(?:NEW_API_KEY|YOUR_MODEL_ID|Authorization|Bearer|x-api-key|anthropic-version|Base URL|choices|usage)\b/g;
  let offset = 0;
  for (const match of text.matchAll(technicalTerms)) {
    paragraph.append(text.slice(offset, match.index));
    const term = element("code", match[0]);
    term.dir = "ltr";
    paragraph.append(term);
    offset = match.index + match[0].length;
  }
  paragraph.append(text.slice(offset));
  return paragraph;
}

function link(text, href, className) {
  const anchor = element("a", text, className);
  anchor.href = href;
  return anchor;
}

function pageHref(index, sectionId) {
  const [id] = guideChapters[index];
  const path = index === 0 ? "/docs/" : "/docs/?page=" + id;
  return sectionId ? path + "#" + sectionId : path;
}

function chapterLink(index) {
  const item = link(docsCopy.pages[index][0], pageHref(index));
  if (index === pageIndex) item.setAttribute("aria-current", "page");
  return item;
}

function preference(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

async function copyCode(source) {
  try {
    await navigator.clipboard.writeText(source.textContent);
    return true;
  } catch {
    const selection = window.getSelection();
    if (selection) {
      const range = document.createRange();
      range.selectNodeContents(source);
      selection.removeAllRanges();
      selection.addRange(range);
    }
    return false;
  }
}

function codeBlock(label, text) {
  const block = element("div", null, "doc-code");
  const header = element("div", null, "doc-code-head");
  const copyLabel = siteCopy.copy;
  const button = element("button", copyLabel, "copy");
  button.type = "button";
  const pre = element("pre");
  pre.dir = "ltr";
  pre.tabIndex = 0;
  const code = element("code", text);
  pre.append(code);
  header.append(element("span", label), button);
  block.append(header, pre);
  let timer;
  button.addEventListener("click", async () => {
    const copied = await copyCode(code);
    copyStatus.textContent = copied ? siteCopy.copied : siteCopy.copySelected;
    if (!copied) return;
    button.textContent = siteCopy.copied;
    clearTimeout(timer);
    timer = setTimeout(() => { button.textContent = copyLabel; }, 1800);
  });
  return block;
}

function modelCatalog() {
  const catalog = element("dl", null, "doc-catalog");
  for (const [family, ids] of exampleModelFamilies) {
    const title = element("dt", family === "Doubao" ? siteCopy.doubao : family);
    const models = element("dd");
    for (const id of ids) {
      const model = element("code", id);
      model.dir = "ltr";
      models.append(model);
    }
    catalog.append(title, models);
  }
  return catalog;
}

const bearer = 'Authorization: Bearer $NEW_API_KEY';
const payload = { model: "YOUR_MODEL_ID", messages: [{ role: "user", content: "Hello!" }] };
const curl = [
  'curl -sS "' + baseUrl + '/chat/completions"',
  '-H "' + bearer + '"',
  '-H "Content-Type: application/json"',
  "-d '" + JSON.stringify(payload) + "'",
].join(" \\\n  ");
const anthropic = [
  'curl -sS "' + baseUrl + '/messages"',
  '-H "x-api-key: $NEW_API_KEY"',
  '-H "anthropic-version: 2023-06-01"',
  '-H "Content-Type: application/json"',
  "-d '" + JSON.stringify({ ...payload, max_tokens: 256 }) + "'",
].join(" \\\n  ");
const listModels = 'curl -sS "' + baseUrl + '/models" \\\n  -H "' + bearer + '"';

const python = [
  "# python -m pip install openai",
  "import os",
  "from openai import OpenAI",
  "",
  "client = OpenAI(",
  '    base_url="' + baseUrl + '",',
  '    api_key=os.environ["NEW_API_KEY"],',
  ")",
  "response = client.chat.completions.create(",
  '    model="YOUR_MODEL_ID",',
  '    messages=[{"role": "user", "content": "Hello!"}],',
  ")",
  "print(response.choices[0].message.content)",
].join("\n");
const node = [
  "// npm install openai",
  'import OpenAI from "openai";',
  "",
  "const client = new OpenAI({",
  '  baseURL: "' + baseUrl + '",',
  "  apiKey: process.env.NEW_API_KEY,",
  "});",
  "const response = await client.chat.completions.create({",
  '  model: "YOUR_MODEL_ID",',
  '  messages: [{ role: "user", content: "Hello!" }],',
  "});",
  "console.log(response.choices[0].message.content);",
].join("\n");

const codes = {
  key: ["Shell", 'export NEW_API_KEY="YOUR_API_KEY"'],
  "base-url": ["Base URL", baseUrl],
  "first-request": ["cURL", curl],
  bearer: ["HTTP", bearer],
  "anthropic-key": ["cURL", anthropic],
  curl: ["cURL", curl],
  python: ["Python", python],
  node: ["Node.js", node],
  "list-models": ["cURL", listModels],
};
const chapterGroups = [[0, 1, 2, 3], [4, 5, 6], [7]];

function renderSearch() {
  const query = searchInput.value.trim().normalize("NFKC").toLocaleLowerCase();
  searchResults.replaceChildren();
  searchResults.hidden = !query;
  if (!query) return;

  const terms = query.split(/\s+/);
  docsCopy.pages.forEach(([title, intro, sections], index) => {
    const catalog = index === 4 ? exampleModelFamilies.flat(2).join(" ") : "";
    const text = [title, intro, catalog, ...sections.flat()].join(" ").normalize("NFKC").toLocaleLowerCase();
    if (!terms.every((term) => text.includes(term))) return;
    const sectionIndex = sections.findIndex((section) => {
      const text = section.join(" ").normalize("NFKC").toLocaleLowerCase();
      return terms.every((term) => text.includes(term));
    });
    const sectionId = guideChapters[index][1][sectionIndex];
    const result = link(title, pageHref(index, sectionId));
    if (sectionId) result.append(element("small", sections[sectionIndex][0]));
    searchResults.append(result);
  });
  if (!searchResults.children.length) searchResults.append(element("p", docsCopy.ui[2]));
}

function renderPage() {
  const [title, search, , chapters, outline, start, reference, help, previous, next] = docsCopy.ui;
  const [pageTitle, intro, sections] = docsCopy.pages[pageIndex];
  const sectionIds = guideChapters[pageIndex][1];
  document.title = pageTitle + " · " + title;
  document.querySelector('meta[name="description"]').content = intro;
  document.getElementById("docs-title").textContent = title;
  document.getElementById("skip").textContent = siteCopy.skipToContent;
  document.getElementById("console-link").textContent = siteCopy.console;
  document.getElementById("search-label").textContent = search;
  searchInput.placeholder = search;
  chapterToggle.textContent = chapters;
  document.getElementById("outline-title").textContent = outline;
  chapterLinks.setAttribute("aria-label", chapters);
  chapterList.setAttribute("aria-label", chapters);
  topLinks.setAttribute("aria-label", title);
  topLinks.replaceChildren(...[1, 4, 5, 7].map(chapterLink));

  chapterList.replaceChildren();
  for (const [index, group] of chapterGroups.entries()) {
    const area = element("section", null, "chapter-group");
    const list = element("ul", null, "link-list");
    for (const number of group) {
      const item = element("li");
      item.append(chapterLink(number));
      list.append(item);
    }
    area.append(element("h2", [start, reference, help][index]), list);
    chapterList.append(area);
  }

  article.replaceChildren(element("h1", pageTitle), prose(intro, "docs-lead"));
  outlineLinks.replaceChildren();
  for (const [index, [heading, text]] of sections.entries()) {
    const id = sectionIds[index];
    const section = element("section", null, "doc-section");
    section.id = id;
    section.append(element("h2", heading), prose(text));
    if (id === "families") {
      section.append(modelCatalog(), link(siteCopy.models, "/pricing", "text-link"));
    }
    if (codes[id]) section.append(codeBlock(...codes[id]));
    if (id === "access") section.append(link(siteCopy.console, "/dashboard", "text-link"));
    if (id === "workflow") section.append(link(docsCopy.pages[1][0], pageHref(1), "text-link"));
    article.append(section);
    outlineLinks.append(link(heading, "#" + id));
  }

  chapterLinks.replaceChildren();
  for (const [index, label, rel] of [[pageIndex - 1, previous, "prev"], [pageIndex + 1, next, "next"]]) {
    if (!docsCopy.pages[index]) continue;
    const item = link(null, pageHref(index));
    item.rel = rel;
    item.append(element("small", label), element("span", docsCopy.pages[index][0]));
    chapterLinks.append(item);
  }
  renderSearch();
}

function syncPreferences() {
  const theme = preference(themeKey);
  if (theme === "dark" || theme === "light") {
    document.documentElement.dataset.parentTheme = theme;
  } else {
    delete document.documentElement.dataset.parentTheme;
  }
  const stored = preference(languageKey);
  const next = stored
    ? (supportedLanguage(stored) || "en")
    : (navigator.languages.map(supportedLanguage).find(Boolean) || "en");
  if (language === next) return;
  language = next;
  docsCopy = guideLocales[language];
  siteCopy = homeTranslations[language];
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  renderPage();
}

document.getElementById("search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const firstResult = searchResults.querySelector("a");
  if (firstResult) location.assign(firstResult.href);
});
searchInput.addEventListener("input", renderSearch);
searchInput.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  searchInput.value = "";
  renderSearch();
});
chapterToggle.addEventListener("click", () => {
  const expanded = chapterToggle.getAttribute("aria-expanded") === "true";
  chapterToggle.setAttribute("aria-expanded", String(!expanded));
});
window.addEventListener("storage", (event) => {
  if (event.key === languageKey || event.key === themeKey || event.key === null) syncPreferences();
});

syncPreferences();
const targetId = location.hash.slice(1);
if (targetId && targetId !== "content") document.getElementById(targetId)?.scrollIntoView();
