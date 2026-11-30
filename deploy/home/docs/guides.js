// Every locale follows the chapter and section order below. A page contains
// its title, lead, and a list of [section title, section body] pairs.
const guideChapters = [
  ["onboarding", ["access", "workflow"]],
  ["quickstart", ["key", "base-url", "first-request"]],
  ["authentication", ["bearer", "anthropic-key"]],
  ["examples", ["curl", "python", "node"]],
  ["models", ["families", "list-models"]],
  ["billing", ["rates", "usage"]],
  ["errors", ["status", "request-id"]],
  ["faq", ["change-model", "use-sdk", "no-models"]],
];

const guideLocales = {
  "zh-CN": {
    ui: ["汇境智能 API 文档", "搜索文档", "没有找到匹配的章节。", "文档目录", "本页目录", "开始接入", "参考", "帮助", "上一篇", "下一篇"],
    pages: [
      ["接入指引", "用本站 API 密钥，从模型选择走到第一条请求。", [
        ["账号与权限", "登录控制台，创建用于调用 API 的密钥。请在模型广场确认所需型号已开放，并确认账号和密钥都具备调用权限。"],
        ["接入步骤", "选择模型 ID，按协议配置基础地址和认证方式，再发送一条简短的测试请求。验证响应后，可在控制台核对请求记录和用量。"],
      ]],
      ["快速开始", "准备 API 密钥、设置基础地址，然后发出第一个请求。", [
        ["创建 API 密钥", "在控制台的 API 密钥页面创建密钥。把密钥保存到服务端的 NEW_API_KEY 环境变量中。示例中的占位值需要换成实际值。"],
        ["设置基础地址", "OpenAI 兼容 SDK 使用下方地址。SDK 会附加接口路径，Base URL 中的 /v1 保留一次即可。"],
        ["发送第一条请求", "将 YOUR_MODEL_ID 换成模型广场中已开通的模型 ID，再运行示例。成功后检查响应中的 choices 和 usage 字段是否存在。"],
      ]],
      ["认证方式", "用控制台生成的 API 密钥认证，认证头取决于所用协议。", [
        ["OpenAI 兼容接口", "在 Authorization 头中填写 Bearer 空格加你的密钥。此方式也用于获取模型列表。"],
        ["Anthropic 消息接口", "调用 /v1/messages 时使用 x-api-key，并发送 anthropic-version 请求头。请确认所用渠道支持该协议。"],
      ]],
      ["调用示例", "所有示例使用本站地址。先设置 NEW_API_KEY，再把 YOUR_MODEL_ID 替换为实际开通的模型。", [
        ["cURL", "直接发送 JSON 请求，适合检查请求地址、认证和响应。"],
        ["Python", "安装 OpenAI Python SDK，再用本站 Base URL 初始化客户端。"],
        ["Node.js", "安装 OpenAI JavaScript SDK，在服务端或 Node.js 脚本中读取密钥并发起请求。"],
      ]],
      ["模型列表", "模型广场显示本站已开放的型号与价格。模型能否调用也取决于渠道、账号分组和密钥权限。", [
        ["首页展示系列", "首页示例涵盖 DeepSeek、GLM、Kimi、豆包和 Qwen。请以模型广场和你的密钥实际可访问的型号为准。"],
        ["用 API 查询可用模型", "用你的密钥请求模型列表，并从返回的 data 项中读取 id。调用时填写完整 ID。"],
      ]],
      ["计费说明", "价格和计费方式取决于所选模型及本站配置。", [
        ["模型价格", "在模型广场查看对应模型的计费方式。按量计费通常依赖输入与输出 token，具体规则和倍率应用于你的账号分组。"],
        ["对账与用量", "在控制台查看余额、用量和调用记录。核对费用时，按请求时间和模型筛选，并检查用量及结算记录。"],
      ]],
      ["错误码", "先查看 HTTP 状态和响应错误详情，再检查密钥、型号、渠道与配额。", [
        ["常见 HTTP 状态", "400：检查请求体、参数和协议。\n401：检查密钥和认证头。\n403：检查访问权限与限制。\n429：查看限流或上游负载提示。\n5xx：查看服务或上游错误详情，可在适当间隔后重试。"],
        ["定位失败请求", "保留发生时间、接口路径、模型 ID、状态码和响应中的请求 ID。共享排查信息时，请移除 API 密钥和业务内容。"],
      ]],
      ["常见问题", "查看关于模型、SDK 和空列表的常见问题。", [
        ["如何更换模型？", "在模型广场确认目标模型可用，然后替换请求中的 model。只有所选型号和接口已在渠道中启用时，才能发起对应调用。"],
        ["能沿用现有 SDK 吗？", "使用 OpenAI 兼容 SDK 时，配置本站 Base URL 和密钥即可开始。请按目标接口检查 SDK 功能和参数是否受支持。"],
        ["为什么没有可用模型？", "检查是否存在已启用的渠道、渠道是否包含所选型号，以及账号分组和 API 密钥是否有权限。"],
      ]],
    ],
  },
  "zh-TW": {
    ui: ["匯境智能 API 文件", "搜尋文件", "找不到符合的章節。", "文件目錄", "本頁目錄", "開始串接", "參考", "說明", "上一篇", "下一篇"],
    pages: [
      ["串接指引", "使用本站 API 金鑰，從選擇模型到送出第一個請求。", [
        ["帳號與權限", "登入控制台，建立呼叫 API 所需的金鑰。請在模型廣場確認所需型號已開放，並確認帳號和金鑰皆有呼叫權限。"],
        ["串接步驟", "選擇模型 ID，依協定設定基礎網址和驗證方式，再送出簡短的測試請求。確認回應後，可在控制台核對請求紀錄與用量。"],
      ]],
      ["快速開始", "準備 API 金鑰、設定基礎網址，然後送出第一個請求。", [
        ["建立 API 金鑰", "在控制台的 API 金鑰頁面建立金鑰，並將金鑰儲存於伺服器端的 NEW_API_KEY 環境變數中。將範例中的預留值換成實際值。"],
        ["設定基礎網址", "相容 OpenAI 的 SDK 使用下方網址。SDK 會附加介面路徑，Base URL 裡的 /v1 保留一次即可。"],
        ["送出第一個請求", "將 YOUR_MODEL_ID 換成模型廣場中已開放的模型 ID，再執行範例。成功後可檢查回應中的 choices 和 usage 欄位。"],
      ]],
      ["驗證方式", "使用控制台產生的 API 金鑰驗證。請求標頭取決於採用的協定。", [
        ["OpenAI 相容介面", "在 Authorization 標頭填入 Bearer、空格及金鑰。查詢模型清單也使用此方式。"],
        ["Anthropic 訊息介面", "呼叫 /v1/messages 時請送出 x-api-key 和 anthropic-version 標頭，並確認所用渠道支援該協定。"],
      ]],
      ["呼叫範例", "以下範例使用本站網址。先設定 NEW_API_KEY，再將 YOUR_MODEL_ID 換成已開放的模型。", [
        ["cURL", "直接送出 JSON 請求，可用來驗證請求網址、驗證方式和回應。"],
        ["Python", "安裝 OpenAI Python SDK，並以本站的 Base URL 初始化用戶端。"],
        ["Node.js", "安裝 OpenAI JavaScript SDK，在伺服器或 Node.js 指令碼中讀取金鑰與送出請求。"],
      ]],
      ["模型清單", "模型廣場會顯示本站開放的型號及價格。呼叫權限也取決於渠道、帳號群組及金鑰。", [
        ["首頁展示系列", "首頁範例包含 DeepSeek、GLM、Kimi、豆包及 Qwen。請以模型廣場及金鑰實際可呼叫的型號為準。"],
        ["透過 API 查詢可用模型", "使用金鑰查詢模型清單，並從回傳的 data 項目讀取 id。呼叫時填寫完整 ID。"],
      ]],
      ["計費說明", "價格和計費方式取決於所選模型及本站設定。", [
        ["模型價格", "在模型廣場查看各模型的計費方式。按量計費通常依輸入和輸出的 token 計算，適用規則和倍率取決於你的帳號群組。"],
        ["對帳與用量", "在控制台查看餘額、用量和呼叫紀錄。對帳時，依請求時間與模型篩選，再確認用量及結算資訊。"],
      ]],
      ["錯誤碼", "先檢查 HTTP 狀態與回應中的錯誤資訊，再確認金鑰、型號、渠道和配額。", [
        ["常見 HTTP 狀態", "400：檢查請求內容、參數和協定。\n401：檢查金鑰與驗證標頭。\n403：檢查存取權限與限制。\n429：確認流量限制或上游負載提示。\n5xx：查看服務或上游錯誤，可適度等待再重試。"],
        ["找出失敗的請求", "保留時間、介面路徑、模型 ID、狀態碼及回應中的請求 ID。分享排查資訊前，請移除 API 金鑰及業務內容。"],
      ]],
      ["常見問題", "查閱模型、SDK 和空白清單的常見問題。", [
        ["如何更換模型？", "在模型廣場確認型號可用後，替換請求中的 model。所選型號與介面須先在渠道中啟用。"],
        ["可以沿用現有 SDK 嗎？", "相容 OpenAI 的 SDK 可配置本站 Base URL 和金鑰。請依目標介面確認 SDK 功能和參數是否受支援。"],
        ["為什麼沒有可用模型？", "確認已有啟用的渠道、渠道包含所選型號，且帳號群組與 API 金鑰均有存取權限。"],
      ]],
    ],
  },
  en: {
    ui: ["Vision Tech API Docs", "Search documentation", "No matching chapters.", "Chapters", "On this page", "Get started", "Reference", "Help", "Previous", "Next"],
    pages: [
      ["Integration guide", "Go from selecting a model to sending your first request through Vision Tech.", [
        ["Account and access", "Sign in to the console and create an API key. Check the model catalog before integrating and confirm your account and key can access the model."],
        ["Integration checklist", "Choose a model ID, set the base URL and authentication for the protocol, then send a short test request. Once you get a response, review the request and usage in the console."],
      ]],
      ["Quickstart", "Create an API key, set the base URL, and send your first request.", [
        ["Create an API key", "Open API Keys in the console. Create a key and set it as the NEW_API_KEY environment variable on your server. Replace the placeholder in the example with your own value."],
        ["Set the base URL", "Use the address below with an OpenAI-compatible SDK. The SDK adds the endpoint path, so include /v1 only once in the base URL."],
        ["Send the first request", "Replace YOUR_MODEL_ID with a model ID enabled in the catalog, then run the example. Inspect the response for choices and usage."],
      ]],
      ["Authentication", "Use a key created in the console. The request header depends on the protocol.", [
        ["OpenAI-compatible API", "Send an Authorization header with Bearer, a space, and your API key. Use the same header to list models."],
        ["Anthropic Messages API", "Send x-api-key and anthropic-version when calling /v1/messages. Check that your channel supports the protocol."],
      ]],
      ["Request examples", "These examples use this site's address. Set NEW_API_KEY and replace YOUR_MODEL_ID with an enabled model.", [
        ["cURL", "Send a JSON request directly to check the URL, authentication, and response."],
        ["Python", "Install the OpenAI Python SDK and initialize the client with this site's base URL."],
        ["Node.js", "Install the OpenAI JavaScript SDK. Read the key from the environment and send the request from a Node.js script or server."],
      ]],
      ["Model list", "The catalog lists enabled models and prices. Access also depends on the channel, your account group, and your API key.", [
        ["Model families in the demos", "Homepage examples cover DeepSeek, GLM, Kimi, Doubao, and Qwen. Check the live catalog and the models your key can access before using an example."],
        ["List models through the API", "Make a request using your API key and read id from each item in data. Pass the full ID in your model request."],
      ]],
      ["Billing", "Rates and billing methods depend on the selected model and the site's configuration.", [
        ["Model pricing", "Check the model catalog for billing details. Usage-based charges typically depend on input and output tokens. The applicable rates can depend on your account group."],
        ["Usage and reconciliation", "Use the console to review balance, usage, and request history. Filter by request time and model when reconciling charges, and check the usage and settlement details."],
      ]],
      ["Error codes", "Start with the HTTP status and response details, then check the API key, model, channel, and limits.", [
        ["Common HTTP statuses", "400: Check the payload, parameters, and protocol.\n401: Check the key and authentication header.\n403: Check access permissions and restrictions.\n429: Check rate limits or upstream load.\n5xx: Review the gateway or upstream error details and retry after an appropriate delay."],
        ["Find a failing request", "Keep the timestamp, endpoint path, model ID, status, and any request ID in the response. Remove API keys and request content before sharing these details."],
      ]],
      ["Frequently asked questions", "Answers to common questions about models, SDKs, and empty model lists.", [
        ["How do I switch models?", "Check the target model in the catalog, then update model in your request. The selected model and API must be enabled on the channel."],
        ["Can I keep my current SDK?", "Configure this site's base URL and your key in an OpenAI-compatible SDK. Check the target endpoint for supported SDK features and parameters."],
        ["Why is my model list empty?", "Check that an enabled channel contains the model and that your account group and API key have access."],
      ]],
    ],
  },
  ar: {
    ui: ["وثائق Vision Tech لواجهات البرمجة", "ابحث في الوثائق", "لم يُعثر على فصول مطابقة.", "فصول الوثائق", "في هذه الصفحة", "البدء", "المرجع", "المساعدة", "السابق", "التالي"],
    pages: [
      ["دليل التكامل", "اختر نموذجًا وأرسل طلبك الأول عبر منصة Vision Tech.", [
        ["الحساب والصلاحيات", "سجّل الدخول إلى لوحة التحكم وأنشئ مفتاح API. راجع دليل النماذج وتأكد من أن حسابك ومفتاحك يتيحان الوصول إلى النموذج المطلوب."],
        ["خطوات التكامل", "اختر معرّف نموذج واضبط العنوان الأساسي والمصادقة حسب البروتوكول، ثم أرسل طلبًا قصيرًا للاختبار. بعد استلام الرد راجع سجل الطلبات والاستخدام في لوحة التحكم."],
      ]],
      ["البدء السريع", "أنشئ مفتاح API واضبط العنوان الأساسي، ثم أرسل طلبك الأول.", [
        ["إنشاء مفتاح API", "افتح قسم مفاتيح API في لوحة التحكم. أنشئ مفتاحًا واحفظه في متغير البيئة NEW_API_KEY على الخادم. استبدل القيمة المخصصة للمثال بقيمتك الحقيقية."],
        ["ضبط العنوان الأساسي", "استخدم العنوان أدناه مع حزمة تطوير متوافقة مع OpenAI. تضيف الحزمة مسار الواجهة تلقائيًا، لذا أضف /v1 إلى العنوان الأساسي مرة واحدة فقط."],
        ["إرسال الطلب الأول", "استبدل YOUR_MODEL_ID بمعرّف نموذج مفعّل في الدليل، ثم نفّذ المثال. بعد النجاح يمكنك مراجعة حقلي choices وusage في الرد."],
      ]],
      ["المصادقة", "استخدم مفتاحًا أنشأته في لوحة التحكم. تختلف ترويسة الطلب حسب البروتوكول.", [
        ["واجهة متوافقة مع OpenAI", "أرسل ترويسة Authorization وفيها Bearer تليها مسافة ثم مفتاح API. تستخدم الترويسة نفسها لعرض قائمة النماذج."],
        ["واجهة رسائل Anthropic", "أرسل ترويستي x-api-key وanthropic-version عند طلب /v1/messages. تأكد من أن القناة تدعم هذا البروتوكول."],
      ]],
      ["أمثلة الطلبات", "تستخدم الأمثلة عنوان هذا الموقع. اضبط NEW_API_KEY واستبدل YOUR_MODEL_ID بمعرّف نموذج مفعّل.", [
        ["cURL", "أرسل طلب JSON مباشرة للتحقق من العنوان والمصادقة والرد."],
        ["Python", "ثبّت حزمة OpenAI للغة Python وهيّئ العميل باستخدام العنوان الأساسي لهذا الموقع."],
        ["Node.js", "ثبّت حزمة OpenAI للغة JavaScript. اقرأ المفتاح من البيئة وأرسل الطلب من خادم أو برنامج Node.js."],
      ]],
      ["قائمة النماذج", "تجد في الدليل النماذج المتاحة وأسعارها. يعتمد الوصول أيضًا على القناة ومجموعة الحساب ومفتاح API.", [
        ["عائلات النماذج في الأمثلة", "تغطي أمثلة الصفحة الرئيسية DeepSeek وGLM وKimi وDoubao وQwen. راجع الدليل والنماذج التي يتيح مفتاحك الوصول إليها قبل تشغيل مثال."],
        ["عرض النماذج عبر API", "أرسل الطلب باستخدام مفتاح API واقرأ الحقل id في كل عنصر من data. استخدم المعرّف الكامل في طلب النموذج."],
      ]],
      ["الفوترة", "تعتمد الأسعار وطريقة الفوترة على النموذج المحدد وإعدادات الموقع.", [
        ["أسعار النماذج", "اطّلع على تفاصيل الفوترة في دليل النماذج. تُحسب التكلفة حسب الاستخدام عادةً بناءً على رموز الإدخال والإخراج، وقد تختلف الأسعار حسب مجموعة الحساب."],
        ["الاستخدام ومراجعة الرسوم", "راجع الرصيد والاستخدام وسجل الطلبات من لوحة التحكم. صفِّ الطلبات حسب الوقت والنموذج وراجع تفاصيل الاستخدام والتسوية عند مطابقة الرسوم."],
      ]],
      ["رموز الأخطاء", "ابدأ بحالة HTTP وتفاصيل الرد، ثم تحقّق من المفتاح والنموذج والقناة والحدود.", [
        ["حالات HTTP الشائعة", "400: راجع محتوى الطلب ومعاملاته والبروتوكول.\n401: تحقّق من المفتاح وترويسة المصادقة.\n403: راجع صلاحيات الوصول والقيود.\n429: راجع حدود المعدل أو حمل المزود.\n5xx: راجع خطأ البوابة أو المزود وأعد المحاولة بعد مدة مناسبة."],
        ["تحديد الطلب الفاشل", "سجّل الوقت ومسار الواجهة ومعرّف النموذج والحالة ومعرّف الطلب إن ظهر في الرد. احذف مفاتيح API ومحتوى الطلب قبل مشاركة هذه البيانات."],
      ]],
      ["الأسئلة الشائعة", "إجابات عن النماذج وحزم التطوير وقوائم النماذج الفارغة.", [
        ["كيف أبدّل النموذج؟", "تحقّق من توفر النموذج في الدليل ثم حدّث حقل model في الطلب. يلزم تفعيل النموذج وواجهة البرمجة في القناة."],
        ["هل يمكنني استخدام حزمة التطوير الحالية؟", "اضبط العنوان الأساسي لهذا الموقع ومفتاحك في حزمة متوافقة مع OpenAI. راجع الواجهة المطلوبة للتأكد من الميزات والمعاملات المدعومة."],
        ["لماذا تظهر قائمة النماذج فارغة؟", "تأكّد من وجود قناة مفعّلة تتضمن النموذج ومن وجود صلاحية الوصول لدى مجموعة حسابك ومفتاح API."],
      ]],
    ],
  },
  ru: {
    ui: ["Документация API Vision Tech", "Поиск по документации", "Подходящих разделов нет.", "Разделы", "На этой странице", "Начало работы", "Справочник", "Помощь", "Назад", "Далее"],
    pages: [
      ["Руководство по подключению", "Выберите модель и отправьте первый запрос через Vision Tech.", [
        ["Аккаунт и доступ", "Войдите в консоль и создайте ключ API. Проверьте модель в каталоге и убедитесь, что она доступна вашему аккаунту и ключу."],
        ["Порядок подключения", "Выберите идентификатор модели, задайте базовый URL и способ аутентификации. Отправьте тестовый запрос, затем проверьте его историю и расход в консоли."],
      ]],
      ["Быстрый старт", "Создайте ключ API, задайте базовый URL и отправьте первый запрос.", [
        ["Создайте ключ API", "Откройте раздел ключей API в консоли и создайте ключ. Сохраните его в переменной окружения NEW_API_KEY на сервере, заменив значение из примера."],
        ["Задайте базовый URL", "Укажите адрес ниже в SDK, совместимом с OpenAI. SDK добавляет путь сам, поэтому /v1 нужен в базовом URL только один раз."],
        ["Отправьте первый запрос", "Подставьте вместо YOUR_MODEL_ID идентификатор включённой модели из каталога и запустите пример. Проверьте в ответе поля choices и usage."],
      ]],
      ["Аутентификация", "Используйте ключ из консоли. Заголовок запроса зависит от протокола.", [
        ["API, совместимый с OpenAI", "Передайте заголовок Authorization со словом Bearer, пробелом и своим ключом. Этот же заголовок используется для списка моделей."],
        ["API сообщений Anthropic", "Для /v1/messages передайте заголовки x-api-key и anthropic-version. Убедитесь, что канал поддерживает этот протокол."],
      ]],
      ["Примеры запросов", "Примеры используют адрес этого сайта. Задайте NEW_API_KEY и замените YOUR_MODEL_ID на доступную модель.", [
        ["cURL", "Отправьте JSON-запрос напрямую, чтобы проверить адрес, аутентификацию и ответ."],
        ["Python", "Установите OpenAI SDK для Python и создайте клиент с базовым URL этого сайта."],
        ["Node.js", "Установите OpenAI SDK для JavaScript. Прочитайте ключ из окружения и отправьте запрос из скрипта Node.js или с сервера."],
      ]],
      ["Список моделей", "Доступные модели и цены указаны в каталоге. Доступ зависит от канала, группы аккаунта и ключа API.", [
        ["Семейства в примерах", "На главной показаны DeepSeek, GLM, Kimi, Doubao и Qwen. Перед запуском примера проверьте каталог и доступные вашему ключу модели."],
        ["Список моделей через API", "Выполните запрос с ключом API и прочитайте id в элементах data. Указывайте полный идентификатор в запросах."],
      ]],
      ["Оплата", "Цены и способ расчёта зависят от модели и настроек сайта.", [
        ["Цены на модели", "Посмотрите правила расчёта в каталоге. При оплате по использованию обычно учитываются входные и выходные токены. Тарифы могут зависеть от группы аккаунта."],
        ["Расход и сверка", "Проверяйте баланс, расход и историю запросов в консоли. Для сверки отфильтруйте записи по времени и модели и проверьте сведения о расчёте."],
      ]],
      ["Коды ошибок", "Начните с кода HTTP и описания ошибки. Затем проверьте ключ, модель, канал и ограничения.", [
        ["Частые состояния HTTP", "400: Проверьте тело, параметры и протокол.\n401: Проверьте ключ и заголовок аутентификации.\n403: Проверьте права и ограничения.\n429: Проверьте лимиты частоты или нагрузку провайдера.\n5xx: Изучите ошибку шлюза или провайдера, затем повторите запрос с задержкой."],
        ["Поиск неудачного запроса", "Сохраните время, путь API, идентификатор модели, код и идентификатор запроса из ответа. Удалите ключи и содержимое запроса перед отправкой этих сведений."],
      ]],
      ["Частые вопросы", "Ответы о моделях, SDK и пустом списке моделей.", [
        ["Как сменить модель?", "Найдите нужную модель в каталоге и измените model в запросе. Модель и интерфейс должны быть включены в канале."],
        ["Можно использовать текущий SDK?", "Укажите базовый URL и ключ в SDK, совместимом с OpenAI. Проверьте поддерживаемые функции и параметры для нужного интерфейса."],
        ["Почему список моделей пуст?", "Проверьте, что модель добавлена в активный канал, а группа аккаунта и ключ API имеют к ней доступ."],
      ]],
    ],
  },
  fr: {
    ui: ["Documentation API Vision Tech", "Rechercher dans la documentation", "Aucun chapitre ne correspond.", "Chapitres", "Sur cette page", "Démarrage", "Référence", "Aide", "Précédent", "Suivant"],
    pages: [
      ["Guide d’intégration", "Choisissez un modèle et envoyez votre première requête via Vision Tech.", [
        ["Compte et accès", "Connectez-vous à la console et créez une clé API. Consultez le catalogue et vérifiez que votre compte et votre clé ont accès au modèle."],
        ["Étapes d’intégration", "Choisissez un identifiant de modèle, configurez l’URL de base et l’authentification, puis envoyez une courte requête de test. Consultez ensuite l’historique et l’utilisation dans la console."],
      ]],
      ["Démarrage rapide", "Créez une clé API, configurez l’URL de base et envoyez votre première requête.", [
        ["Créer une clé API", "Ouvrez la rubrique des clés API dans la console. Créez une clé et placez-la dans la variable d’environnement NEW_API_KEY sur votre serveur. Remplacez la valeur d’exemple par la vôtre."],
        ["Configurer l’URL de base", "Utilisez l’adresse ci-dessous dans un SDK compatible avec OpenAI. Le SDK ajoute le chemin de l’API, donc /v1 ne doit figurer qu’une seule fois dans l’URL de base."],
        ["Envoyer la première requête", "Remplacez YOUR_MODEL_ID par l’identifiant d’un modèle activé dans le catalogue. Exécutez l’exemple et vérifiez les champs choices et usage de la réponse."],
      ]],
      ["Authentification", "Utilisez une clé créée dans la console. L’en-tête dépend du protocole.", [
        ["API compatible avec OpenAI", "Envoyez un en-tête Authorization contenant Bearer, une espace et votre clé. Utilisez le même en-tête pour lister les modèles."],
        ["API Messages d’Anthropic", "Pour /v1/messages, envoyez les en-têtes x-api-key et anthropic-version. Vérifiez que le canal accepte ce protocole."],
      ]],
      ["Exemples de requêtes", "Les exemples utilisent l’adresse de ce site. Définissez NEW_API_KEY et remplacez YOUR_MODEL_ID par un modèle activé.", [
        ["cURL", "Envoyez directement une requête JSON et vérifiez l’adresse, l’authentification et la réponse."],
        ["Python", "Installez le SDK OpenAI pour Python et initialisez le client avec l’URL de base de ce site."],
        ["Node.js", "Installez le SDK OpenAI pour JavaScript. Lisez la clé dans l’environnement et envoyez la requête depuis un serveur ou un script Node.js."],
      ]],
      ["Liste des modèles", "Le catalogue affiche les modèles actifs et les tarifs. L’accès dépend du canal, du groupe de compte et de la clé API.", [
        ["Familles de modèles des exemples", "Les exemples de la page d’accueil couvrent DeepSeek, GLM, Kimi, Doubao et Qwen. Vérifiez le catalogue et l’accès de votre clé avant de lancer un exemple."],
        ["Lister les modèles via l’API", "Utilisez votre clé API et lisez id dans chaque élément de data. Indiquez l’identifiant complet dans vos requêtes."],
      ]],
      ["Facturation", "Les tarifs et le mode de facturation dépendent du modèle et de la configuration du site.", [
        ["Tarifs des modèles", "Consultez le catalogue pour les règles de facturation. Le calcul à l’usage dépend généralement des jetons en entrée et en sortie. Les tarifs peuvent varier selon le groupe de compte."],
        ["Suivi et rapprochement", "Consultez le solde, la consommation et l’historique dans la console. Pour vérifier les frais, filtrez les requêtes par date et modèle et consultez les détails du calcul."],
      ]],
      ["Codes d’erreur", "Consultez le statut HTTP et le détail de la réponse. Vérifiez ensuite la clé, le modèle, le canal et les limites.", [
        ["Statuts HTTP courants", "400 : vérifiez le corps, les paramètres et le protocole.\n401 : vérifiez la clé et l’en-tête.\n403 : vérifiez les autorisations.\n429 : vérifiez la limite de débit ou la charge du fournisseur.\n5xx : examinez l’erreur de la passerelle ou du fournisseur avant de réessayer après un délai."],
        ["Identifier une requête en échec", "Conservez l’heure, le chemin, le modèle, le statut et l’identifiant de requête de la réponse, s’il existe. Retirez les clés et le contenu avant tout partage."],
      ]],
      ["Questions fréquentes", "Réponses sur les modèles, les SDK et les listes de modèles vides.", [
        ["Comment changer de modèle ?", "Vérifiez le modèle dans le catalogue, puis modifiez model dans votre requête. Le modèle et l’API doivent être activés sur le canal."],
        ["Puis-je garder mon SDK ?", "Configurez l’URL de base et votre clé dans un SDK compatible avec OpenAI. Vérifiez les fonctions et les paramètres pris en charge par l’API choisie."],
        ["Pourquoi la liste est-elle vide ?", "Vérifiez qu’un canal actif contient le modèle et que votre groupe de compte et votre clé API y ont accès."],
      ]],
    ],
  },
  ja: {
    ui: ["Vision Tech API ドキュメント", "ドキュメントを検索", "該当する章がありません。", "章一覧", "このページの目次", "利用開始", "リファレンス", "ヘルプ", "前へ", "次へ"],
    pages: [
      ["接続ガイド", "モデルを選び、Vision Tech で最初のリクエストを送信します。", [
        ["アカウントと権限", "コンソールにログインして API キーを作成します。モデルカタログを確認し、アカウントとキーで対象モデルにアクセスできることを確認してください。"],
        ["接続手順", "モデル ID を選び、プロトコルに合ったベース URL と認証方法を設定します。短いテストリクエストを送信し、コンソールで履歴と使用量を確認します。"],
      ]],
      ["クイックスタート", "API キーを作成し、ベース URL を設定して最初のリクエストを送信します。", [
        ["API キーの作成", "コンソールの API キー画面でキーを作成し、サーバーの環境変数 NEW_API_KEY に設定します。例の値は実際のキーに置き換えてください。"],
        ["ベース URL の設定", "OpenAI 互換 SDK に下記の URL を設定します。SDK がエンドポイントのパスを追加するため、ベース URL 内の /v1 は一つだけにします。"],
        ["最初のリクエストを送信", "YOUR_MODEL_ID をカタログで有効なモデルの ID に置き換えて実行します。応答に choices と usage があるか確認します。"],
      ]],
      ["認証", "コンソールで発行した API キーを使用します。必要なヘッダーはプロトコルによって異なります。", [
        ["OpenAI 互換 API", "Authorization ヘッダーに Bearer、空白、API キーの順で指定します。モデル一覧の取得にも同じヘッダーを使います。"],
        ["Anthropic Messages API", "/v1/messages には x-api-key と anthropic-version を送信します。チャネルがこのプロトコルに対応していることを確認してください。"],
      ]],
      ["リクエスト例", "例ではこのサイトの URL を使用しています。NEW_API_KEY を設定し、YOUR_MODEL_ID を有効なモデルに置き換えます。", [
        ["cURL", "JSON リクエストを直接送信し、URL、認証、応答を確認します。"],
        ["Python", "Python 向け OpenAI SDK をインストールし、このサイトのベース URL でクライアントを初期化します。"],
        ["Node.js", "JavaScript 向け OpenAI SDK をインストールします。環境変数からキーを読み込み、Node.js スクリプトやサーバーから送信します。"],
      ]],
      ["モデル一覧", "カタログで利用可能なモデルと料金を確認できます。アクセスはチャネル、アカウントグループ、API キーによっても異なります。", [
        ["例にあるモデル系列", "ホームページの例には DeepSeek、GLM、Kimi、Doubao、Qwen があります。実行する前に、カタログとキーで利用可能なモデルを確認します。"],
        ["API でモデル一覧を確認", "API キーでリクエストし、data の各要素から id を取得します。モデルの呼び出しには完全な ID を指定します。"],
      ]],
      ["料金と請求", "料金や請求方法はモデルとサイト設定によって異なります。", [
        ["モデル料金", "カタログで請求方式を確認します。従量課金では通常、入力と出力のトークン数が使われます。料金はアカウントグループによって異なることがあります。"],
        ["使用量と照合", "コンソールで残高、使用量、リクエスト履歴を確認できます。照合する際は時刻とモデルで絞り込み、使用量と請求の明細を確認します。"],
      ]],
      ["エラーコード", "HTTP ステータスと応答を確認し、キー、モデル、チャネル、制限を調べます。", [
        ["主な HTTP ステータス", "400: 本文、パラメーター、プロトコルを確認。\n401: キーと認証ヘッダーを確認。\n403: アクセス権と制限を確認。\n429: レート制限や上流の負荷を確認。\n5xx: ゲートウェイや上流のエラー詳細を調べ、必要に応じて時間をおいて再試行。"],
        ["失敗したリクエストの特定", "時刻、パス、モデル ID、ステータス、応答にあるリクエスト ID を控えます。共有前に API キーとリクエスト内容を取り除いてください。"],
      ]],
      ["よくある質問", "モデル、SDK、モデル一覧が空の場合についての回答です。", [
        ["モデルを切り替えるには？", "カタログで対象モデルを確認し、リクエストの model を変更します。対象モデルと API がチャネルで有効である必要があります。"],
        ["現在の SDK を使えますか？", "OpenAI 互換 SDK にこのサイトのベース URL とキーを設定します。利用する API が対応する機能とパラメーターを確認してください。"],
        ["モデル一覧が空の場合は？", "有効なチャネルにモデルが含まれ、アカウントグループと API キーにアクセス権があるか確認してください。"],
      ]],
    ],
  },
  vi: {
    ui: ["Tài liệu API Vision Tech", "Tìm trong tài liệu", "Không tìm thấy chương phù hợp.", "Mục lục", "Trên trang này", "Bắt đầu", "Tham khảo", "Trợ giúp", "Trang trước", "Trang sau"],
    pages: [
      ["Hướng dẫn tích hợp", "Chọn mô hình và gửi yêu cầu đầu tiên qua Vision Tech.", [
        ["Tài khoản và quyền truy cập", "Đăng nhập bảng điều khiển và tạo khóa API. Kiểm tra mô hình trong danh mục và xác nhận tài khoản cùng khóa có quyền truy cập."],
        ["Các bước tích hợp", "Chọn mã mô hình, thiết lập URL cơ sở và cách xác thực rồi gửi một yêu cầu thử. Sau khi nhận phản hồi, kiểm tra lịch sử và mức sử dụng trong bảng điều khiển."],
      ]],
      ["Bắt đầu nhanh", "Tạo khóa API, đặt URL cơ sở và gửi yêu cầu đầu tiên.", [
        ["Tạo khóa API", "Mở trang Khóa API trong bảng điều khiển và tạo khóa. Lưu khóa vào biến môi trường NEW_API_KEY trên máy chủ và thay giá trị mẫu bằng khóa của bạn."],
        ["Đặt URL cơ sở", "Dùng địa chỉ bên dưới với SDK tương thích OpenAI. SDK tự thêm đường dẫn endpoint, vì vậy chỉ đặt /v1 một lần trong URL cơ sở."],
        ["Gửi yêu cầu đầu tiên", "Thay YOUR_MODEL_ID bằng mã mô hình đã bật trong danh mục rồi chạy ví dụ. Kiểm tra trường choices và usage trong phản hồi."],
      ]],
      ["Xác thực", "Sử dụng khóa từ bảng điều khiển. Tiêu đề HTTP phụ thuộc vào giao thức.", [
        ["API tương thích OpenAI", "Gửi tiêu đề Authorization chứa Bearer, một dấu cách và khóa API. Dùng cùng tiêu đề khi lấy danh sách mô hình."],
        ["API Tin nhắn Anthropic", "Gửi x-api-key và anthropic-version khi gọi /v1/messages. Kiểm tra kênh của bạn có hỗ trợ giao thức này."],
      ]],
      ["Ví dụ yêu cầu", "Các ví dụ dùng địa chỉ của trang này. Đặt NEW_API_KEY và thay YOUR_MODEL_ID bằng mô hình đã bật.", [
        ["cURL", "Gửi trực tiếp yêu cầu JSON để kiểm tra địa chỉ, xác thực và phản hồi."],
        ["Python", "Cài SDK OpenAI cho Python rồi khởi tạo ứng dụng khách với URL cơ sở của trang này."],
        ["Node.js", "Cài SDK OpenAI cho JavaScript. Đọc khóa từ môi trường và gửi yêu cầu từ máy chủ hoặc tập lệnh Node.js."],
      ]],
      ["Danh sách mô hình", "Danh mục hiển thị mô hình và giá hiện có. Quyền truy cập còn phụ thuộc vào kênh, nhóm tài khoản và khóa API.", [
        ["Các họ mô hình trong ví dụ", "Ví dụ trên trang chủ gồm DeepSeek, GLM, Kimi, Doubao và Qwen. Kiểm tra danh mục và các mô hình mà khóa truy cập được trước khi chạy ví dụ."],
        ["Lấy danh sách qua API", "Gửi yêu cầu với khóa API và đọc id trong mỗi mục của data. Sử dụng mã đầy đủ khi gửi yêu cầu tới mô hình."],
      ]],
      ["Thanh toán", "Giá và cách tính phí phụ thuộc vào mô hình đã chọn và cấu hình của trang.", [
        ["Giá mô hình", "Xem cách tính phí trong danh mục. Tính phí theo mức sử dụng thường dựa vào token đầu vào và đầu ra. Mức giá có thể phụ thuộc vào nhóm tài khoản."],
        ["Theo dõi và đối soát", "Xem số dư, mức sử dụng và lịch sử yêu cầu trong bảng điều khiển. Để đối soát, lọc theo thời gian và mô hình rồi kiểm tra chi tiết sử dụng và thanh toán."],
      ]],
      ["Mã lỗi", "Đọc trạng thái HTTP và phản hồi lỗi rồi kiểm tra khóa, mô hình, kênh và giới hạn.", [
        ["Trạng thái HTTP thường gặp", "400: Kiểm tra nội dung, tham số và giao thức.\n401: Kiểm tra khóa và tiêu đề xác thực.\n403: Kiểm tra quyền và giới hạn truy cập.\n429: Kiểm tra giới hạn tần suất hoặc tải của nhà cung cấp.\n5xx: Xem chi tiết lỗi và đợi một khoảng phù hợp trước khi thử lại."],
        ["Xác định yêu cầu bị lỗi", "Ghi lại thời điểm, đường dẫn API, mã mô hình, trạng thái và mã yêu cầu nếu có trong phản hồi. Xóa khóa API và nội dung yêu cầu trước khi chia sẻ."],
      ]],
      ["Câu hỏi thường gặp", "Giải đáp về mô hình, SDK và danh sách mô hình trống.", [
        ["Làm sao để đổi mô hình?", "Kiểm tra mô hình trong danh mục rồi đổi trường model của yêu cầu. Mô hình và API phải được bật trên kênh."],
        ["Có dùng tiếp SDK hiện tại được không?", "Cấu hình URL cơ sở và khóa trong SDK tương thích OpenAI. Kiểm tra tính năng và tham số mà API đã chọn hỗ trợ."],
        ["Tại sao danh sách mô hình trống?", "Kiểm tra một kênh đang bật có chứa mô hình và cả nhóm tài khoản lẫn khóa API đều có quyền truy cập."],
      ]],
    ],
  },
};
