// ================================================================
// DEFAULT WEBSITE LIBRARY
// Add or edit defaults here. Changes made in the WebDeck interface are
// saved locally in the browser and do not require an account or database.
// ================================================================
const defaultWebsites = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    url: "https://chatgpt.com/",
    image: "icons/chatgpt.svg",
    category: "Productivity",
    description: "Think, write, learn, and build with ChatGPT.",
    color: "#10a37f",
    secondary: "#74e8c4",
    tertiary: "#0f766e",
    artwork: "",
    favorite: true,
    openedAt: 0,
  },
  {
    id: "letterboxd",
    name: "Letterboxd",
    url: "https://letterboxd.com/",
    image: "icons/letterboxd.svg",
    category: "Tracking",
    description: "Track films, save your watchlist, and discover what to watch next.",
    color: "#00e054",
    secondary: "#ff8000",
    tertiary: "#40bcf4",
    artwork: "",
    favorite: false,
    openedAt: 0,
  },
  {
    id: "anilist",
    name: "AniList",
    url: "https://anilist.co/",
    image: "icons/anilist.svg",
    category: "Tracking",
    description: "Discover anime and manga and track your progress.",
    color: "#02a9ff",
    secondary: "#3db4f2",
    tertiary: "#6475a6",
    artwork: "",
    favorite: false,
    openedAt: 0,
  },
  {
    id: "backloggd",
    name: "Backloggd",
    url: "https://www.backloggd.com/",
    image: "icons/backloggd.svg",
    category: "Tracking",
    description: "Keep a journal of the games you play and curate your backlog.",
    color: "#70b65a",
    secondary: "#3b8eea",
    tertiary: "#e8f4e3",
    artwork: "",
    favorite: false,
    openedAt: 0,
  },
  {
    id: "youtube",
    name: "YouTube",
    url: "https://www.youtube.com/",
    image: "icons/youtube.svg",
    category: "Entertainment",
    description: "Watch videos, music, creators, and live streams.",
    color: "#ff0033",
    secondary: "#ff5d73",
    tertiary: "#ffffff",
    artwork: "",
    favorite: true,
    openedAt: 0,
  },
  {
    id: "spotify",
    name: "Spotify",
    url: "https://open.spotify.com/",
    image: "icons/spotify.svg",
    category: "Media",
    description: "Open your albums, playlists, podcasts, and mixes.",
    color: "#1ed760",
    secondary: "#62f28f",
    tertiary: "#b8ffce",
    artwork: "",
    favorite: true,
    openedAt: 0,
  },
  {
    id: "notion",
    name: "Notion",
    url: "https://www.notion.so/",
    image: "icons/notion.svg",
    category: "Productivity",
    description: "Your connected workspace for notes, projects, and plans.",
    color: "#f7f7f5",
    secondary: "#b9b9b7",
    tertiary: "#ffffff",
    artwork: "",
    favorite: false,
    openedAt: 0,
  },
  {
    id: "github",
    name: "GitHub",
    url: "https://github.com/",
    image: "icons/github.svg",
    category: "Development",
    description: "Build, ship, and maintain software.",
    color: "#ffffff",
    secondary: "#a371f7",
    tertiary: "#58a6ff",
    artwork: "",
    favorite: true,
    openedAt: 0,
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    url: "https://www.linkedin.com/",
    image: "icons/linkedin.svg",
    category: "Productivity",
    description: "Connect with your network and keep up with professional opportunities.",
    color: "#0a66c2",
    secondary: "#70b5f9",
    tertiary: "#dce6f1",
    artwork: "",
    favorite: false,
    openedAt: 0,
  },
  {
    id: "claude",
    name: "Claude",
    url: "https://claude.ai/",
    image: "icons/claude.svg",
    category: "Productivity",
    description: "Think, create, analyse, and collaborate with Claude.",
    color: "#d97757",
    secondary: "#f0a27e",
    tertiary: "#f3d6c8",
    artwork: "",
    favorite: false,
    openedAt: 0,
  },
  {
    id: "vscode",
    name: "VS Code Web",
    url: "https://vscode.dev/",
    image: "icons/vscode.svg",
    category: "Development",
    description: "Open a lightweight code editor directly in your browser.",
    color: "#23a8f2",
    secondary: "#75d5ff",
    tertiary: "#007acc",
    artwork: "",
    favorite: false,
    openedAt: 0,
  },
  {
    id: "gmail",
    name: "Gmail",
    url: "https://mail.google.com/",
    image: "icons/gmail.svg",
    category: "Productivity",
    description: "Read, organise, and reply to your email.",
    color: "#ea4335",
    secondary: "#fbbc04",
    tertiary: "#4285f4",
    artwork: "",
    favorite: false,
    openedAt: 0,
  },
  {
    id: "calendar",
    name: "Google Calendar",
    url: "https://calendar.google.com/",
    image: "icons/calendar.svg",
    category: "Productivity",
    description: "See your schedule and keep every commitment in view.",
    color: "#4285f4",
    secondary: "#34a853",
    tertiary: "#fbbc04",
    artwork: "",
    favorite: false,
    openedAt: 0,
  },
  {
    id: "drive",
    name: "Google Drive",
    url: "https://drive.google.com/",
    image: "icons/drive.svg",
    category: "Productivity",
    description: "Access your files, folders, and shared documents.",
    color: "#0f9d58",
    secondary: "#4285f4",
    tertiary: "#fbbc04",
    artwork: "",
    favorite: false,
    openedAt: 0,
  },
  {
    id: "canva",
    name: "Canva",
    url: "https://www.canva.com/",
    image: "icons/canva.svg",
    category: "Creative",
    description: "Design graphics, presentations, and social content.",
    color: "#00c4cc",
    secondary: "#7d2ae8",
    tertiary: "#b44cff",
    artwork: "",
    favorite: false,
    openedAt: 0,
  },
  {
    id: "reddit",
    name: "Reddit",
    url: "https://www.reddit.com/",
    image: "icons/reddit.svg",
    category: "Entertainment",
    description: "Browse communities, conversations, and news.",
    color: "#ff4500",
    secondary: "#ff8b60",
    tertiary: "#ffffff",
    artwork: "",
    favorite: false,
    openedAt: 0,
  },
  {
    id: "figma",
    name: "Figma",
    url: "https://www.figma.com/",
    image: "icons/figma.svg",
    category: "Creative",
    description: "Design interfaces and collaborate in the browser.",
    color: "#a259ff",
    secondary: "#ff7262",
    tertiary: "#1abcfe",
    artwork: "",
    favorite: false,
    openedAt: 0,
  },
];

const STORAGE_KEY = "webdeck-library-v3";
const PREFERENCES_KEY = "webdeck-view-preferences-v1";
const categoryConfig = {
  All: { icon: "◈" },
  Favourites: { icon: "★" },
  Tracking: { icon: "◐" },
  Media: { icon: "◉" },
  Productivity: { icon: "◆" },
  Development: { icon: "⌘" },
  Entertainment: { icon: "✦" },
  Creative: { icon: "✎" },
};
const $ = (selector) => document.querySelector(selector);
const grids = { all: $("#websiteGrid"), favorites: $("#favoritesGrid") };
const nav = $("#categoryNav"),
  searchInput = $("#searchInput"),
  clearSearch = $("#clearSearch"),
  emptyState = $("#emptyState"),
  resultCount = $("#resultCount"),
  filterLabel = $("#filterLabel"),
  sidebar = $("#sidebar"),
  scrim = $("#sidebarScrim"),
  menuButton = $("#menuButton"),
  dialog = $("#siteDialog"),
  form = $("#siteForm"),
  toolsDialog = $("#toolsDialog"),
  cardMenu = $("#cardMenu"),
  toast = $("#toast"),
  sortSelect = $("#sortSelect"),
  densityToggle = $("#densityToggle");
const sortModes = ["library", "name", "category", "favorites"];
let storageLocked = false;
let storedSnapshot = null;
let websites = loadLibrary();
let savedLibrary = JSON.stringify(websites);
const savedPreferences = loadPreferences();
let activeCategory = "All";
let sortMode = sortModes.includes(savedPreferences.sortMode) ? savedPreferences.sortMode : "library";
let compactView = !!savedPreferences.compactView;
let visibleSites = [];
let editingSite = null;
let currentMenuSiteId = null;
let toastTimer;
let draggedSiteId = null;

function cleanImage(value) {
  if (!value) return "";
  if (value === "https://cdn.simpleicons.org/linkedin/0A66C2") return "icons/linkedin.svg";
  if (typeof value !== "string") throw new Error("Invalid image.");
  if (/^icons\/[a-z0-9-]+\.(png|svg)$/i.test(value)) {
    const icon = value.replace(/\.png$/i, ".svg");
    return defaultWebsites.some((site) => site.image === icon) ? icon : "";
  }
  if (/^data:image\/[a-z0-9.+-]+;base64,/i.test(value))
    return value;
  return validateUrl(value);
}

function cleanSite(site) {
  const name = String(site?.name || "").trim(),
    category = String(site?.category ?? "Other").trim();
  if (!name || !category) throw new Error("Each website needs a name and category.");
  if (["All", "Favourites"].includes(category))
    throw new Error("Choose a category other than All or Favourites.");
  return {
    id: String(site.id || crypto.randomUUID()),
    name,
    category,
    url: validateUrl(site.url),
    image: cleanImage(site.image),
    artwork: cleanImage(site.artwork),
    description: String(site.description || ""),
    favorite: !!site.favorite,
    openedAt: Number(site.openedAt) || 0,
    color: safeColor(site.color),
    secondary: safeColor(site.secondary || site.color),
    tertiary: safeColor(site.tertiary || site.secondary || site.color),
  };
}

function warnStorage(message) {
  $("#storageWarning").textContent = message;
  $("#storageWarning").hidden = false;
}

function loadLibrary() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    storedSnapshot = raw;
    if (raw === null) return structuredClone(defaultWebsites);
    const library = JSON.parse(raw).map(cleanSite);
    if (new Set(library.map((site) => site.id)).size !== library.length) throw new Error();
    return library;
  } catch {
    storageLocked = true;
    warnStorage(
      "Cannot read your library. Showing starter sites read-only. Check browser storage before reloading.",
    );
    return structuredClone(defaultWebsites);
  }
}

// Roll back in-memory edits too, so a later action cannot commit a failed save.
function saveLibrary() {
  try {
    if (!storageLocked && localStorage.getItem(STORAGE_KEY) !== storedSnapshot) {
      storageLocked = true;
      warnStorage("Your library changed in another tab. Reload before making changes.");
    }
    if (storageLocked) throw new Error();
    const next = JSON.stringify(websites);
    localStorage.setItem(STORAGE_KEY, next);
    storedSnapshot = savedLibrary = next;
    return true;
  } catch {
    websites = JSON.parse(savedLibrary);
    renderAll();
    showToast(
      storageLocked
        ? "Library is read-only. Check browser storage."
        : "Could not save. Check browser storage or try smaller images.",
    );
    return false;
  }
}

function loadPreferences() {
  try {
    return JSON.parse(localStorage.getItem(PREFERENCES_KEY)) || {};
  } catch {
    return {};
  }
}
function savePreferences() {
  try {
    localStorage.setItem(PREFERENCES_KEY, JSON.stringify({ sortMode, compactView }));
  } catch {
    warnStorage("View preferences could not be saved.");
  }
}
function applyViewPreferences() {
  sortSelect.value = sortMode;
  document.body.classList.toggle("compact-view", compactView);
  densityToggle.setAttribute("aria-pressed", String(compactView));
  densityToggle.title = compactView ? "Use comfortable view" : "Use compact view";
  densityToggle.querySelector(".density-label").textContent = compactView ? "Comfortable" : "Compact";
}

function openLibraryTools() {
  $("#exportLibraryButton").disabled = storageLocked;
  $("#backupCount").textContent =
    `${websites.length} ${websites.length === 1 ? "website" : "websites"} ready`;
  toolsDialog.showModal();
}
function closeLibraryTools() {
  toolsDialog.close();
  $("#importLibraryInput").value = "";
}
function exportLibrary() {
  const backup = {
    app: "WebDeck",
    version: 1,
    exportedAt: new Date().toISOString(),
    websites,
    preferences: { sortMode, compactView },
  };
  const url = URL.createObjectURL(new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `webdeck-backup-${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  URL.revokeObjectURL(url);
  showToast("WebDeck backup downloaded");
}
async function importLibrary(file) {
  try {
    if (file.size > 16 * 1024 * 1024) throw new Error("Choose a backup under 16 MiB.");
    let backup;
    try {
      backup = JSON.parse(await file.text());
    } catch {
      throw new Error("Choose a valid JSON backup.");
    }
    const incoming = Array.isArray(backup) ? backup : backup?.websites;
    if (!Array.isArray(incoming) || !incoming.length)
      throw new Error("That file does not contain any websites.");
    const clean = incoming.map(cleanSite);
    const merged = [...websites];
    for (const site of clean) {
      const byId = merged.findIndex((item) => item.id === site.id);
      const byUrl = merged.findIndex((item) => item.url === site.url);
      if (byId >= 0) merged[byId] = site;
      else if (byUrl >= 0) merged[byUrl] = { ...site, id: merged[byUrl].id };
      else merged.push(site);
    }
    websites = merged;
    if (!saveLibrary()) return;
    if (backup.preferences) {
      if (sortModes.includes(backup.preferences.sortMode)) sortMode = backup.preferences.sortMode;
      compactView = !!backup.preferences.compactView;
      savePreferences();
      applyViewPreferences();
    }
    closeLibraryTools();
    renderAll();
    showToast(`${clean.length} ${clean.length === 1 ? "website" : "websites"} imported`);
  } catch (error) {
    showToast(error.message || "Could not import that backup.");
  } finally {
    $("#importLibraryInput").value = "";
  }
}

function escapeHtml(value = "") {
  return String(value).replace(
    /[&<>"']/g,
    (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[char],
  );
}
function safeColor(value) {
  return /^#[0-9a-f]{6}$/i.test(value || "") ? value : "#173653";
}
function fallbackIcon(url) {
  try {
    return `https://www.google.com/s2/favicons?sz=256&domain_url=${encodeURIComponent(new URL(url).origin)}`;
  } catch {
    return "";
  }
}
function siteDomain(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "Website";
  }
}

function renderCard(site, index = 0, showShortcut = false) {
  const artwork = site.artwork
    ? `<img class="card-artwork" src="${escapeHtml(site.artwork)}" alt="" loading="lazy">`
    : "";
  const shortcut =
    showShortcut && index < 9 ? `<span class="shortcut-hint" aria-hidden="true">${index + 1}</span>` : "";
  const canMove = showShortcut && sortMode === "library";
  const moveButton = canMove
    ? `<button class="card-drag" type="button" draggable="true" aria-label="Move ${escapeHtml(site.name)}. Use drag and drop, or arrow keys." title="Drag to move">⠿</button>`
    : "";
  return `<article class="website-card ${canMove ? "is-movable" : ""}" data-site-id="${escapeHtml(site.id)}" style="--card-accent:${safeColor(site.color)};--card-secondary:${safeColor(site.secondary || site.color)};--card-tertiary:${safeColor(site.tertiary || site.secondary || site.color)};--custom-bg:${safeColor(site.color)};animation-delay:${Math.min(index * 35, 210)}ms">
    <span class="card-accent-bar" aria-hidden="true"></span>
    <div class="card-controls">${moveButton}<button class="card-star ${site.favorite ? "active" : ""}" type="button" aria-label="${site.favorite ? "Remove" : "Add"} ${escapeHtml(site.name)} ${site.favorite ? "from" : "to"} favourites">${site.favorite ? "★" : "☆"}</button><button class="card-menu-button" type="button" aria-label="More options for ${escapeHtml(site.name)}">•••</button></div>
    <div class="card-art ${site.image ? "" : "logo-missing"}">${artwork}<div class="artwork-shade"></div>${shortcut}${site.image ? `<img class="site-logo" src="${escapeHtml(site.image)}" alt="" loading="lazy">` : ""}<span class="logo-fallback" aria-hidden="true">${escapeHtml(site.name.charAt(0))}</span></div>
    <div class="card-content"><div class="card-meta"><h3>${escapeHtml(site.name)}</h3><span class="card-open-label" aria-hidden="true">OPEN ↗</span></div><div class="card-secondary"><p class="card-category">${escapeHtml(site.category)}</p><span class="card-domain">${escapeHtml(siteDomain(site.url))}</span></div><p class="card-description">${escapeHtml(site.description || `Open ${site.name} from WebDeck.`)}</p></div>
    <a class="card-open-link" href="${escapeHtml(site.url)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${escapeHtml(site.name)} in a new tab" title="Open ${escapeHtml(site.name)}"></a>
  </article>`;
}

function hydrateCards(container) {
  container
    .querySelectorAll(".site-logo")
    .forEach((image) =>
      image.addEventListener("error", () => image.closest(".card-art").classList.add("logo-missing"), {
        once: true,
      }),
    );
  container
    .querySelectorAll(".card-open-link")
    .forEach((link) =>
      link.addEventListener("click", () =>
        markSiteOpened(link.closest(".website-card")?.dataset.siteId, link.closest(".website-card")),
      ),
    );
}

function renderCategories() {
  const siteCategories = [...new Set(websites.map((site) => site.category))].sort();
  const categories = [
    "All",
    "Favourites",
    ...siteCategories.sort((a, b) => (a === "Tracking" ? -1 : b === "Tracking" ? 1 : a.localeCompare(b))),
  ];
  nav.innerHTML = categories
    .map((category) => {
      const count =
        category === "All"
          ? websites.length
          : category === "Favourites"
            ? websites.filter((site) => site.favorite).length
            : websites.filter((site) => site.category === category).length;
      const icon = categoryConfig[category]?.icon || "◇";
      return `<button class="category-button ${category === activeCategory ? "active" : ""}" data-category="${escapeHtml(category)}" type="button" aria-pressed="${category === activeCategory}"><span class="category-icon" aria-hidden="true">${icon}</span><span class="category-name">${category === "All" ? "All websites" : escapeHtml(category)}</span><span class="category-count">${count}</span></button>`;
    })
    .join("");
  $("#categoryOptions").innerHTML = siteCategories
    .map((category) => `<option value="${escapeHtml(category)}"></option>`)
    .join("");
}

function renderQuickSections() {
  const favorites = websites.filter((site) => site.favorite).slice(0, 5);
  grids.favorites.innerHTML = favorites.map((site) => renderCard(site)).join("");
  $("#favoritesEmpty").hidden = !!favorites.length;
  $("#favoritesCount").textContent = favorites.length ? `${favorites.length} pinned` : "";
  hydrateCards(grids.favorites);
}

function renderLibrary() {
  const query = searchInput.value.trim().toLowerCase();
  visibleSites = websites.filter((site) => {
    const categoryMatch =
      activeCategory === "All" ||
      (activeCategory === "Favourites" ? site.favorite : site.category === activeCategory);
    return (
      categoryMatch && `${site.name} ${site.category} ${site.description || ""}`.toLowerCase().includes(query)
    );
  });
  if (sortMode === "name") visibleSites.sort((a, b) => a.name.localeCompare(b.name));
  if (sortMode === "category")
    visibleSites.sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
  if (sortMode === "favorites")
    visibleSites.sort((a, b) => Number(b.favorite) - Number(a.favorite) || a.name.localeCompare(b.name));
  grids.all.innerHTML = visibleSites.map((site, index) => renderCard(site, index, true)).join("");
  hydrateCards(grids.all);
  grids.all.hidden = !visibleSites.length;
  emptyState.hidden = !!visibleSites.length;
  resultCount.textContent = `${visibleSites.length} ${visibleSites.length === 1 ? "website" : "websites"}`;
  filterLabel.textContent = query
    ? `Results for “${searchInput.value.trim()}”`
    : activeCategory === "All"
      ? "Complete collection"
      : activeCategory;
  clearSearch.hidden = !searchInput.value;
  const descriptions = {
    All: "Everything you use, ready to launch.",
    Favourites: "Your fastest route to the websites you use most.",
    Tracking: "Films, anime and games you’re keeping up with.",
    Media: "Music and media, collected in one place.",
    Productivity: "Tools for planning, writing and getting things done.",
    Development: "Your coding and development workspace.",
    Entertainment: "A quick route to downtime and discovery.",
    Creative: "Design and creative tools at your fingertips.",
  };
  $("#libraryTitle").textContent = query
    ? "Search results"
    : activeCategory === "All"
      ? "All websites"
      : activeCategory;
  $("#librarySubtitle").textContent = query
    ? `${visibleSites.length} ${visibleSites.length === 1 ? "match" : "matches"} across your library.`
    : descriptions[activeCategory] || `Websites filed under ${activeCategory}.`;
  document.body.dataset.libraryView = query ? "search" : activeCategory.toLowerCase();
}

function renderAll() {
  if (
    !["All", "Favourites"].includes(activeCategory) &&
    !websites.some((site) => site.category === activeCategory)
  )
    activeCategory = "All";
  renderCategories();
  renderQuickSections();
  renderLibrary();
  const focusedView = activeCategory !== "All" || searchInput.value.trim();
  $("#favoritesSection").hidden = !!focusedView;
  $("#libraryCount").textContent = `${websites.length} ${websites.length === 1 ? "website" : "websites"}`;
}

function findSite(id) {
  return websites.find((site) => site.id === id);
}
function markSiteOpened(id, card = null) {
  const site = findSite(id);
  if (!site) return;
  site.openedAt = Date.now();
  if (!saveLibrary()) return;
  if (card) {
    card.classList.add("is-launching");
    setTimeout(() => card.classList.remove("is-launching"), 450);
  }
  showToast(`Opening ${site.name}`);
}
function openSite(site) {
  if (!site) return;
  markSiteOpened(site.id);
  window.open(site.url, "_blank", "noopener,noreferrer");
}

function clearDropIndicators() {
  grids.all
    .querySelectorAll(".drop-before,.drop-after")
    .forEach((card) => card.classList.remove("drop-before", "drop-after"));
}
function moveSite(sourceId, targetId, placeAfter = false) {
  if (!sourceId || !targetId || sourceId === targetId) return;
  const sourceIndex = websites.findIndex((site) => site.id === sourceId);
  if (sourceIndex < 0) return;
  const [source] = websites.splice(sourceIndex, 1);
  const targetIndex = websites.findIndex((site) => site.id === targetId);
  if (targetIndex < 0) {
    websites.splice(sourceIndex, 0, source);
    return;
  }
  websites.splice(targetIndex + (placeAfter ? 1 : 0), 0, source);
  if (!saveLibrary()) return;
  renderAll();
  showToast(`${source.name} moved`);
}
function moveSiteByStep(id, direction) {
  const visibleIndex = visibleSites.findIndex((site) => site.id === id),
    target = visibleSites[visibleIndex + direction];
  if (!target) return;
  const first = websites.findIndex((site) => site.id === id),
    second = websites.findIndex((site) => site.id === target.id);
  [websites[first], websites[second]] = [websites[second], websites[first]];
  if (!saveLibrary()) return;
  renderAll();
  showToast(`${findSite(id)?.name || "Website"} moved`);
  setTimeout(
    () =>
      [...grids.all.querySelectorAll(".website-card")]
        .find((card) => card.dataset.siteId === id)
        ?.querySelector(".card-drag")
        ?.focus(),
    0,
  );
}

function toggleFavorite(id) {
  const site = findSite(id);
  if (!site) return;
  site.favorite = !site.favorite;
  if (!saveLibrary()) return;
  renderAll();
  showToast(site.favorite ? `${site.name} added to favourites` : `${site.name} removed from favourites`);
}

function openCardMenu(id, x, y) {
  currentMenuSiteId = id;
  const site = findSite(id);
  if (!site) return;
  cardMenu.querySelector('[data-action="favorite"]').firstChild.textContent = site.favorite
    ? "Remove favourite "
    : "Favourite ";
  cardMenu.hidden = false;
  const clamp = (value, max) => Math.max(12, Math.min(value, max - 12));
  cardMenu.style.left = clamp(x, innerWidth - cardMenu.offsetWidth) + "px";
  cardMenu.style.top = clamp(y, innerHeight - cardMenu.offsetHeight) + "px";
}
function closeCardMenu() {
  cardMenu.hidden = true;
  currentMenuSiteId = null;
}

function showToast(message) {
  clearTimeout(toastTimer);
  (document.querySelector("dialog[open]") || document.body).append(toast);
  toast.textContent = message;
  toast.classList.add("visible");
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2400);
}
function closeSidebar() {
  sidebar.classList.remove("open");
  scrim.classList.remove("visible");
  menuButton.setAttribute("aria-expanded", "false");
}

function openEditor(site = null) {
  editingSite = site;
  $("#dialogTitle").textContent = site ? "Edit website" : "Add website";
  $("#siteId").value = site?.id || "";
  $("#siteName").value = site?.name || "";
  $("#siteUrl").value = site?.url || "";
  $("#siteCategory").value = site?.category || "Productivity";
  $("#siteColor").value = safeColor(site?.color);
  $("#siteImage").value = site?.image?.startsWith("http") ? site.image : "";
  $("#siteArtwork").value = site?.artwork?.startsWith("http") ? site.artwork : "";
  $("#siteImageFile").value = "";
  $("#siteArtworkFile").value = "";
  $("#lookupIcon").checked = false;
  dialog.showModal();
  setTimeout(() => $("#siteName").focus(), 0);
}
function closeEditor() {
  dialog.close();
  form.reset();
  editingSite = null;
}
function readImage(file) {
  return new Promise((resolve, reject) => {
    if (!file) {
      resolve("");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      reject(new Error("Choose an image under 5 MiB."));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
function validateUrl(value) {
  try {
    const url = new URL(value);
    if (url.username || url.password || !/^https?:$/.test(url.protocol)) throw new Error();
    return url.href;
  } catch {
    throw new Error("Enter a complete http or https website URL without credentials.");
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  try {
    const url = validateUrl($("#siteUrl").value.trim());
    const [uploadedIcon, uploadedArtwork] = await Promise.all([
      readImage($("#siteImageFile").files[0]),
      readImage($("#siteArtworkFile").files[0]),
    ]);
    if (!dialog.open) return;
    const existing = editingSite || {};
    const chosenColor = $("#siteColor").value;
    const updated = cleanSite({
      id: existing.id || `site-${Date.now()}`,
      name: $("#siteName").value.trim(),
      url,
      category: $("#siteCategory").value.trim(),
      image:
        uploadedIcon ||
        $("#siteImage").value.trim() ||
        (existing.image?.startsWith("http") ? "" : existing.image) ||
        ($("#lookupIcon").checked ? fallbackIcon(url) : ""),
      artwork:
        uploadedArtwork ||
        $("#siteArtwork").value.trim() ||
        (existing.artwork?.startsWith("http") ? "" : existing.artwork) ||
        "",
      color: chosenColor,
      secondary: existing.secondary || chosenColor,
      tertiary: existing.tertiary || chosenColor,
      description: existing.description || `Open ${$("#siteName").value.trim()} from your WebDeck library.`,
      favorite: existing.favorite || false,
      openedAt: existing.openedAt || 0,
    });
    if (existing.id) websites = websites.map((site) => (site.id === existing.id ? updated : site));
    else websites.push(updated);
    if (!saveLibrary()) return;
    activeCategory = "All";
    searchInput.value = "";
    closeEditor();
    renderAll();
    showToast(existing.id ? "Website updated" : "Website added to WebDeck");
  } catch (error) {
    showToast(error.message || "Could not save this website.");
  }
});

document.addEventListener("click", (event) => {
  const dragHandle = event.target.closest(".card-drag");
  if (dragHandle) {
    event.preventDefault();
    event.stopPropagation();
    return;
  }
  const star = event.target.closest(".card-star");
  if (star) {
    event.preventDefault();
    event.stopPropagation();
    toggleFavorite(star.closest(".website-card").dataset.siteId);
    return;
  }
  const menuButtonTarget = event.target.closest(".card-menu-button");
  if (menuButtonTarget) {
    event.preventDefault();
    event.stopPropagation();
    const card = menuButtonTarget.closest(".website-card"),
      rect = menuButtonTarget.getBoundingClientRect();
    openCardMenu(card.dataset.siteId, rect.right - 180, rect.bottom + 6);
    return;
  }
  if (!event.target.closest("#cardMenu")) closeCardMenu();
});

document.addEventListener("contextmenu", (event) => {
  const card = event.target.closest(".website-card");
  if (!card) return;
  event.preventDefault();
  openCardMenu(card.dataset.siteId, event.clientX, event.clientY);
});

grids.all.addEventListener("dragstart", (event) => {
  const handle = event.target.closest(".card-drag"),
    card = handle?.closest(".website-card.is-movable");
  if (!card) return;
  draggedSiteId = card.dataset.siteId;
  event.dataTransfer.effectAllowed = "move";
  event.dataTransfer.setData("text/plain", draggedSiteId);
  requestAnimationFrame(() => card.classList.add("is-dragging"));
});
grids.all.addEventListener("dragover", (event) => {
  const target = event.target.closest(".website-card.is-movable");
  if (!target || target.dataset.siteId === draggedSiteId) return;
  event.preventDefault();
  event.dataTransfer.dropEffect = "move";
  clearDropIndicators();
  const rect = target.getBoundingClientRect(),
    middleBand =
      event.clientY > rect.top + rect.height * 0.3 && event.clientY < rect.bottom - rect.height * 0.3;
  const placeAfter = middleBand
    ? event.clientX > rect.left + rect.width / 2
    : event.clientY > rect.top + rect.height / 2;
  target.classList.add(placeAfter ? "drop-after" : "drop-before");
});
grids.all.addEventListener("drop", (event) => {
  const target = event.target.closest(".website-card.is-movable");
  if (!target) return;
  event.preventDefault();
  const placeAfter = target.classList.contains("drop-after");
  clearDropIndicators();
  moveSite(draggedSiteId, target.dataset.siteId, placeAfter);
  draggedSiteId = null;
});
grids.all.addEventListener("dragend", () => {
  grids.all.querySelector(".is-dragging")?.classList.remove("is-dragging");
  clearDropIndicators();
  draggedSiteId = null;
});
grids.all.addEventListener("keydown", (event) => {
  const handle = event.target.closest(".card-drag");
  if (!handle || !["ArrowLeft", "ArrowUp", "ArrowRight", "ArrowDown"].includes(event.key)) return;
  event.preventDefault();
  moveSiteByStep(
    handle.closest(".website-card").dataset.siteId,
    ["ArrowLeft", "ArrowUp"].includes(event.key) ? -1 : 1,
  );
});

cardMenu.addEventListener("click", (event) => {
  const action = event.target.closest("button")?.dataset.action,
    site = findSite(currentMenuSiteId);
  if (!action || !site) return;
  closeCardMenu();
  if (action === "open") openSite(site);
  if (action === "favorite") toggleFavorite(site.id);
  if (action === "edit") openEditor(site);
  if (action === "move") {
    const category = prompt(`Move ${site.name} to which category?`, site.category)?.trim();
    if (["All", "Favourites"].includes(category)) return showToast("Choose another category name.");
    if (category) {
      site.category = category;
      if (!saveLibrary()) return;
      renderAll();
      showToast(`${site.name} moved to ${category}`);
    }
  }
  if (action === "delete" && confirm(`Delete ${site.name} from WebDeck?`)) {
    websites = websites.filter((item) => item.id !== site.id);
    if (!saveLibrary()) return;
    renderAll();
    showToast(`${site.name} deleted`);
  }
});

nav.addEventListener("click", (event) => {
  const button = event.target.closest(".category-button");
  if (!button) return;
  activeCategory = button.dataset.category;
  renderAll();
  closeSidebar();
});
sortSelect.addEventListener("change", () => {
  sortMode = sortSelect.value;
  savePreferences();
  renderLibrary();
});
densityToggle.addEventListener("click", () => {
  compactView = !compactView;
  savePreferences();
  applyViewPreferences();
});
$("#libraryToolsButton").addEventListener("click", openLibraryTools);
$("#toolsClose").addEventListener("click", closeLibraryTools);
$("#exportLibraryButton").addEventListener("click", exportLibrary);
$("#importLibraryInput").addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (file) importLibrary(file);
});
toolsDialog.addEventListener("click", (event) => {
  if (event.target === toolsDialog) closeLibraryTools();
});
menuButton.addEventListener("click", () => {
  const opening = !sidebar.classList.contains("open");
  sidebar.classList.toggle("open", opening);
  scrim.classList.toggle("visible", opening);
  menuButton.setAttribute("aria-expanded", String(opening));
});
scrim.addEventListener("click", closeSidebar);
searchInput.addEventListener("input", renderAll);
clearSearch.addEventListener("click", (event) => {
  event.stopPropagation();
  searchInput.value = "";
  renderAll();
  searchInput.focus();
});
$(".search-box").addEventListener("click", (event) => {
  if (window.innerWidth <= 800) {
    event.currentTarget.classList.add("open");
    searchInput.focus();
  }
});
$("#addSiteButton").addEventListener("click", () => openEditor());
$("#dialogClose").addEventListener("click", closeEditor);
$("#cancelSiteButton").addEventListener("click", closeEditor);
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) closeEditor();
});
$("#clearFilters").addEventListener("click", () => {
  activeCategory = "All";
  searchInput.value = "";
  renderAll();
});

document.addEventListener("keydown", (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return;
  const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName);
  if (event.key === "/" && !typing && !dialog.open && !toolsDialog.open) {
    event.preventDefault();
    $(".search-box").classList.add("open");
    searchInput.focus();
    return;
  }
  if (/^[1-9]$/.test(event.key) && !typing && !dialog.open && !toolsDialog.open) {
    const site = visibleSites[Number(event.key) - 1];
    if (site) {
      event.preventDefault();
      openSite(site);
    }
    return;
  }
  if (event.key === "Escape") {
    closeCardMenu();
    closeSidebar();
    if (dialog.open) closeEditor();
    if (toolsDialog.open) closeLibraryTools();
    searchInput.blur();
    $(".search-box").classList.remove("open");
  }
});

function updateGreeting() {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  $("#greeting").textContent = `${greeting}.`;
}
updateGreeting();
applyViewPreferences();
renderAll();
if (!storageLocked && storedSnapshot === null) {
  $("#librarySubtitle").textContent =
    "Star a favourite or add a website. Use Library tools to back up this browser’s collection.";
}
