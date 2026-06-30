let API_BASE_URL = "http://127.0.0.1:8000";
let APP_CONFIG = {
  chartSettings: {
    ayanamsa: "lahiri",
    houseSystem: "whole_sign"
  },
  transitSettings: {
    timezone: "Asia/Kolkata"
  }
};
const SESSION_KEY = "vedicAstrology.session";
const LANG_KEY = "vedicAstrology.language";
const LANGUAGE_FILES = {
  hi: "./lang/hindi.ini",
  mr: "./lang/marathi.ini"
};
let activeDictionary = {};

const translations = {
  en: {
    appName: "Vedic Astrology",
    heroTitle: "Your astrology workspace",
    heroText: "Manage clients, create kundalis, save city preferences, and keep every chart workflow close at hand.",
    loginTitle: "Login",
    signupTitle: "Create account",
    email: "Email ID",
    password: "Password",
    name: "Name",
    surname: "Surname",
    login: "Login",
    signup: "Sign Up",
    loggingIn: "Validating...",
    signingUp: "Creating...",
    noAccount: "New user?",
    haveAccount: "Already registered?",
    loginFailed: "Invalid email or password.",
    loginError: "Unable to login. Please check API/server.",
    signupDone: "Account created. Please login now.",
    dashboard: "Dashboard",
    welcome: "Welcome",
    logout: "Logout",
    createKundali: "Create Kundali",
    viewKundali: "View Kundali",
    cityPreferences: "Save City Preferences",
    viewClients: "View Clients",
    chartTools: "Chart Tools",
    compatibility: "Compatibility",
    dashboardIntro: "Choose a workflow to begin.",
    totalKundalis: "Kundalis",
    savedCities: "Saved Cities",
    clients: "Clients",
    language: "Language",
    createText: "Capture birth details and generate a kundali using your astrology API.",
    viewText: "Search and review saved kundalis for the logged-in user.",
    cityText: "Save commonly used country, state, and city preferences.",
    clientsText: "View and manage client records connected with this account.",
    toolsText: "Open chart analysis, dashas, yogas, strengths, panchanga, and transit tools.",
    compatibilityText: "Compare two birth profiles using the compatibility endpoints.",
    comingSoon: "This route is ready. We can connect the detailed API form in the next step.",
    save: "Save"
  },
  hi: {
    appName: "वैदिक ज्योतिष",
    heroTitle: "आपका ज्योतिष कार्यक्षेत्र",
    heroText: "क्लाइंट संभालें, कुंडली बनाएं, शहर प्राथमिकताएं सेव करें और चार्ट कार्यों को आसानी से चलाएं।",
    loginTitle: "लॉगिन",
    signupTitle: "खाता बनाएं",
    email: "ईमेल आईडी",
    password: "पासवर्ड",
    name: "नाम",
    surname: "उपनाम",
    login: "लॉगिन",
    signup: "साइन अप",
    loggingIn: "जांच हो रही है...",
    signingUp: "बन रहा है...",
    noAccount: "नए यूजर?",
    haveAccount: "पहले से पंजीकृत?",
    loginFailed: "ईमेल या पासवर्ड गलत है।",
    loginError: "लॉगिन नहीं हो पाया। API/server जांचें।",
    signupDone: "खाता बन गया। अब लॉगिन करें।",
    dashboard: "डैशबोर्ड",
    welcome: "स्वागत है",
    logout: "लॉगआउट",
    createKundali: "कुंडली बनाएं",
    viewKundali: "कुंडली देखें",
    cityPreferences: "शहर प्राथमिकताएं सेव करें",
    viewClients: "क्लाइंट देखें",
    chartTools: "चार्ट टूल्स",
    compatibility: "मिलान",
    dashboardIntro: "शुरू करने के लिए कोई कार्य चुनें।",
    totalKundalis: "कुंडली",
    savedCities: "सेव शहर",
    clients: "क्लाइंट",
    language: "भाषा",
    createText: "जन्म विवरण भरें और astrology API से कुंडली बनाएं।",
    viewText: "लॉगिन यूजर की सेव कुंडलियां खोजें और देखें।",
    cityText: "बार-बार उपयोग होने वाले देश, राज्य और शहर सेव करें।",
    clientsText: "इस खाते से जुड़े क्लाइंट रिकॉर्ड देखें और संभालें।",
    toolsText: "चार्ट विश्लेषण, दशा, योग, बल, पंचांग और ट्रांजिट टूल्स खोलें।",
    compatibilityText: "दो जन्म प्रोफाइल की compatibility endpoints से तुलना करें।",
    comingSoon: "यह route तैयार है। अगले step में detailed API form जोड़ सकते हैं।",
    save: "सेव"
  },
  mr: {
    appName: "वैदिक ज्योतिष",
    heroTitle: "तुमचे ज्योतिष कार्यक्षेत्र",
    heroText: "क्लायंट सांभाळा, कुंडली तयार करा, शहर पसंती सेव करा आणि चार्ट workflow सहज वापरा.",
    loginTitle: "लॉगिन",
    signupTitle: "खाते तयार करा",
    email: "ईमेल आयडी",
    password: "पासवर्ड",
    name: "नाव",
    surname: "आडनाव",
    login: "लॉगिन",
    signup: "साइन अप",
    loggingIn: "तपासत आहे...",
    signingUp: "तयार होत आहे...",
    noAccount: "नवीन वापरकर्ता?",
    haveAccount: "आधीच नोंदणी केली आहे?",
    loginFailed: "ईमेल किंवा पासवर्ड चुकीचा आहे.",
    loginError: "लॉगिन झाले नाही. API/server तपासा.",
    signupDone: "खाते तयार झाले. आता लॉगिन करा.",
    dashboard: "डॅशबोर्ड",
    welcome: "स्वागत आहे",
    logout: "लॉगआउट",
    createKundali: "कुंडली तयार करा",
    viewKundali: "कुंडली पहा",
    cityPreferences: "शहर पसंती सेव करा",
    viewClients: "क्लायंट पहा",
    chartTools: "चार्ट टूल्स",
    compatibility: "जुळणी",
    dashboardIntro: "सुरू करण्यासाठी workflow निवडा.",
    totalKundalis: "कुंडली",
    savedCities: "सेव शहर",
    clients: "क्लायंट",
    language: "भाषा",
    createText: "जन्म तपशील भरा आणि astrology API वापरून कुंडली तयार करा.",
    viewText: "लॉगिन वापरकर्त्याच्या सेव कुंडल्या शोधा आणि पहा.",
    cityText: "नेहमी वापरले जाणारे देश, राज्य आणि शहर सेव करा.",
    clientsText: "या खात्याशी जोडलेले क्लायंट records पहा आणि सांभाळा.",
    toolsText: "चार्ट analysis, दशा, योग, बल, पंचांग आणि transit tools उघडा.",
    compatibilityText: "दोन जन्म profiles compatibility endpoints वापरून compare करा.",
    comingSoon: "हा route तयार आहे. पुढच्या step मध्ये detailed API form जोडू शकतो.",
    save: "सेव"
  }
};

const routes = [
  { path: "dashboard", key: "dashboard", icon: "⌂", color: "" },
  { path: "create-kundali", key: "createKundali", icon: "+", color: "gold", text: "createText" },
  { path: "view-kundali", key: "viewKundali", icon: "☷", color: "green", text: "viewText" },
  { path: "city-preferences", key: "cityPreferences", icon: "⌖", color: "blue", text: "cityText" },
  { path: "clients", key: "viewClients", icon: "◉", color: "", text: "clientsText" },
  { path: "chart-tools", key: "chartTools", icon: "◎", color: "gold", text: "toolsText" },
  { path: "compatibility", key: "compatibility", icon: "♡", color: "green", text: "compatibilityText" }
];

const hiddenRoutes = [
  { path: "kundali-chart", key: "viewKundali" }
];

const topNavRoutes = [
  { path: "dashboard", label: "Home" }
];

const planets = [
  "Sun",
  "Moon",
  "Mars",
  "Mercury",
  "Jupiter",
  "Venus",
  "Saturn",
  "Rahu",
  "Ketu"
];

const monthOptions = [
  { value: "01", label: "Jan" },
  { value: "02", label: "Feb" },
  { value: "03", label: "Mar" },
  { value: "04", label: "Apr" },
  { value: "05", label: "May" },
  { value: "06", label: "Jun" },
  { value: "07", label: "Jul" },
  { value: "08", label: "Aug" },
  { value: "09", label: "Sep" },
  { value: "10", label: "Oct" },
  { value: "11", label: "Nov" },
  { value: "12", label: "Dec" }
];

const timezoneOptions = [
  "Asia/Kolkata",
  "Asia/Dubai",
  "Asia/Singapore",
  "Asia/Kathmandu",
  "Asia/Dhaka",
  "Asia/Karachi",
  "Europe/London",
  "America/New_York",
  "America/Chicago",
  "America/Los_Angeles",
  "Australia/Sydney",
  "UTC"
];

const divisionalChartCatalog = [
  { key: "D1", label: "D1 Rashi" },
  { key: "D2", label: "D2 Hora" },
  { key: "D3", label: "D3 Drekkana" },
  { key: "D4", label: "D4 Chaturthamsa" },
  { key: "D7", label: "D7 Saptamsa" },
  { key: "D9", label: "D9 Navamsa" },
  { key: "D10", label: "D10 Dashamsa" },
  { key: "D12", label: "D12 Dwadashamsa" },
  { key: "D16", label: "D16 Shodashamsa" },
  { key: "D20", label: "D20 Vimshamsa" },
  { key: "D24", label: "D24 Chaturvimshamsa" },
  { key: "D27", label: "D27 Bhamsa" },
  { key: "D30", label: "D30 Trimsamsa" },
  { key: "D40", label: "D40 Khavedamsa" },
  { key: "D45", label: "D45 Akshavedamsa" },
  { key: "D60", label: "D60 Shashtiamsa" }
];

let state = {
  mode: "login",
  language: localStorage.getItem(LANG_KEY) || "en",
  session: getSession(),
  cityPreference: {
    countries: [],
    states: [],
    cities: [],
    selected: {
      country: "",
      state: "",
      city: "",
      latitude: "",
      longitude: ""
    },
    loading: "",
    message: "",
    ok: false,
    returnToKundali: false
  },
  kundali: {
    preferences: [],
    preferencesLoaded: false,
    items: [],
    editing: null,
    selectedPlaceKey: "",
    searchQuery: "",
    searched: false,
    listLoaded: false,
    page: 1,
    pageSize: 25,
    loading: "",
    message: "",
    ok: false
  },
  chart: {
    kundali: null,
    data: null,
    padas: [],
    specialLagnas: [],
    karakas: [],
    karakamshaLagna: null,
    upagrahas: [],
    sthanBal: [],
    kalaBal: [],
    cheshtaBal: [],
    transit: null,
    transitLoading: false,
    transitMessage: "",
    transitInstant: "",
    selectedTransitPlanet: "all",
    activeView: "chart",
    selectedDivisionalChart: "D1",
    rotateLagna: "1",
    activeJaiminiDetail: "padas",
    activeShadbalDetail: "sthana_bala",
    loading: false,
    message: ""
  },
  planetsOpen: false
};

function t(key) {
  const englishText = translations.en[key] || key;
  return activeDictionary[englishText] || englishText;
}

function parseIniDictionary(text) {
  return text.split(/\r?\n/).reduce((dictionary, line) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#") || trimmed.startsWith(";")) return dictionary;
    const separatorIndex = trimmed.indexOf("=");
    if (separatorIndex <= 0) return dictionary;
    const key = trimmed.slice(0, separatorIndex).trim();
    const value = trimmed.slice(separatorIndex + 1).trim();
    if (key && value) {
      dictionary[key] = value;
    }
    return dictionary;
  }, {});
}

async function loadLanguageDictionary(language) {
  activeDictionary = {};
  const file = LANGUAGE_FILES[language];
  if (!file) return;
  try {
    const response = await fetch(file, { cache: "no-store" });
    if (!response.ok) return;
    activeDictionary = parseIniDictionary(await response.text());
  } catch (error) {
    console.warn(`Unable to load language file for ${language}.`, error);
  }
}

function getSession() {
  try {
    const session = JSON.parse(localStorage.getItem(SESSION_KEY));
    if (!session || !session.client || !session.client.email_id) {
      localStorage.removeItem(SESSION_KEY);
      return null;
    }
    return session;
  } catch {
    localStorage.removeItem(SESSION_KEY);
    return null;
  }
}

async function setLanguage(language) {
  state.language = language;
  localStorage.setItem(LANG_KEY, language);
  await loadLanguageDictionary(language);
  render();
}

async function apiPost(path, body) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.detail || "API request failed");
  }
  return data;
}

async function apiGet(path, params = {}) {
  const query = new URLSearchParams(params).toString();
  const response = await fetch(`${API_BASE_URL}${path}${query ? `?${query}` : ""}`);
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.detail || "API request failed");
  }
  return data;
}

async function loadConfig() {
  try {
    const response = await fetch("./config.json", { cache: "no-store" });
    if (!response.ok) return;
    const config = await response.json();
    if (config.apiBaseUrl) {
      API_BASE_URL = String(config.apiBaseUrl).replace(/\/$/, "");
      if (API_BASE_URL.includes(":5500") || API_BASE_URL.includes(":5501")) {
        console.warn("config.json apiBaseUrl points to a Live Server port. Use the API server URL, for example http://127.0.0.1:8000.");
      }
    }
    if (config.chartSettings) {
      APP_CONFIG.chartSettings = {
        ...APP_CONFIG.chartSettings,
        ...config.chartSettings
      };
    }
    if (config.transitSettings) {
      APP_CONFIG.transitSettings = {
        ...APP_CONFIG.transitSettings,
        ...config.transitSettings
      };
    }
  } catch {
    API_BASE_URL = API_BASE_URL.replace(/\/$/, "");
  }
}

async function startApp() {
  await loadConfig();
  await loadLanguageDictionary(state.language);
  render();
}

function render() {
  try {
    if (!state.session || !state.session.client || !state.session.client.email_id) {
      state.session = null;
      localStorage.removeItem(SESSION_KEY);
      renderAuth();
      return;
    }
    renderApp();
  } catch (error) {
    state.session = null;
    localStorage.removeItem(SESSION_KEY);
    document.getElementById("app").innerHTML = `
      <main class="auth-shell">
        <section class="auth-panel">
          <div class="auth-card">
            <h2>Login</h2>
            <p class="message">The app recovered from a startup issue. Please refresh and login again.</p>
            <button class="btn btn-primary" type="button" onclick="location.reload()">Refresh</button>
          </div>
        </section>
      </main>
    `;
  }
}

function languageSelect() {
  return `
    <select class="language-select" aria-label="${t("language")}" onchange="setLanguage(this.value)">
      <option value="en" ${state.language === "en" ? "selected" : ""}>English</option>
      <option value="hi" ${state.language === "hi" ? "selected" : ""}>Hindi</option>
      <option value="mr" ${state.language === "mr" ? "selected" : ""}>Marathi</option>
    </select>
  `;
}

function renderAuth(message = "", ok = false) {
  const isSignup = state.mode === "signup";
  document.documentElement.lang = state.language;
  document.getElementById("app").innerHTML = `
    <main class="auth-shell">
      <section class="brand-panel">
        <div class="brand-mark">ॐ</div>
        <div>
          <h1>${t("heroTitle")}</h1>
          <p>${t("heroText")}</p>
        </div>
      </section>
      <section class="auth-panel">
        <div class="auth-card">
          <div class="auth-top">
            <h2>${isSignup ? t("signupTitle") : t("loginTitle")}</h2>
            ${languageSelect()}
          </div>
          <form class="form" id="authForm">
            ${isSignup ? `
              <div class="field">
                <label for="name">${t("name")}</label>
                <input id="name" name="name" autocomplete="given-name" required>
              </div>
              <div class="field">
                <label for="surname">${t("surname")}</label>
                <input id="surname" name="surname" autocomplete="family-name" required>
              </div>
            ` : ""}
            <div class="field">
              <label for="email_id">${t("email")}</label>
              <input id="email_id" name="email_id" type="email" autocomplete="email" required>
            </div>
            <div class="field">
              <label for="password">${t("password")}</label>
              <input id="password" name="password" type="password" autocomplete="${isSignup ? "new-password" : "current-password"}" minlength="${isSignup ? "8" : "1"}" required>
            </div>
            <div class="message ${ok ? "ok" : ""}" id="message">${message}</div>
            <button class="btn btn-primary" type="submit">${isSignup ? t("signup") : t("login")}</button>
          </form>
          <div class="auth-switch">
            <span>${isSignup ? t("haveAccount") : t("noAccount")}</span>
            <button class="btn btn-ghost" type="button" onclick="toggleMode()">${isSignup ? t("login") : t("signup")}</button>
          </div>
        </div>
      </section>
    </main>
  `;
  document.getElementById("authForm").addEventListener("submit", handleAuthSubmit);
}

function toggleMode() {
  state.mode = state.mode === "login" ? "signup" : "login";
  renderAuth();
}

async function handleAuthSubmit(event) {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const message = document.getElementById("message");
  const isSignup = state.mode === "signup";
  message.className = "message";
  message.textContent = isSignup ? t("signingUp") : t("loggingIn");

  try {
    if (isSignup) {
      await apiPost("/v1/clients/setClientDetails", {
        name: form.get("name").trim(),
        surname: form.get("surname").trim(),
        email_id: form.get("email_id").trim(),
        password: form.get("password")
      });
      state.mode = "login";
      renderAuth(t("signupDone"), true);
      return;
    }

    const result = await apiPost("/v1/clients/verifyClientLogin", {
      email_id: form.get("email_id").trim(),
      password: form.get("password")
    });

    if (!result.authenticated) {
      message.textContent = t("loginFailed");
      return;
    }

    state.session = {
      client: result.client,
      loggedInAt: new Date().toISOString()
    };
    localStorage.setItem(SESSION_KEY, JSON.stringify(state.session));
    location.hash = "#/dashboard";
    render();
  } catch (error) {
    message.textContent = isSignup ? error.message : t("loginError");
  }
}

function renderApp() {
  const hashRoute = location.hash.replace("#/", "") || "dashboard";
  const allRoutes = [...routes, ...hiddenRoutes];
  const isPlanetRoute = hashRoute.startsWith("planet-") && planets.some((planet) => `planet-${planet.toLowerCase()}` === hashRoute);
  const activeRoute = isPlanetRoute ? { path: hashRoute, key: "Planets" } : allRoutes.find((route) => route.path === hashRoute) || routes[0];
  if (!isPlanetRoute && !allRoutes.some((route) => route.path === hashRoute)) {
    location.hash = "#/dashboard";
    return;
  }

  document.documentElement.lang = state.language;
  document.getElementById("app").innerHTML = `
    <main class="app-shell">
      <header class="app-header">
        <div class="header-main">
          <div class="brand-lockup">
            <img class="app-logo" src="./images/ejagruti_logo_final.png" alt="EJagruti">
            <div>
              <div class="sidebar-title">${t("appName")}</div>
              <p>${t("welcome")}, ${clientName()}</p>
            </div>
          </div>
          <div class="topbar-actions">
            ${languageSelect()}
            <button class="btn btn-outline" onclick="logout()">${t("logout")}</button>
          </div>
        </div>
        <nav class="nav horizontal-nav">
          ${topNavRoutes.map((route) => `
            <a href="#/${route.path}" class="${route.path === activeRoute.path ? "active" : ""}" ${route.path === "view-kundali" ? "onclick=\"resetKundaliListView()\"" : ""}>
              <span>${route.label}</span>
            </a>
          `).join("")}
          <div class="nav-menu">
            <button class="nav-menu-button ${hashRoute.startsWith("planet-") ? "active" : ""}" type="button" onclick="togglePlanetsMenu()">
              <span>Planets</span>
              <span>${state.planetsOpen ? "▲" : "▼"}</span>
            </button>
            ${state.planetsOpen ? `
              <div class="nav-submenu">
                ${planets.map((planet) => `
                  <button type="button" onclick="selectPlanetMenu('${planet}')">${planet}</button>
                `).join("")}
              </div>
            ` : ""}
          </div>
        </nav>
      </header>
      <section class="main">
        ${topbarActions(activeRoute.path)}
        ${activeRoute.path === "dashboard" ? dashboardView() : routeView(activeRoute)}
      </section>
    </main>
  `;

  if (activeRoute.path === "city-preferences") {
    initCityPreferences();
  }
  if (activeRoute.path === "create-kundali") {
    initKundaliForm();
  }
  if (activeRoute.path === "view-kundali") {
    initKundaliList();
  }
}
function clientName() {
  const client = state.session && state.session.client;
  if (!client) return "";
  return [client.name, client.surname].filter(Boolean).join(" ") || client.email_id;
}

function topbarActions(path) {
  if (path === "view-kundali") {
    return `
      <div class="topbar-icon-actions">
        <a class="icon-action create-kundali-action" href="#/create-kundali" title="Create Kundali">
          <img src="./images/kundali.jpg" alt="Create Kundali">
          <span>New Kundali</span>
        </a>
      </div>
    `;
  }

  if (path === "kundali-chart") {
    return `
      <div class="topbar-icon-actions">
        <button type="button" title="Panchang" onclick="setChartView('panchang')"><img src="./images/panchang.jpg" alt="Panchang"></button>
        <button type="button" title="Sthanbal" onclick="setChartView('sthanbal')"><img src="./images/kundali1.jpg" alt="Sthanbal"></button>
        <button type="button" title="Shadbala" onclick="setChartView('shadbal')"><img src="./images/shadbala.jpg" alt="Shadbala"></button>
      </div>
    `;
  }

  return "";
}

function dashboardView() {
  return `
    <section class="stats">
      <div class="stat"><strong>0</strong><span>${t("totalKundalis")}</span></div>
      <div class="stat"><strong>0</strong><span>${t("savedCities")}</span></div>
      <div class="stat"><strong>1</strong><span>${t("clients")}</span></div>
      <div class="stat"><strong>${state.language.toUpperCase()}</strong><span>${t("language")}</span></div>
    </section>
    <section class="route-grid" aria-label="${t("dashboardIntro")}">
      ${routes.filter((route) => route.path !== "dashboard").map((route) => `
        <a class="route-card" href="#/${route.path}" ${route.path === "view-kundali" ? "onclick=\"resetKundaliListView()\"" : ""}>
          <span class="icon ${route.color}">${route.icon}</span>
          <span>
            <h3>${t(route.key)}</h3>
            <p>${t(route.text)}</p>
          </span>
        </a>
      `).join("")}
    </section>
  `;
}

function routeView(route) {
  if (route.path.startsWith("planet-")) {
    return planetView(route.path);
  }
  if (route.path === "kundali-chart") {
    return kundaliChartView();
  }
  if (route.path === "create-kundali") {
    return kundaliFormView(route);
  }
  if (route.path === "view-kundali") {
    return kundaliListView(route);
  }
  if (route.path === "city-preferences") {
    return cityPreferencesView(route);
  }

  return `
    <section class="content-panel">
      <h2>${t(route.key)}</h2>
      <p>${t(route.text)}</p>
      <p>${t("comingSoon")}</p>
    </section>
  `;
}

function planetNameFromRoute(path) {
  const key = path.replace("planet-", "");
  return planets.find((planet) => planet.toLowerCase() === key) || "Planet";
}

function planetView(path) {
  const planet = planetNameFromRoute(path);
  return `
    <section class="content-panel">
      <h2>${planet}</h2>
      <p>${planet} details page is ready for the next API/content integration.</p>
    </section>
  `;
}

function togglePlanetsMenu() {
  state.planetsOpen = !state.planetsOpen;
  renderApp();
}

function closePlanetsMenu() {
  state.planetsOpen = false;
}

function selectPlanetMenu(planet) {
  state.planetsOpen = false;
  console.log(`${planet} menu action will be implemented later.`);
  renderApp();
}

function cityPreferencesView(route) {
  const preference = state.cityPreference;
  const selected = preference.selected;

  return `
    <section class="content-panel">
      <h2>${t(route.key)}</h2>
      <p>${t(route.text)}</p>
      <form class="preference-form" id="cityPreferenceForm">
        <div class="field">
          <label for="countrySelect">Country</label>
          <select id="countrySelect" name="country" ${preference.loading === "countries" ? "disabled" : ""}>
            ${optionList(preference.countries, selected.country, preference.loading === "countries" ? "Loading countries..." : "Select country")}
          </select>
        </div>
        <div class="field">
          <label for="stateSelect">State</label>
          <select id="stateSelect" name="state" ${!selected.country || preference.loading === "states" ? "disabled" : ""}>
            ${optionList(preference.states, selected.state, preference.loading === "states" ? "Loading states..." : "Select state")}
          </select>
        </div>
        <div class="field">
          <label for="citySelect">City</label>
          <select id="citySelect" name="city" ${!selected.state || preference.loading === "cities" ? "disabled" : ""}>
            ${optionList(preference.cities, selected.city, preference.loading === "cities" ? "Loading cities..." : "Select city")}
          </select>
        </div>
        <div class="field">
          <label for="latitude">Latitude</label>
          <input id="latitude" name="latitude" value="${selected.latitude}" readonly placeholder="Auto filled">
        </div>
        <div class="field">
          <label for="longitude">Longitude</label>
          <input id="longitude" name="longitude" value="${selected.longitude}" readonly placeholder="Auto filled">
        </div>
        <div class="preference-actions">
          <div class="message ${preference.ok ? "ok" : ""}" id="cityPreferenceMessage">${preference.message}</div>
          <button class="btn btn-primary" type="submit" ${canSaveCityPreference() ? "" : "disabled"}>${preference.loading === "save" ? "Saving..." : t("save")}</button>
        </div>
      </form>
    </section>
  `;
}

function optionList(items, selectedValue, placeholder) {
  return `
    <option value="">${placeholder}</option>
    ${items.map((item) => `<option value="${escapeHtml(item)}" ${item === selectedValue ? "selected" : ""}>${escapeHtml(item)}</option>`).join("")}
  `;
}

function dayOptions(selectedDay) {
  const days = Array.from({ length: 31 }, (_, index) => String(index + 1).padStart(2, "0"));
  return optionList(days, selectedDay, "DD");
}

function monthSelectOptions(selectedMonth) {
  return `
    <option value="">MMM</option>
    ${monthOptions.map((month) => `<option value="${month.value}" ${month.value === selectedMonth ? "selected" : ""}>${month.label}</option>`).join("")}
  `;
}

function splitBirthDate(value) {
  const parts = String(value || "").split("-");
  return {
    year: parts[0] || "",
    month: parts[1] || "",
    day: parts[2] || ""
  };
}

function buildBirthDate(form) {
  const day = form.get("birth_day");
  const month = form.get("birth_month");
  const year = String(form.get("birth_year") || "").trim();
  const currentYear = new Date().getFullYear();

  if (!/^\d{4}$/.test(year)) {
    throw new Error("Please enter birth year in YYYY format.");
  }

  const numericYear = Number(year);
  if (numericYear < 1800 || numericYear > currentYear) {
    throw new Error(`Birth year must be between 1800 and ${currentYear}.`);
  }

  if (!day || !month) {
    throw new Error("Please select birth day and month.");
  }

  const isoDate = `${year}-${month}-${day}`;
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (
    Number.isNaN(parsed.getTime()) ||
    parsed.getFullYear() !== numericYear ||
    parsed.getMonth() + 1 !== Number(month) ||
    parsed.getDate() !== Number(day)
  ) {
    throw new Error("Please enter a valid birth date.");
  }

  return isoDate;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  }[char]));
}

function canSaveCityPreference() {
  const selected = state.cityPreference.selected;
  return selected.country && selected.state && selected.city && selected.latitude !== "" && selected.longitude !== "" && state.cityPreference.loading !== "save";
}

function resetCityPreference(partial = {}) {
  state.cityPreference = {
    ...state.cityPreference,
    ...partial,
    selected: {
      ...state.cityPreference.selected,
      ...(partial.selected || {})
    }
  };
}

async function initCityPreferences() {
  const form = document.getElementById("cityPreferenceForm");
  if (!form) return;

  document.getElementById("countrySelect").addEventListener("change", handleCountryChange);
  document.getElementById("stateSelect").addEventListener("change", handleStateChange);
  document.getElementById("citySelect").addEventListener("change", handleCityChange);
  form.addEventListener("submit", handleCityPreferenceSave);

  if (state.cityPreference.countries.length === 0 && state.cityPreference.loading !== "countries") {
    await loadCountries();
  }
}

async function loadCountries() {
  resetCityPreference({ loading: "countries", message: "", ok: false });
  renderApp();
  try {
    const data = await apiGet("/v1/locations/getCountry");
    resetCityPreference({ countries: data.countries || [], loading: "" });
  } catch (error) {
    resetCityPreference({ loading: "", message: error.message, ok: false });
  }
  renderApp();
}

async function handleCountryChange(event) {
  const country = event.target.value;
  resetCityPreference({
    states: [],
    cities: [],
    message: "",
    ok: false,
    selected: { country, state: "", city: "", latitude: "", longitude: "" }
  });
  if (!country) {
    renderApp();
    return;
  }

  resetCityPreference({ loading: "states" });
  renderApp();
  try {
    const data = await apiGet("/v1/locations/getState", { country });
    resetCityPreference({ states: data.states || [], loading: "" });
  } catch (error) {
    resetCityPreference({ loading: "", message: error.message, ok: false });
  }
  renderApp();
}

async function handleStateChange(event) {
  const selected = state.cityPreference.selected;
  const province = event.target.value;
  resetCityPreference({
    cities: [],
    message: "",
    ok: false,
    selected: { state: province, city: "", latitude: "", longitude: "" }
  });
  if (!province) {
    renderApp();
    return;
  }

  resetCityPreference({ loading: "cities" });
  renderApp();
  try {
    const data = await apiGet("/v1/locations/getCity", {
      country: selected.country,
      state: province
    });
    resetCityPreference({ cities: data.cities || [], loading: "" });
  } catch (error) {
    resetCityPreference({ loading: "", message: error.message, ok: false });
  }
  renderApp();
}

async function handleCityChange(event) {
  const city = event.target.value;
  const selected = state.cityPreference.selected;
  resetCityPreference({
    message: "",
    ok: false,
    selected: { city, latitude: "", longitude: "" }
  });
  if (!city) {
    renderApp();
    return;
  }

  resetCityPreference({ loading: "coordinates" });
  renderApp();
  try {
    const data = await apiGet("/v1/locations/getLattitudeLongitude", {
      country: selected.country,
      state: selected.state,
      city
    });
    resetCityPreference({
      loading: "",
      selected: {
        latitude: data.latitude,
        longitude: data.longitude
      }
    });
  } catch (error) {
    resetCityPreference({ loading: "", message: error.message, ok: false });
  }
  renderApp();
}

async function handleCityPreferenceSave(event) {
  event.preventDefault();
  const selected = state.cityPreference.selected;
  if (!canSaveCityPreference()) return;

  resetCityPreference({ loading: "save", message: "", ok: false });
  renderApp();
  try {
    await apiPost("/v1/locations/setCityPreference", {
      country: selected.country,
      state: selected.state,
      city: selected.city,
      latitude: Number(selected.latitude),
      longitude: Number(selected.longitude)
    });
    resetCityPreference({ loading: "", message: "City preference saved successfully.", ok: true });
    if (state.cityPreference.returnToKundali) {
      state.cityPreference.returnToKundali = false;
      state.kundali.preferences = [];
      state.kundali.preferencesLoaded = false;
      location.hash = "#/create-kundali";
      renderApp();
      return;
    }
  } catch (error) {
    resetCityPreference({ loading: "", message: error.message, ok: false });
  }
  renderApp();
}

function kundaliFormView(route) {
  const kundali = state.kundali;
  const editing = kundali.editing;
  const selectedPlace = selectedKundaliPlace();
  const birthDate = splitBirthDate(editing ? editing.birth_date : "");
  const title = editing ? "Update Kundali" : t(route.key);

  return `
    <section class="content-panel">
      <div class="section-heading">
        <div>
          <h2>${title}</h2>
          <p>${editing ? "Update the saved kundali details." : "Create a kundali using one of your saved city preferences."}</p>
        </div>
        <button class="btn btn-outline" type="button" onclick="goAddCityForKundali()">Add City Preference</button>
      </div>
      <form class="kundali-form" id="kundaliForm">
        <div class="field">
          <label for="kundaliName">Name</label>
          <input id="kundaliName" name="name" value="${escapeHtml(editing ? editing.name : "")}" required>
        </div>
        <div class="field">
          <label for="kundaliGender">Gender</label>
          <select id="kundaliGender" name="gender" required>
            ${optionList(["Male", "Female", "Other"], editing ? editing.gender : "", "Select gender")}
          </select>
        </div>
        <div class="field">
          <label>Birth Date</label>
          <div class="date-fields">
            <select id="birthDay" name="birth_day" required>
              ${dayOptions(birthDate.day)}
            </select>
            <select id="birthMonth" name="birth_month" required>
              ${monthSelectOptions(birthDate.month)}
            </select>
            <input id="birthYear" name="birth_year" inputmode="numeric" maxlength="4" placeholder="YYYY" value="${escapeHtml(birthDate.year)}" required>
          </div>
        </div>
        <div class="field">
          <label for="birthTime">Birth Time</label>
          <input id="birthTime" name="birth_time" type="time" step="1" value="${escapeHtml(editing ? editing.birth_time : "")}" required>
        </div>
        <div class="field">
          <label for="timezone">Timezone</label>
          <select id="timezone" name="timezone" required>
            ${optionList(timezoneOptions, editing ? editing.timezone : "Asia/Kolkata", "Select timezone")}
          </select>
        </div>
        <div class="field">
          <label for="birthPlace">Saved Birth Place</label>
          <select id="birthPlace" name="birth_place" ${kundali.loading === "preferences" ? "disabled" : ""} required>
            ${kundaliPlaceOptions(editing)}
          </select>
        </div>
        <div class="field">
          <label>Latitude</label>
          <input value="${escapeHtml(selectedPlace ? selectedPlace.latitude : editing ? editing.latitude : "")}" readonly placeholder="Auto filled">
        </div>
        <div class="field">
          <label>Longitude</label>
          <input value="${escapeHtml(selectedPlace ? selectedPlace.longitude : editing ? editing.longitude : "")}" readonly placeholder="Auto filled">
        </div>
        <div class="preference-actions">
          <div class="message ${kundali.ok ? "ok" : ""}">${kundali.message}</div>
          <div class="button-row">
            ${editing ? `<button class="btn btn-outline" type="button" onclick="cancelKundaliEdit()">Cancel</button>` : ""}
            <button class="btn btn-primary" type="submit" ${canSubmitKundali() ? "" : "disabled"}>${kundali.loading === "save" ? "Saving..." : editing ? "Update Kundali" : "Save Kundali"}</button>
          </div>
        </div>
      </form>
    </section>
  `;
}

function kundaliPlaceOptions(editing) {
  const preferences = state.kundali.preferences;
  if (state.kundali.loading === "preferences") {
    return `<option value="">Loading saved city preferences...</option>`;
  }
  if (preferences.length === 0) {
    return `<option value="">No city preferences saved yet</option>`;
  }
  const current = state.kundali.selectedPlaceKey;

  return `
    <option value="">Select saved city</option>
    ${preferences.map((place) => {
      const key = preferenceKey(place);
      return `<option value="${escapeHtml(key)}" ${key === current ? "selected" : ""}>${escapeHtml(place.city)}, ${escapeHtml(place.state)}, ${escapeHtml(place.country)}</option>`;
    }).join("")}
  `;
}

function preferenceKey(place) {
  return [place.country, place.state, place.city, place.latitude, place.longitude].join("|");
}

function selectedKundaliPlace() {
  const value = state.kundali.selectedPlaceKey;
  if (!value && state.kundali.editing) {
    return state.kundali.preferences.find((place) =>
      place.city === state.kundali.editing.birth_place &&
      Number(place.latitude) === Number(state.kundali.editing.latitude) &&
      Number(place.longitude) === Number(state.kundali.editing.longitude)
    );
  }
  return state.kundali.preferences.find((place) => preferenceKey(place) === value);
}

function canSubmitKundali() {
  return Boolean(selectedKundaliPlace()) && state.kundali.loading !== "save";
}

async function initKundaliForm() {
  const form = document.getElementById("kundaliForm");
  if (!form) return;
  form.addEventListener("submit", handleKundaliSubmit);
  const placeSelect = document.getElementById("birthPlace");
  if (placeSelect) {
    placeSelect.addEventListener("change", handleKundaliPlaceChange);
  }
  if (!state.kundali.preferencesLoaded && state.kundali.loading !== "preferences") {
    await loadKundaliPreferences();
  }
}

async function loadKundaliPreferences() {
  state.kundali.loading = "preferences";
  state.kundali.message = "";
  state.kundali.ok = false;
  renderApp();
  try {
    const data = await apiGet("/v1/locations/getCityPreference");
    state.kundali.preferences = data.preferences || [];
    state.kundali.preferencesLoaded = true;
    if (state.kundali.editing && !state.kundali.selectedPlaceKey) {
      const matched = state.kundali.preferences.find((place) =>
        place.city === state.kundali.editing.birth_place &&
        Number(place.latitude) === Number(state.kundali.editing.latitude) &&
        Number(place.longitude) === Number(state.kundali.editing.longitude)
      );
      state.kundali.selectedPlaceKey = matched ? preferenceKey(matched) : "";
    }
    state.kundali.loading = "";
  } catch (error) {
    state.kundali.loading = "";
    state.kundali.preferencesLoaded = true;
    state.kundali.message = error.message;
  }
  renderApp();
}

function handleKundaliPlaceChange(event) {
  state.kundali.selectedPlaceKey = event.target.value;
  renderApp();
}

async function handleKundaliSubmit(event) {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const selectedPlace = selectedKundaliPlace();
  if (!selectedPlace) {
    state.kundali.message = "Please select a saved city preference.";
    state.kundali.ok = false;
    renderApp();
    return;
  }

  const editing = state.kundali.editing;
  let payload;
  try {
    payload = {
      email_id: state.session.client.email_id,
      name: form.get("name").trim(),
      gender: form.get("gender"),
      birth_date: buildBirthDate(form),
      birth_time: normalizeTime(form.get("birth_time")),
      birth_place: selectedPlace.city,
      timezone: form.get("timezone"),
      latitude: Number(selectedPlace.latitude),
      longitude: Number(selectedPlace.longitude)
    };
  } catch (error) {
    state.kundali.message = error.message;
    state.kundali.ok = false;
    renderApp();
    return;
  }

  state.kundali.loading = "save";
  state.kundali.message = "";
  state.kundali.ok = false;
  renderApp();

  try {
    if (editing) {
      await apiPost("/v1/kundalis/updateKundali", {
        ...payload,
        existing_name: editing.name
      });
    } else {
      await apiPost("/v1/kundalis/saveKundali", payload);
    }
    state.kundali.loading = "";
    state.kundali.message = "";
    state.kundali.ok = true;
    state.kundali.editing = null;
    state.kundali.selectedPlaceKey = "";
    state.kundali.searchQuery = "";
    state.kundali.searched = false;
    state.kundali.listLoaded = false;
    state.kundali.items = [];
    location.hash = "#/view-kundali";
    renderApp();
  } catch (error) {
    state.kundali.loading = "";
    state.kundali.message = error.message;
    state.kundali.ok = false;
    renderApp();
  }
}

function normalizeTime(value) {
  if (!value) return value;
  return value.length === 5 ? `${value}:00` : value;
}

function goAddCityForKundali() {
  state.cityPreference.returnToKundali = true;
  location.hash = "#/city-preferences";
}

function cancelKundaliEdit() {
  state.kundali.editing = null;
  state.kundali.selectedPlaceKey = "";
  location.hash = "#/view-kundali";
}

function kundaliListView(route) {
  const kundali = state.kundali;
  return `
    <section class="content-panel">
      <form class="search-bar" id="kundaliSearchForm">
        <div class="field search-field">
          <label for="kundaliSearch">Search Kundali</label>
          <input id="kundaliSearch" name="query" value="${escapeHtml(kundali.searchQuery)}" minlength="3" placeholder="Type at least 3 characters">
        </div>
        <div class="field page-size-field">
          <label for="kundaliPageSize">Rows</label>
          <select id="kundaliPageSize" name="pageSize">
            ${optionList(["10", "25", "50", "100"], String(kundali.pageSize), "Rows")}
          </select>
        </div>
        <button class="btn btn-primary" type="submit">${kundali.loading === "list" ? "Searching..." : "Search"}</button>
      </form>
      <div class="message ${kundali.ok ? "ok" : ""}">${kundali.message}</div>
      ${kundali.loading === "list" ? `<p>Loading kundalis...</p>` : kundaliTable()}
    </section>
  `;
}

function kundaliTable() {
  if (state.kundali.items.length === 0) {
    return `<div class="empty-state">${state.kundali.searched ? "No kundalis found for this search." : "No kundalis saved yet."}</div>`;
  }
  const pageItems = pagedKundalis();
  return `
    <div class="table-wrap">
      <table class="data-table">
        <thead>
          <tr>
            <th>${t("Name")}</th>
            <th>${t("Gender")}</th>
            <th>${t("Birth Date")}</th>
            <th>${t("Birth Time")}</th>
            <th>${t("Birth Place")}</th>
            <th>${t("Actions")}</th>
          </tr>
        </thead>
        <tbody>
          ${pageItems.map(({ item, index }) => `
            <tr>
              <td>${escapeHtml(item.name)}</td>
              <td>${escapeHtml(item.gender)}</td>
              <td>${escapeHtml(item.birth_date)}</td>
              <td>${escapeHtml(item.birth_time)}</td>
              <td>${escapeHtml(item.birth_place)}</td>
              <td>
                <div class="button-row">
                  <button class="icon-action" type="button" onclick="openKundaliChart(${index})" title="${t("Open Kundali")}">
                    <img src="./images/kundali1.jpg" alt="${t("Open Kundali")}">
                  </button>
                  <button class="btn btn-outline btn-small" type="button" onclick="editKundali(${index})">${t("Edit")}</button>
                  <button class="btn btn-danger btn-small" type="button" onclick="deleteKundali(${index})">${t("Delete")}</button>
                </div>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
    ${kundaliPagination()}
  `;
}

async function initKundaliList() {
  const form = document.getElementById("kundaliSearchForm");
  const pageSize = document.getElementById("kundaliPageSize");
  if (form) form.addEventListener("submit", handleKundaliSearch);
  if (pageSize) pageSize.addEventListener("change", handleKundaliPageSizeChange);
  if (!state.kundali.searched && state.kundali.searchQuery.length >= 3 && state.kundali.loading !== "list") {
    await searchKundalis();
    return;
  }
  if (!state.kundali.searched && !state.kundali.listLoaded && state.kundali.loading !== "list") {
    await loadTopKundalis();
  }
}

async function handleKundaliSearch(event) {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const query = String(form.get("query") || "").trim();
  if (query.length < 3) {
    state.kundali.message = "Please enter at least 3 characters to search.";
    state.kundali.ok = false;
    state.kundali.searched = false;
    state.kundali.items = [];
    renderApp();
    return;
  }
  state.kundali.searchQuery = query;
  state.kundali.page = 1;
  await searchKundalis();
}

async function searchKundalis() {
  state.kundali.loading = "list";
  state.kundali.message = "";
  state.kundali.ok = false;
  renderApp();
  try {
    const data = await apiPost("/v1/kundalis/search", {
      email_id: state.session.client.email_id,
      query: state.kundali.searchQuery
    });
    state.kundali.items = data.kundalis || [];
    state.kundali.searched = true;
    state.kundali.listLoaded = true;
    state.kundali.loading = "";
  } catch (error) {
    state.kundali.loading = "";
    state.kundali.message = error.message;
  }
  renderApp();
}

async function loadTopKundalis() {
  state.kundali.loading = "list";
  state.kundali.message = "";
  state.kundali.ok = false;
  renderApp();
  try {
    const data = await apiPost("/v1/kundalis/getAllKundalis", {
      email_id: state.session.client.email_id
    });
    state.kundali.items = data.kundalis || [];
    state.kundali.listLoaded = true;
    state.kundali.searched = false;
    state.kundali.loading = "";
  } catch (error) {
    state.kundali.loading = "";
    state.kundali.listLoaded = true;
    state.kundali.message = error.message;
  }
  renderApp();
}

function handleKundaliPageSizeChange(event) {
  state.kundali.pageSize = Number(event.target.value);
  state.kundali.page = 1;
  renderApp();
}

function resetKundaliListView() {
  state.kundali.searchQuery = "";
  state.kundali.searched = false;
  state.kundali.listLoaded = false;
  state.kundali.items = [];
  state.kundali.page = 1;
  state.kundali.message = "";
  state.kundali.ok = false;
}

function pagedKundalis() {
  const start = (state.kundali.page - 1) * state.kundali.pageSize;
  return state.kundali.items.slice(start, start + state.kundali.pageSize).map((item, offset) => ({
    item,
    index: start + offset
  }));
}

function kundaliPagination() {
  const total = state.kundali.items.length;
  const totalPages = Math.max(1, Math.ceil(total / state.kundali.pageSize));
  const start = total === 0 ? 0 : (state.kundali.page - 1) * state.kundali.pageSize + 1;
  const end = Math.min(total, state.kundali.page * state.kundali.pageSize);
  return `
    <div class="pagination">
      <span>Showing ${start}-${end} of ${total}</span>
      <div class="button-row">
        <button class="btn btn-outline btn-small" type="button" onclick="changeKundaliPage(-1)" ${state.kundali.page <= 1 ? "disabled" : ""}>Previous</button>
        <span>Page ${state.kundali.page} of ${totalPages}</span>
        <button class="btn btn-outline btn-small" type="button" onclick="changeKundaliPage(1)" ${state.kundali.page >= totalPages ? "disabled" : ""}>Next</button>
      </div>
    </div>
  `;
}

function changeKundaliPage(direction) {
  const totalPages = Math.max(1, Math.ceil(state.kundali.items.length / state.kundali.pageSize));
  state.kundali.page = Math.min(totalPages, Math.max(1, state.kundali.page + direction));
  renderApp();
}

function editKundali(index) {
  state.kundali.editing = state.kundali.items[index];
  const matched = state.kundali.preferences.find((place) =>
    place.city === state.kundali.editing.birth_place &&
    Number(place.latitude) === Number(state.kundali.editing.latitude) &&
    Number(place.longitude) === Number(state.kundali.editing.longitude)
  );
  state.kundali.selectedPlaceKey = matched ? preferenceKey(matched) : "";
  state.kundali.message = "";
  state.kundali.ok = false;
  location.hash = "#/create-kundali";
}

async function openKundaliChart(index) {
  const item = state.kundali.items[index];
  if (!item) return;
  state.chart.kundali = item;
  state.chart.data = null;
  state.chart.padas = [];
  state.chart.specialLagnas = [];
  state.chart.karakas = [];
  state.chart.karakamshaLagna = null;
  state.chart.upagrahas = [];
  state.chart.sthanBal = [];
  state.chart.kalaBal = [];
  state.chart.cheshtaBal = [];
  state.chart.transit = null;
  state.chart.transitLoading = false;
  state.chart.transitMessage = "";
  state.chart.transitInstant = "";
  state.chart.selectedTransitPlanet = "all";
  state.chart.activeView = "chart";
  state.chart.selectedDivisionalChart = "D1";
  state.chart.rotateLagna = "1";
  state.chart.activeJaiminiDetail = "padas";
  state.chart.activeShadbalDetail = "sthana_bala";
  state.chart.loading = true;
  state.chart.message = "";
  location.hash = "#/kundali-chart";
  renderApp();

  try {
    const chartRequest = {
      birth: {
        date: item.birth_date,
        time: normalizeTime(item.birth_time),
        timezone: item.timezone,
        latitude: Number(item.latitude),
        longitude: Number(item.longitude)
      },
      settings: {
        ayanamsa: APP_CONFIG.chartSettings.ayanamsa,
        house_system: APP_CONFIG.chartSettings.houseSystem
      }
    };
    const [birthChart, specialLagnas, jaiminiPadas, jaiminiKarakas, upagrahas, sthanBal, kalaBal, cheshtaBal] = await Promise.all([
      apiPost("/v1/charts/birth", chartRequest),
      apiPost("/v1/special-lagnas/calculate", chartRequest),
      apiPost("/v1/special-lagnas/jaimini-padas", chartRequest),
      apiPost("/v1/special-lagnas/jaimini-karakas", chartRequest),
      apiPost("/v1/upagrahas/calculate", chartRequest),
      apiPost("/v1/strengths/sthan-bal", chartRequest),
      apiPost("/v1/strengths/kala-bal", chartRequest),
      apiPost("/v1/strengths/cheshta-bal", chartRequest)
    ]);
    state.chart.data = birthChart;
    state.chart.specialLagnas = specialLagnas.lagnas || [];
    state.chart.padas = jaiminiPadas.padas || [];
    state.chart.karakas = jaiminiKarakas.karakas || [];
    state.chart.karakamshaLagna = jaiminiKarakas.karakamsha_lagna || upagrahas.karakamsha_lagna || null;
    state.chart.upagrahas = upagrahas.upagrahas || [];
    state.chart.sthanBal = sthanBal.sthan_bal || [];
    state.chart.kalaBal = kalaBal.kala_bal || [];
    state.chart.cheshtaBal = cheshtaBal.cheshta_bal || [];
    state.chart.loading = false;
  } catch (error) {
    state.chart.loading = false;
    state.chart.message = error.message;
  }
  renderApp();
}

function kundaliChartView() {
  const item = state.chart.kundali;
  const chart = state.chart.data;
  if (!item) {
    return `
      <section class="content-panel">
        <h2>Kundali Chart</h2>
        <p>Select a kundali from View Kundali to open the chart.</p>
        <a class="btn btn-primary" href="#/view-kundali">Back to View Kundali</a>
      </section>
    `;
  }

  return `
    <section class="content-panel">
      <div class="section-heading">
        <div>
          <h4 class="native-chart-heading">${escapeHtml(item.name)} - ${escapeHtml(item.birth_date)} ${escapeHtml(item.birth_time)} | ${escapeHtml(item.birth_place)} | ${escapeHtml(item.timezone)}</h4>
        </div>
        <a class="btn btn-outline" href="#/view-kundali">Back</a>
      </div>
      ${state.chart.loading ? `<p>Loading birth chart...</p>` : ""}
      ${state.chart.message ? `<div class="message">${escapeHtml(state.chart.message)}</div>` : ""}
      ${chart ? chartActionBar() : ""}
      ${chart ? chartDynamicContent(chart) : ""}
    </section>
  `;
}

function chartActionBar() {
  const actions = [
    { key: "chart", label: "Charts" },
    { key: "jaimini", label: "Jaimini" },
    { key: "kp", label: "KP" },
    { key: "panchang", label: "Panchang" },
    { key: "shadbal", label: "Shadbala" },
    { key: "bhavbal", label: "Bhavbal" },
    { key: "transit", label: "Transit" }
  ];
  return `
    <div class="chart-action-bar">
      ${actions.map((action) => `
        <button class="chart-action ${state.chart.activeView === action.key ? "active" : ""}" type="button" onclick="setChartView('${action.key}')">
          <span>${action.label}</span>
        </button>
      `).join("")}
    </div>
  `;
}

function chartDynamicContent(chart) {
  if (state.chart.activeView === "jaimini") {
    return jaiminiChartContent(chart);
  }
  if (state.chart.activeView === "kp") {
    return futureAnalysisPanel("KP Lagna Details", [
      "Lagna star lord",
      "Lagna sub lord",
      "House cusp details",
      "Ruling planet references"
    ]);
  }
  if (state.chart.activeView === "panchang") {
    return panchangPanel(chart.panchanga);
  }
  if (state.chart.activeView === "sthanbal") {
    return shadbalPanel(chart.planet_strengths || []);
  }
  if (state.chart.activeView === "shadbal") {
    return shadbalPanel(chart.planet_strengths || []);
  }
  if (state.chart.activeView === "bhavbal") {
    return futureAnalysisPanel("Bhavbal Details", [
      "House strength",
      "Lord placement",
      "Occupant strength",
      "Aspect contribution"
    ]);
  }
  if (state.chart.activeView === "transit") {
    return transitPanel();
  }
  const options = divisionalChartOptions(chart);
  const selected = selectedDivisionalChartOption(options);
  return `
    <div class="chart-layout transit-chart-layout">
      <div id="div_lhs">
        <div class="compact-chart">
          ${selected.chart ? northIndianChart(selected.chart, options) : unavailableDivisionalChartPanel(selected, options)}
        </div>
      </div>
      <div class="compact-planet-panel">
        ${selected.chart ? planetDetailsTable(selected.chart, selected.label) : unavailablePlanetDetailsPanel(selected)}
      </div>
    </div>
  `;
}

function setChartView(view) {
  state.chart.activeView = view;
  if (view === "transit" && !state.chart.transit && !state.chart.transitLoading) {
    loadTransitSnapshot(state.chart.transitInstant || new Date().toISOString());
  }
  renderApp();
}

async function loadTransitSnapshot(instantIso) {
  const item = state.chart.kundali;
  if (!item) return;
  const instant = instantIso ? new Date(instantIso) : new Date();
  const transitDateTime = zonedDateTimeParts(instant, APP_CONFIG.transitSettings.timezone);
  state.chart.transitInstant = instant.toISOString();
  state.chart.transitLoading = true;
  state.chart.transitMessage = "";
  renderApp();
  try {
    const transit = await apiPost("/v1/transits/snapshot", {
      transit: {
        date: transitDateTime.date,
        time: transitDateTime.time,
        timezone: transitDateTime.timezone,
        latitude: Number(item.latitude),
        longitude: Number(item.longitude)
      },
      settings: {
        ayanamsa: APP_CONFIG.chartSettings.ayanamsa,
        house_system: APP_CONFIG.chartSettings.houseSystem
      }
    });
    state.chart.transit = normalizeTransitChart(transit, transitDateTime);
    state.chart.transitLoading = false;
  } catch (error) {
    state.chart.transitLoading = false;
    state.chart.transitMessage = error.message;
  }
  renderApp();
}

function moveTransit(amount, unit) {
  const current = state.chart.transitInstant ? new Date(state.chart.transitInstant) : new Date();
  const next = addTransitTime(current, amount, unit);
  loadTransitSnapshot(next.toISOString());
}

function resetTransitToNow() {
  loadTransitSnapshot(new Date().toISOString());
}

function setTransitPlanet(planet) {
  state.chart.selectedTransitPlanet = planet || "all";
  renderApp();
}

function addTransitTime(date, amount, unit) {
  const next = new Date(date.getTime());
  if (unit === "hour") next.setHours(next.getHours() + amount);
  if (unit === "day") next.setDate(next.getDate() + amount);
  if (unit === "month") next.setMonth(next.getMonth() + amount);
  if (unit === "year") next.setFullYear(next.getFullYear() + amount);
  return next;
}

function zonedDateTimeParts(date, timezone) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  }).formatToParts(date).reduce((values, part) => {
    values[part.type] = part.value;
    return values;
  }, {});
  return {
    date: `${parts.year}-${parts.month}-${parts.day}`,
    time: `${parts.hour}:${parts.minute}:${parts.second}`,
    timezone
  };
}

function setDivisionalChart(chartKey) {
  state.chart.selectedDivisionalChart = chartKey || "D1";
  renderApp();
}

function setRotateLagna(lagna) {
  state.chart.rotateLagna = lagna || "1";
  renderApp();
}

function setJaiminiDetailTab(tab) {
  state.chart.activeJaiminiDetail = tab || "padas";
  renderApp();
}

function setShadbalDetailTab(tab) {
  state.chart.activeShadbalDetail = tab || "sthana_bala";
  renderApp();
}

function selectedDivisionalChart(chart) {
  const options = divisionalChartOptions(chart);
  return selectedDivisionalChartOption(options).chart || chart;
}

function selectedDivisionalChartOption(options) {
  return options.find((option) => option.key === state.chart.selectedDivisionalChart) || options[0];
}

function jaiminiChartContent(chart) {
  const options = divisionalChartOptions(chart);
  const selected = selectedDivisionalChartOption(options);
  const markers = jaiminiChartMarkers();
  return `
    <div class="chart-layout transit-chart-layout">
      <div id="div_lhs">
        <div class="compact-chart">
          ${selected.chart ? northIndianChart(selected.chart, options, markers) : unavailableDivisionalChartPanel(selected, options)}
        </div>
      </div>
      <div class="compact-planet-panel">
        ${jaiminiDetailsPanel()}
      </div>
    </div>
  `;
}

function transitPanel() {
  const controls = transitExplorerControls();
  if (state.chart.transitLoading) {
    return `<div class="chart-placeholder">${controls}<p>${t("Loading transit chart")}...</p></div>`;
  }
  if (state.chart.transitMessage) {
    return `${controls}<div class="message">${escapeHtml(state.chart.transitMessage)}</div>`;
  }
  if (!state.chart.transit) {
    return `<div class="chart-placeholder">${controls}<p>${t("Transit chart will appear here.")}</p></div>`;
  }
  return `
    ${controls}
    <div class="chart-layout transit-chart-layout">
      <div id="div_lhs">
        <div class="compact-chart">
          ${northIndianChart(state.chart.transit)}
        </div>
      </div>
      <div class="compact-planet-panel">
        ${planetDetailsTable(state.chart.transit, "Transit")}
      </div>
    </div>
  `;
}

function transitExplorerControls() {
  const transit = state.chart.transit;
  const planetOptions = transit ? transit.planets || [] : [];
  const selectedPlanet = state.chart.transitLoading ? null : transitSelectedPlanet(transit);
  const displayDateTime = state.chart.transitInstant
    ? zonedDateTimeParts(new Date(state.chart.transitInstant), APP_CONFIG.transitSettings.timezone)
    : transit;
  return `
    <div class="transit-explorer">
      <div class="transit-current">
        <span>${t("Transit")}</span>
        <strong>${displayDateTime ? `${escapeHtml(displayDateTime.date)} ${escapeHtml(displayDateTime.time)} ${escapeHtml(displayDateTime.timezone)}` : t("Not loaded")}</strong>
      </div>
      <div class="transit-step-grid">
        ${transitStepButton("-1h", -1, "hour")}
        ${transitStepButton("+1h", 1, "hour")}
        ${transitStepButton("-1d", -1, "day")}
        ${transitStepButton("+1d", 1, "day")}
        ${transitStepButton("-1m", -1, "month")}
        ${transitStepButton("+1m", 1, "month")}
        ${transitStepButton("-1y", -1, "year")}
        ${transitStepButton("+1y", 1, "year")}
        <button class="detail-tab" type="button" onclick="resetTransitToNow()">${t("Now")}</button>
      </div>
      <div class="transit-focus-row">
        <label>
          <span>${t("Planet")}</span>
          <select class="chart-selector-select" onchange="setTransitPlanet(this.value)">
            <option value="all" ${state.chart.selectedTransitPlanet === "all" ? "selected" : ""}>${t("All Planets")}</option>
            ${planetOptions.map((planet) => `<option value="${escapeHtml(planet.key || planet.name)}" ${state.chart.selectedTransitPlanet === (planet.key || planet.name) ? "selected" : ""}>${escapeHtml(t(planet.name))}</option>`).join("")}
          </select>
        </label>
        ${selectedPlanet ? transitPlanetSummary(selectedPlanet) : ""}
      </div>
    </div>
  `;
}

function transitStepButton(label, amount, unit) {
  return `<button class="detail-tab" type="button" onclick="moveTransit(${amount}, '${unit}')">${label}</button>`;
}

function transitSelectedPlanet(transit) {
  if (!transit || state.chart.selectedTransitPlanet === "all") return null;
  const selected = String(state.chart.selectedTransitPlanet || "").toLowerCase();
  return (transit.planets || []).find((planet) =>
    String(planet.key || "").toLowerCase() === selected ||
    String(planet.name || "").toLowerCase() === selected
  );
}

function transitPlanetSummary(planet) {
  return `
    <div class="transit-summary">
      <span><strong>${escapeHtml(t(planet.name))}</strong></span>
      <span>${t("House")}: <strong>${escapeHtml(planet.house)}</strong></span>
      <span>${t("Sign")}: <strong>${escapeHtml(t(planet.position && planet.position.sign ? planet.position.sign : ""))}</strong></span>
      <span>${t("Degree")}: <strong>${formatNumber(planet.position && planet.position.degrees_in_sign)}</strong></span>
      <span>${planet.is_retrograde ? t("Retrograde") : t("Direct")}</span>
    </div>
  `;
}

function normalizeTransitChart(transit, transitDateTime) {
  const ascendantSignIndex = transit.ascendant ? signIndexFromName(transit.ascendant.sign) : 0;
  const houses = Array.isArray(transit.houses) && transit.houses.length
    ? transit.houses
    : Array.from({ length: 12 }, (_, index) => {
      const signIndexValue = (ascendantSignIndex + index) % 12;
      return {
        number: index + 1,
        sign: signNameFromIndex(signIndexValue),
        sign_index: signIndexValue
      };
    });
  return {
    chart_type: transit.chart_type,
    date: transitDateTime.date,
    time: transitDateTime.time,
    timezone: transitDateTime.timezone,
    ascendant: transit.ascendant,
    houses,
    planets: (transit.planets || []).map((planet) => ({
      ...planet,
      house: Number.isInteger(Number(planet.house))
        ? Number(planet.house)
        : houseFromSign(planet.position && planet.position.sign, ascendantSignIndex)
    }))
  };
}

function jaiminiChartMarkers() {
  const markers = [];
  (state.chart.padas || []).forEach((item) => {
    addJaiminiMarker(markers, item.house, item.key, "pada");
    (item.aliases || []).forEach((alias) => addJaiminiMarker(markers, item.house, alias, "lagna"));
  });
  (state.chart.specialLagnas || []).forEach((item) => {
    addJaiminiMarker(markers, item.house, specialLagnaCode(item), "lagna");
  });
  if (state.chart.karakamshaLagna) {
    addJaiminiMarker(markers, state.chart.karakamshaLagna.house, "KL", "lagna");
  }
  (state.chart.karakas || []).forEach((item) => {
    const planet = findPlanetByName(item.planet);
    addJaiminiMarker(markers, planet && planet.house, karakaCode(item), "karaka");
  });
  (state.chart.upagrahas || []).forEach((item) => {
    addJaiminiMarker(markers, item.house, upagrahaCode(item), "upagraha");
  });
  return markers;
}

function addJaiminiMarker(markers, house, label, type) {
  const houseNumber = Number(house);
  if (!Number.isInteger(houseNumber) || houseNumber < 1 || houseNumber > 12 || !label) return;
  if (markers.some((marker) => marker.house === houseNumber && marker.label === label && marker.type === type)) return;
  markers.push({ house: houseNumber, label, type });
}

function specialLagnaCode(item) {
  const codes = {
    arudha_lagna: "AL",
    upapada_lagna: "UL",
    karakamsha_lagna: "KL",
    varnada_lagna: "VL",
    hora_lagna: "HL",
    ghatika_lagna: "GL"
  };
  return codes[item.key] || item.key || item.name || "";
}

function karakaCode(item) {
  const codes = {
    atmakaraka: "AK",
    amatyakaraka: "AmK",
    bhratrikaraka: "BK",
    matrikaraka: "MK",
    putrakaraka: "PK",
    gnatikaraka: "GK",
    darakaraka: "DK"
  };
  return codes[item.key] || item.name || "";
}

function upagrahaCode(item) {
  const codes = {
    mandi: "Md",
    gulika: "Gk",
    dhuma: "Dh",
    vyatipata: "Vy",
    parivesha: "Pv",
    indrachapa: "Ic",
    upaketu: "Uk",
    kala: "Ka",
    mrityu: "Mr",
    yamaghantaka: "Yg",
    ardha_prahara: "Ap"
  };
  return codes[item.key] || planetShortName(item.name || item.key);
}

function findPlanetByName(name) {
  const target = String(name || "").toLowerCase();
  const chart = selectedDivisionalChart(state.chart.data);
  return (chart.planets || []).find((planet) =>
    String(planet.name || "").toLowerCase() === target ||
    String(planet.key || "").toLowerCase() === target
  );
}

function jaiminiDetailsPanel() {
  const padas = state.chart.padas || [];
  const specialLagnas = state.chart.specialLagnas || [];
  const karakas = state.chart.karakas || [];
  const upagrahas = state.chart.upagrahas || [];
  const sections = [
    {
      key: "padas",
      title: "Padas",
      columns: ["Code", "Name", "House", "Sign", "Lord"],
      rows: padas.map((item) => [
        jaiminiCodeLabel(item),
        item.name,
        item.house,
        item.sign,
        item.lord
      ])
    },
    {
      key: "specialLagnas",
      title: "Special Lagnas",
      columns: ["Code", "Name", "House", "Sign"],
      rows: specialLagnas.map((item) => [
        jaiminiCodeLabel(item),
        item.name,
        item.house,
        item.sign
      ])
    },
    {
      key: "karakas",
      title: "Karakas",
      columns: ["Karaka", "Planet", "Degree", "Rank"],
      rows: karakas.map((item) => [
        item.name,
        item.planet,
        item.degree_in_sign,
        item.rank
      ])
    },
    {
      key: "upagrahas",
      title: "Upagrahas",
      columns: ["Name", "House", "Sign", "Longitude"],
      rows: upagrahas.map((item) => [
        item.name,
        item.house,
        item.sign,
        item.longitude
      ])
    }
  ];
  const activeKey = sections.some((section) => section.key === state.chart.activeJaiminiDetail)
    ? state.chart.activeJaiminiDetail
    : sections[0].key;
  const activeSection = sections.find((section) => section.key === activeKey);
  return `
    <div class="planet-panel" id="div_rhs">
      <h3>${t("Jaimini Details")}</h3>
      <div class="detail-tab-bar">
        ${sections.map((section) => `
          <button class="detail-tab ${section.key === activeKey ? "active" : ""}" type="button" onclick="setJaiminiDetailTab('${section.key}')">
            ${t(section.title)}
          </button>
        `).join("")}
      </div>
      ${jaiminiSectionTable(activeSection.title, activeSection.columns, activeSection.rows)}
    </div>
  `;
}

function jaiminiCodeLabel(item) {
  const aliases = Array.isArray(item.aliases) && item.aliases.length ? ` (${item.aliases.join(", ")})` : "";
  return `${item.key || ""}${aliases}`;
}

function jaiminiSectionTable(title, columns, rows) {
  if (!rows.length) {
    return `<div class="empty-state">${t(title)} ${t("details are not available.")}</div>`;
  }
  return `
    <h4 class="detail-section-heading">${t(title)}</h4>
    <div class="table-wrap">
      <table class="data-table compact-table">
        <thead>
          <tr>${columns.map((column) => `<th>${t(column)}</th>`).join("")}</tr>
        </thead>
        <tbody>
          ${rows.map((row) => `
            <tr>${row.map((value, index) => `<td>${escapeHtml(formatDetailValue(value, columns[index]))}</td>`).join("")}</tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function divisionalChartOptions(chart) {
  const optionMap = new Map();
  divisionalChartCatalog.forEach((item) => {
    optionMap.set(item.key, { ...item, chart: item.key === "D1" && isRenderableChart(chart) ? chart : null });
  });

  [
    chart && chart.divisional_charts,
    chart && chart.divisionalCharts,
    chart && chart.divisions,
    chart && chart.vargas,
    chart && chart.charts
  ].forEach((collection) => addDivisionalChartCollection(optionMap, collection));

  Object.keys(chart || {}).forEach((key) => {
    if (/^D\d+$/i.test(key)) {
      addDivisionalChartOption(optionMap, key, chart[key]);
    }
  });

  return Array.from(optionMap.values()).sort((a, b) => divisionalChartNumber(a.key) - divisionalChartNumber(b.key));
}

function addDivisionalChartCollection(optionMap, collection) {
  if (Array.isArray(collection)) {
    collection.forEach((item) => {
      const key = divisionalChartKey(item && (item.key || item.code || item.name || item.division || item.varga || item.chart_type || item.chartType));
      const chart = item && (item.chart || item.data || item);
      addDivisionalChartOption(optionMap, key, chart);
    });
    return;
  }

  if (collection && typeof collection === "object") {
    Object.entries(collection).forEach(([key, value]) => {
      const chartKey = divisionalChartKey(key || (value && (value.key || value.code || value.name || value.division)));
      const chart = value && (value.chart || value.data || value);
      addDivisionalChartOption(optionMap, chartKey, chart);
    });
  }
}

function addDivisionalChartOption(optionMap, key, chart) {
  const chartKey = divisionalChartKey(key);
  const renderableChart = normalizeDivisionalChart(chart);
  if (!chartKey || !isRenderableChart(renderableChart)) return;
  const existing = optionMap.get(chartKey);
  optionMap.set(chartKey, {
    key: chartKey,
    label: existing ? existing.label : chartKey,
    chart: renderableChart
  });
}

function divisionalChartKey(value) {
  const text = String(value || "").trim().toUpperCase();
  const match = text.match(/^D\s*[-_]?\s*(\d+)$/) || text.match(/DIVISION(?:AL)?\s*[-_]?\s*(\d+)/);
  return match ? `D${Number(match[1])}` : /^D\d+$/.test(text) ? text : "";
}

function divisionalChartNumber(key) {
  return Number(String(key || "").replace(/\D/g, "")) || 0;
}

function isRenderableChart(chart) {
  return Boolean(chart && typeof chart === "object" && Array.isArray(chart.houses) && Array.isArray(chart.planets));
}

function normalizeDivisionalChart(chart) {
  if (!chart || typeof chart !== "object") return null;
  if (isRenderableChart(chart)) return chart;
  if (!Array.isArray(chart.planets) || !chart.ascendant) return chart;

  const ascendantSign = chart.ascendant.sign || (chart.ascendant.position && chart.ascendant.position.sign);
  const ascendantSignIndex = signIndexFromName(ascendantSign);
  if (ascendantSignIndex < 0) return chart;

  const houses = Array.from({ length: 12 }, (_, index) => {
    const signIndex = (ascendantSignIndex + index) % 12;
    return {
      number: index + 1,
      sign: signNameFromIndex(signIndex),
      sign_index: signIndex + 1
    };
  });
  const planets = chart.planets.map((planet) => ({
    ...planet,
    house: Number.isInteger(Number(planet.house))
      ? Number(planet.house)
      : houseFromSign(planet.position && planet.position.sign, ascendantSignIndex)
  }));

  return {
    ...chart,
    chart_type: chart.chart_type || chart.code || chart.name || "divisional",
    houses,
    planets,
    conditions: Array.isArray(chart.conditions) ? chart.conditions : []
  };
}

function houseFromSign(sign, ascendantSignIndex) {
  const planetSignIndex = signIndexFromName(sign);
  return planetSignIndex >= 0 ? ((planetSignIndex - ascendantSignIndex + 12) % 12) + 1 : "";
}

function signIndexFromName(sign) {
  return zodiacSigns().findIndex((item) => item.toLowerCase() === String(sign || "").toLowerCase());
}

function signNameFromIndex(index) {
  return zodiacSigns()[((index % 12) + 12) % 12] || "";
}

function zodiacSigns() {
  return ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];
}

function divisionalChartSelector(options) {
  const selected = options.some((option) => option.key === state.chart.selectedDivisionalChart)
    ? state.chart.selectedDivisionalChart
    : "D1";
  return `
    <div class="chart-selector chart-control">
      <label for="divisionalChartSelect">Divisional Chart</label>
      <select id="divisionalChartSelect" onchange="setDivisionalChart(this.value)">
        ${options.map((option) => `<option value="${escapeHtml(option.key)}" ${option.key === selected ? "selected" : ""}>${escapeHtml(option.label)}${option.chart ? "" : " (coming soon)"}</option>`).join("")}
      </select>
    </div>
  `;
}

function rotateLagnaSelector() {
  return `
    <div class="chart-selector chart-control">
      <label for="rotateLagnaSelect">Ascendant House</label>
      <select id="rotateLagnaSelect" onchange="setRotateLagna(this.value)">
        ${Array.from({ length: 12 }, (_, index) => {
          const value = String(index + 1);
          return `<option value="${value}" ${state.chart.rotateLagna === value ? "selected" : ""}>${value}</option>`;
        }).join("")}
      </select>
    </div>
  `;
}

function chartControlRow(divisionalOptions) {
  return `
    <div class="chart-control-row">
      ${divisionalChartSelector(divisionalOptions)}
      ${rotateLagnaSelector()}
    </div>
  `;
}

function northIndianChart(chart, divisionalOptions = [{ key: "D1", label: "D1", chart }], markers = []) {
  const rotateFromHouse = selectedRotateLagnaHouse();
  const houseMap = buildHouseMap(chart);
  const markerMap = buildJaiminiMarkerMap(markers);
  const cells = northIndianCells();
  return `
    ${chartControlRow(divisionalOptions)}
    <svg class="north-chart" viewBox="0 0 400 400" role="img" aria-label="North Indian diamond birth chart">
      ${cells.map((cell) => `
        <polygon class="chart-house-shape" points="${cell.points}"></polygon>
      `).join("")}
      <line class="chart-line" x1="0" y1="0" x2="400" y2="400"></line>
      <line class="chart-line" x1="400" y1="0" x2="0" y2="400"></line>
      <line class="chart-line" x1="200" y1="0" x2="400" y2="200"></line>
      <line class="chart-line" x1="400" y1="200" x2="200" y2="400"></line>
      <line class="chart-line" x1="200" y1="400" x2="0" y2="200"></line>
      <line class="chart-line" x1="0" y1="200" x2="200" y2="0"></line>
      ${cells.map((cell) => {
        const sourceHouse = rotatedHouseNumber(cell.house, rotateFromHouse);
        return chartHouseSvg(cell, houseMap[sourceHouse], markerMap[sourceHouse]);
      }).join("")}
    </svg>
    ${chartMarkerLegend()}
  `;
}

function buildJaiminiMarkerMap(markers) {
  const map = {};
  for (let house = 1; house <= 12; house += 1) {
    map[house] = [];
  }
  markers.forEach((marker) => {
    if (map[marker.house]) map[marker.house].push(marker);
  });
  return map;
}

function selectedRotateLagnaHouse() {
  const value = Number(state.chart.rotateLagna);
  return Number.isInteger(value) && value >= 1 && value <= 12 ? value : 1;
}

function rotatedHouseNumber(positionHouse, rotateFromHouse) {
  return ((rotateFromHouse + positionHouse - 2) % 12) + 1;
}

function northIndianCells() {
  return [
    { house: 1, points: "200,0 300,100 200,200 100,100", x: 200, y: 78 },
    { house: 12, points: "200,0 400,0 300,100", x: 318, y: 42 },
    { house: 11, points: "400,0 400,200 300,100", x: 356, y: 112 },
    { house: 10, points: "300,100 400,200 300,300 200,200", x: 318, y: 202 },
    { house: 9, points: "400,200 400,400 300,300", x: 356, y: 292 },
    { house: 8, points: "200,400 400,400 300,300", x: 318, y: 358 },
    { house: 7, points: "200,200 300,300 200,400 100,300", x: 200, y: 322 },
    { house: 6, points: "0,400 200,400 100,300", x: 82, y: 358 },
    { house: 5, points: "0,200 100,300 0,400", x: 44, y: 292 },
    { house: 4, points: "0,200 100,100 200,200 100,300", x: 82, y: 202 },
    { house: 3, points: "0,0 100,100 0,200", x: 44, y: 112 },
    { house: 2, points: "0,0 200,0 100,100", x: 82, y: 42 }
  ];
}

function buildHouseMap(chart) {
  const map = {};
  const conditionMap = {};
  (chart.conditions || []).forEach((condition) => {
    conditionMap[String(condition.planet_key || condition.planet || "").toLowerCase()] = condition;
  });
  for (let house = 1; house <= 12; house += 1) {
    const houseInfo = (chart.houses || []).find((item) => item.number === house);
    map[house] = {
      sign: houseInfo ? houseInfo.sign : "",
      planets: []
    };
  }
  if (map[1]) {
    map[1].planets.push(ascPlanet(chart));
  }
  (chart.planets || []).forEach((planet) => {
    if (map[planet.house]) {
      const key = String(planet.key || planet.name || "").toLowerCase();
      const name = String(planet.name || "").toLowerCase();
      map[planet.house].planets.push({
        ...planet,
        condition: conditionMap[key] || conditionMap[name] || {}
      });
    }
  });
  return map;
}

function chartHouseSvg(cell, info, markers = []) {
  const planets = info && info.planets ? info.planets : [];
  const planetY = clamp(cell.y + 4, 28, 346);
  return `
    <text class="chart-sign-number" x="${cell.x}" y="${cell.y - 16}" text-anchor="middle">${signNumber(info ? info.sign : "")}</text>
    <text class="chart-planet-label" x="${cell.x}" y="${planetY}" text-anchor="middle">
      ${svgPlanetLines(planets, cell.x, planetY)}
    </text>
    ${svgJaiminiMarkers(markers, cell)}
  `;
}

function svgJaiminiMarkers(markers, cell) {
  if (!markers || !markers.length) return "";
  const y = clamp(cell.y + 34, 44, 372);
  return `
    <text class="chart-jaimini-label" x="${cell.x}" y="${y}" text-anchor="middle">
      ${markers.slice(0, 8).map((marker, index) => `<tspan class="jaimini-marker-${marker.type}" x="${cell.x}" dy="${index === 0 ? 0 : 10}">${escapeHtml(marker.label)}</tspan>`).join("")}
    </text>
  `;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function signNumber(sign) {
  const index = signIndexFromName(sign);
  return index >= 0 ? index + 1 : "";
}

function svgPlanetLines(planets, x, y) {
  return planets.slice(0, 6).map((planet, index) => {
    const markers = planetMarkers(planet);
    const markerText = [...markers.red, ...markers.neutral].join("");
    const planetColor = planetLabelColor(planet);
    const lineY = y + index * 12;
    const degreeText = planetDegreeText(planet);
    return `<tspan x="${x}" y="${lineY}"><title>${escapeHtml(planetTooltipText(planet))}</title><tspan style="fill: ${planetColor};">${escapeHtml(t(planetShortName(planet.name)))}</tspan>${markerText ? `<tspan class="chart-planet-marker">${escapeHtml(markerText)}</tspan>` : ""}${degreeText ? `<tspan class="chart-planet-degree" dx="2" dy="-5">${escapeHtml(degreeText)}</tspan><tspan dy="5"></tspan>` : ""}</tspan>`;
  }).join("");
}

function planetDegreeText(planet) {
  const degree = planet && planet.position ? Number(planet.position.degrees_in_sign) : NaN;
  return Number.isFinite(degree) ? String(Math.trunc(degree)) : "";
}

function planetTooltipText(planet) {
  const position = planet.position || {};
  const markers = planetMarkers(planet);
  const markerText = [...markers.red, ...markers.neutral].join("");
  const lines = [
    `${t("Planet")}: ${t(planet.name || "")}${markerText ? ` ${markerText}` : ""}`,
    `${t("House")}: ${planet.house || ""}`,
    `${t("Sign")}: ${t(position.sign || "")}`,
    `${t("Degree")}: ${formatNumber(position.degrees_in_sign)}`,
    `${t("Nakshatra")}: ${position.nakshatra || ""}`,
    `${t("Pada")}: ${position.pada || ""}`
  ];
  if (planet.is_retrograde) lines.push(t("Retrograde"));
  if (planet.is_combust || (planet.condition && planet.condition.is_combust)) lines.push(t("Combust"));
  return lines.filter((line) => !line.endsWith(": ")).join("\n");
}

function ascPlanet(chart) {
  const houseInfo = (chart.houses || []).find((item) => item.number === 1) || {};
  const ascendant = chart.ascendant || chart.asc || chart.lagna || {};
  const ascPosition = ascendant.position || ascendant;
  const degree = firstFiniteNumber(
    ascPosition.degrees_in_sign,
    ascPosition.degree_in_sign,
    ascPosition.degree,
    chart.ascendant_degrees_in_sign,
    chart.ascendant_degree,
    chart.lagna_degrees_in_sign,
    chart.lagna_degree
  );
  return {
    key: "asc",
    name: "Asc",
    house: 1,
    position: {
      sign: ascPosition.sign || houseInfo.sign || "",
      degrees_in_sign: degree,
      nakshatra: ascPosition.nakshatra || "",
      pada: ascPosition.pada || ""
    }
  };
}

function firstFiniteNumber(...values) {
  for (const value of values) {
    if (value === null || value === undefined || value === "") continue;
    const number = Number(value);
    if (Number.isFinite(number)) return number;
  }
  return "";
}

function planetShortName(name) {
  const shortNames = {
    sun: "Su",
    moon: "Mo",
    mars: "Ma",
    mercury: "Me",
    jupiter: "Ju",
    venus: "Ve",
    saturn: "Sa",
    rahu: "Ra",
    ketu: "Ke",
    mandi: "Md",
    gulika: "Gk",
    asc: "Asc"
  };
  return shortNames[String(name || "").toLowerCase()] || String(name || "").slice(0, 2);
}

function planetLabelColor(planet) {
  const key = String(planet.key || planet.name || "").toLowerCase();
  const colors = {
    sun: "#d97706",
    moon: "#2563eb",
    mars: "#dc2626",
    mercury: "#059669",
    jupiter: "#7c3aed",
    venus: "#db2777",
    saturn: "#475569",
    rahu: "#0f766e",
    ketu: "#9333ea",
    mandi: "#6b7280",
    gulika: "#854d0e",
    asc: "#111827"
  };
  return colors[key] || "#7f1d1d";
}

function planetMarkers(planet) {
  const condition = planet.condition || {};
  const red = [];
  const neutral = [];
  if (planet.is_retrograde) red.push("*");
  if (condition.is_combust || planet.is_combust) red.push("^");
  if (condition.is_exalted || planet.is_exalted) red.push("\u2191");
  if (condition.is_debilitated || planet.is_debilitated) red.push("\u2193");
  if (condition.is_vargottama || condition.is_vargottam || planet.is_vargottama || planet.is_vargottam) neutral.push("\u25A1");
  return { red, neutral };
}

function chartMarkerLegend() {
  return `
    <div class="chart-marker-legend">
      <span><strong>*</strong> - ${t("Retrograde")}</span>
      <span><strong>^</strong> - ${t("Combust")}</span>
      <span><strong>&uarr;</strong> - ${t("Exalted")}</span>
      <span><strong>&darr;</strong> - ${t("Debilitated")}</span>
      <span><strong>&#9633;</strong> - ${t("Vargottama")}</span>
    </div>
  `;
}

function planetNameWithMarkers(planet) {
  const markers = planetMarkers(planet);
  const markerText = [...markers.red, ...markers.neutral].join("");
  return `${escapeHtml(t(planet.name))}${markerText ? `<span class="planet-detail-marker">${escapeHtml(markerText)}</span>` : ""}`;
}

function unavailableDivisionalChartPanel(selected, options) {
  return `
    <div class="chart-placeholder">
      ${chartControlRow(options)}
      <div class="empty-state">
        ${escapeHtml(selected.label)} chart data is not available yet. The selector is ready for backend integration.
      </div>
    </div>
  `;
}

function unavailablePlanetDetailsPanel(selected) {
  return `
    <div class="planet-panel" id="div_rhs">
      <h3>${escapeHtml(selected.label)} Planet Details</h3>
      <div class="empty-state">Planet details will appear here after ${escapeHtml(selected.key)} data is connected.</div>
    </div>
  `;
}

function futureAnalysisPanel(title, items) {
  return `
    <div class="analysis-placeholder">
      <h3>${escapeHtml(title)}</h3>
      <div class="analysis-grid">
        ${items.map((item) => `
          <div class="analysis-item">
            <strong>${escapeHtml(item)}</strong>
            <span>Provision ready</span>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

function planetDetailsTable(chart, title = "Planet Details") {
  const planets = [ascPlanet(chart), ...(chart.planets || [])];
  return `
    <div class="planet-panel" id="div_rhs">
      <h3>${escapeHtml(t(title))} ${t("Planet Details")}</h3>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>${t("Planet")}</th>
              <th>${t("House")}</th>
              <th>${t("Sign")}</th>
              <th>${t("Degree")}</th>
              <th>${t("Nakshatra")}</th>
              <th>${t("Pada")}</th>
            </tr>
          </thead>
          <tbody>
            ${planets.map((planet) => `
              <tr>
                <td>${planetNameWithMarkers(planet)}</td>
                <td>${escapeHtml(planet.house)}</td>
                <td>${escapeHtml(t(planet.position && planet.position.sign ? planet.position.sign : ""))}</td>
                <td>${formatNumber(planet.position && planet.position.degrees_in_sign)}</td>
                <td>${escapeHtml(planet.position && planet.position.nakshatra ? planet.position.nakshatra : "")}</td>
                <td>${escapeHtml(planet.position && planet.position.pada ? planet.position.pada : "")}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function panchangPanel(panchanga) {
  if (!panchanga) {
    return `<div class="empty-state">Panchang details are not available for this chart.</div>`;
  }
  const rows = [
    ["Tithi", panchanga.tithi],
    ["Paksha", panchanga.paksha],
    ["Tithi Elapsed", `${formatNumber(panchanga.tithi_elapsed_percentage)}%`],
    ["Tithi Remaining", `${formatNumber(panchanga.tithi_remaining_percentage)}%`],
    ["Vara", panchanga.vara],
    ["Nakshatra", panchanga.nakshatra],
    ["Pada", panchanga.pada],
    ["Yoga", panchanga.yoga],
    ["Karana", panchanga.karana]
  ];
  return infoTable("Panchang Details", rows);
}

function shadbalPanel(strengths) {
  if (!strengths.length) {
    return `<div class="empty-state">Shadbal details are not available for this chart yet.</div>`;
  }
  const tabs = shadbalTabs();
  const activeKey = tabs.some((tab) => tab.key === state.chart.activeShadbalDetail)
    ? state.chart.activeShadbalDetail
    : tabs[0].key;
  const activeTab = tabs.find((tab) => tab.key === activeKey);
  const table = shadbalDetailTable(activeKey, strengths, activeTab.label);
  return `
    <div class="planet-panel">
      <h3>Shadbal / Planet Strengths</h3>
      <div class="detail-tab-bar">
        ${tabs.map((tab) => `
          <button class="detail-tab ${tab.key === activeKey ? "active" : ""}" type="button" onclick="setShadbalDetailTab('${tab.key}')">
            ${t(tab.label)}
          </button>
        `).join("")}
      </div>
      ${table}
    </div>
  `;
}

function shadbalDetailTable(activeKey, strengths, activeLabel) {
  if (activeKey === "sthana_bala") {
    return sthanBalDetailTable(state.chart.sthanBal || []);
  }
  if (activeKey === "kala_bala") {
    return kalaBalDetailTable(state.chart.kalaBal || []);
  }
  if (activeKey === "chesta_bala") {
    return cheshtaBalDetailTable(state.chart.cheshtaBal || []);
  }
  return shadbalComponentTable(strengths, activeKey, activeLabel);
}

function sthanBalDetailTable(rows) {
  if (!rows.length) {
    return `<div class="empty-state">${t("Sthan Bala")} ${t("details are not available.")}</div>`;
  }
  return `
    <div class="table-wrap">
      <table class="data-table compact-table bala-detail-table">
        <thead>
          <tr>
            <th>${t("Planet")}</th>
            <th>${t("Sthana Bala")}</th>
            <th>${t("Uchcha")}</th>
            <th>${t("Saptavargaja")}</th>
            <th>${t("Oja Yugma")}</th>
            <th>${t("Kendra")}</th>
            <th>${t("Drekkana")}</th>
          </tr>
        </thead>
        <tbody>
          ${rows.map((item) => `
            <tr>
              <td>${escapeHtml(t(item.planet))}</td>
              <td>${formatNumber(item.sthana_bala)}</td>
              <td>${formatNumber(item.uchcha)}</td>
              <td>${formatNumber(item.saptavargaja)}</td>
              <td>${formatNumber(item.oja_yugma)}</td>
              <td>${formatNumber(item.kendra)}</td>
              <td>${formatNumber(item.drekkana)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function kalaBalDetailTable(rows) {
  if (!rows.length) {
    return `<div class="empty-state">${t("Kala Bala")} ${t("details are not available.")}</div>`;
  }
  return `
    <div class="table-wrap">
      <table class="data-table compact-table bala-detail-table">
        <thead>
          <tr>
            <th>${t("Planet")}</th>
            <th>${t("Kaala Bala")}</th>
            <th>${t("Natonnata")}</th>
            <th>${t("Paksha")}</th>
            <th>${t("Tribhaga")}</th>
            <th>${t("Abda")}</th>
            <th>${t("Maasa")}</th>
            <th>${t("Vaara")}</th>
            <th>${t("Hora")}</th>
            <th>${t("Ayana")}</th>
            <th>${t("Yuddha")}</th>
          </tr>
        </thead>
        <tbody>
          ${rows.map((item) => `
            <tr>
              <td>${escapeHtml(t(item.planet))}</td>
              <td>${formatNumber(item.kala_bala)}</td>
              <td>${formatNumber(item.natonnata)}</td>
              <td>${formatNumber(item.paksha)}</td>
              <td>${formatNumber(item.tribhaga)}</td>
              <td>${formatNumber(item.abda)}</td>
              <td>${formatNumber(item.maasa)}</td>
              <td>${formatNumber(item.vaara)}</td>
              <td>${formatNumber(item.hora)}</td>
              <td>${formatNumber(item.ayana)}</td>
              <td>${formatNumber(item.yuddha)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function cheshtaBalDetailTable(rows) {
  if (!rows.length) {
    return `<div class="empty-state">${t("Chesta Bala")} ${t("details are not available.")}</div>`;
  }
  return `
    <div class="table-wrap">
      <table class="data-table compact-table bala-detail-table">
        <thead>
          <tr>
            <th>${t("Planet")}</th>
            <th>${t("Cheshta Bala")}</th>
            <th>${t("Rupa")}</th>
            <th>${t("Daily Motion")}</th>
            <th>${t("Retrograde")}</th>
            <th>${t("Solar Elongation")}</th>
            <th>${t("Cheshta Kendra")}</th>
          </tr>
        </thead>
        <tbody>
          ${rows.map((item) => `
            <tr>
              <td>${escapeHtml(t(item.planet))}</td>
              <td>${formatNumber(item.cheshta_bala)}</td>
              <td>${formatNumber(item.rupa)}</td>
              <td>${formatNumber(item.daily_motion)}</td>
              <td>${item.is_retrograde ? t("Yes") : t("No")}</td>
              <td>${formatNumber(item.solar_elongation)}</td>
              <td>${formatNumber(item.cheshta_kendra)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function shadbalComponentTable(strengths, activeKey, activeLabel) {
  const isDigBala = activeKey === "dig_bala";
  return `
    <div class="table-wrap">
      <table class="data-table compact-table ${isDigBala ? "bala-detail-table" : ""}">
        <thead>
          <tr>
            <th>${t("Planet")}</th>
            <th>${t(activeLabel)}</th>
            <th>${t("Rupa")}</th>
            ${isDigBala ? "" : `<th>${t("Total Score")}</th><th>${t("Grade")}</th>`}
          </tr>
        </thead>
        <tbody>
          ${strengths.map((item) => `
            <tr>
              <td>${escapeHtml(t(item.planet))}</td>
              <td>${formatNumber(shadbalComponentValue(item, activeKey))}</td>
              <td>${formatNumber(shadbalComponentRupa(item, activeKey))}</td>
              ${isDigBala ? "" : `<td>${formatNumber(item.score)}</td><td>${escapeHtml(item.grade)}</td>`}
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function shadbalTabs() {
  return [
    { key: "sthana_bala", label: "Sthan Bala" },
    { key: "dig_bala", label: "Dig Bala" },
    { key: "kala_bala", label: "Kala Bala" },
    { key: "chesta_bala", label: "Chesta Bala" },
    { key: "naisargika_bala", label: "Naisargika Bala" },
    { key: "drik_bala", label: "Drik Bala" }
  ];
}

function shadbalComponentValue(item, key) {
  return item.components && item.components[key] !== undefined ? item.components[key] : "";
}

function shadbalComponentRupa(item, key) {
  const value = shadbalComponentValue(item, key);
  return value === "" ? "" : Number(value) / 60;
}

function infoTable(title, rows) {
  return `
    <div class="planet-panel">
      <h3>${title}</h3>
      <div class="table-wrap">
        <table class="data-table info-table">
          <tbody>
            ${rows.map(([label, value]) => `
              <tr>
                <th>${escapeHtml(label)}</th>
                <td>${escapeHtml(value ?? "")}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function formatNumber(value) {
  if (value === null || value === undefined || value === "") return "";
  const number = Number(value);
  return Number.isFinite(number) ? number.toFixed(2) : "";
}

function formatDetailValue(value, column = "") {
  if (value === null || value === undefined || value === "") return "";
  const number = Number(value);
  if (Number.isFinite(number) && String(value).trim() !== "") {
    return ["House", "Rank"].includes(column) ? String(Math.trunc(number)) : number.toFixed(2);
  }
  return t(String(value));
}

async function deleteKundali(index) {
  const item = state.kundali.items[index];
  if (!item || !confirm(`Delete kundali for ${item.name}?`)) {
    return;
  }
  state.kundali.loading = "delete";
  state.kundali.message = "";
  state.kundali.ok = false;
  renderApp();
  try {
    await apiPost("/v1/kundalis/deleteKundali", {
      email_id: state.session.client.email_id,
      name: item.name
    });
    state.kundali.items = [];
    state.kundali.listLoaded = false;
    state.kundali.loading = "";
    state.kundali.message = "Kundali deleted successfully.";
    state.kundali.ok = true;
    location.hash = "#/view-kundali";
    if (state.kundali.searchQuery.length >= 3) {
      await searchKundalis();
    } else {
      renderApp();
    }
  } catch (error) {
    state.kundali.loading = "";
    state.kundali.message = error.message;
    state.kundali.ok = false;
    renderApp();
  }
}

function logout() {
  state.session = null;
  localStorage.removeItem(SESSION_KEY);
  location.hash = "";
  render();
}

window.addEventListener("hashchange", render);
window.setLanguage = setLanguage;
window.toggleMode = toggleMode;
window.logout = logout;
window.goAddCityForKundali = goAddCityForKundali;
window.cancelKundaliEdit = cancelKundaliEdit;
window.openKundaliChart = openKundaliChart;
window.setChartView = setChartView;
window.setDivisionalChart = setDivisionalChart;
window.setRotateLagna = setRotateLagna;
window.setJaiminiDetailTab = setJaiminiDetailTab;
window.setShadbalDetailTab = setShadbalDetailTab;
window.moveTransit = moveTransit;
window.resetTransitToNow = resetTransitToNow;
window.setTransitPlanet = setTransitPlanet;
window.editKundali = editKundali;
window.deleteKundali = deleteKundali;
window.changeKundaliPage = changeKundaliPage;
window.resetKundaliListView = resetKundaliListView;
window.togglePlanetsMenu = togglePlanetsMenu;
window.closePlanetsMenu = closePlanetsMenu;
window.selectPlanetMenu = selectPlanetMenu;
startApp();
