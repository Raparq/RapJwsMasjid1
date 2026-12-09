const FALLBACK_BG_URL = "https://images.unsplash.com/photo-1512632578888-169bbbc64f33?auto=format&fit=crop&w=1920&q=85";
const TITLE_SECURITY_PASSWORD = "romeoaditya";

/* Ganti dengan URL Firebase Realtime Database Anda (tanpa slash di akhir) */
const FIREBASE_DATABASE_URL = "https://jwsrap-394be-default-rtdb.firebaseio.com";
const FIREBASE_CONFIG_PATH = "/jws_config.json";
const FIREBASE_SYNC_INTERVAL_MS = 15000;
const SCHEDULE_RETRY_COOLDOWN_MS = 60000;
/* Ganti dengan URL Firebase Realtime Database Anda (tanpa slash di akhir) */

const DEFAULT_GALLERY_ITEMS = [
  { checked: true, url: "https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&w=1920&q=80", caption: "KEGIATAN KERJABAKTI HARI MINGGU KEMARIN" },
  { checked: true, url: "https://images.unsplash.com/photo-1542816417-0983c9c9ad53?auto=format&fit=crop&w=1920&q=80", caption: "KAJIAN RUTIN JAMAAH MASJID" },
  { checked: false, url: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=1920&q=80", caption: "PERSIAPAN SHOLAT BERJAMAAH" },
  { checked: false, url: "https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=1920&q=80", caption: "BAKTI SOSIAL & SANTUNAN" },
  { checked: false, url: "https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=1920&q=80", caption: "PERINGATAN HARI BESAR ISLAM" },
  { checked: false, url: "https://images.unsplash.com/photo-1537181534490-45fd037e0f28?auto=format&fit=crop&w=1920&q=80", caption: "KEGIATAN TPA / REMAJA MASJID" },
  { checked: false, url: "https://images.unsplash.com/photo-1579003593419-98f949b498eb?auto=format&fit=crop&w=1920&q=80", caption: "PENATAAN LINGKUNGAN MASJID" },
  { checked: false, url: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1920&q=80", caption: "DOKUMENTASI KEGIATAN DKM" }
];

const THEME_PRESETS = {
  "gold-classic": { clockColor: "#facc15", spotColor: "#fde047", clockFont: "serif-classic" },
  "emerald-modern": { clockColor: "#34d399", spotColor: "#34d399", clockFont: "tabular-modern" },
  "royal-kiosk": { clockColor: "#38bdf8", spotColor: "#38bdf8", clockFont: "mono-led" },
  "amber-warm": { clockColor: "#fb923c", spotColor: "#fb923c", clockFont: "rounded-soft" },
  "ivory-minimal": { clockColor: "#f8fafc", spotColor: "#facc15", clockFont: "tabular-modern" },
  "turquoise-night": { clockColor: "#2dd4bf", spotColor: "#2dd4bf", clockFont: "mono-led" },
  "crimson-majlis": { clockColor: "#fda4af", spotColor: "#fb7185", clockFont: "serif-classic" },
  "silver-slate": { clockColor: "#e2e8f0", spotColor: "#38bdf8", clockFont: "rounded-soft" }
};

const DEFAULT_CONFIG = {
  pagesActive: { 1: true, 2: true, 3: true, 4: true },
  pageDurations: { 1: 15, 2: 10, 3: 10, 4: 12 },

  bgMode: "image",
  bgUrl: FALLBACK_BG_URL,
  gradColors: ["#0f172a", "#065f46", "#0e7490", "#1e1b4b"],
  overlayOpacity: 40,
  cityId: "1225",

  logoMode: "https://img.magnific.com/premium-vector/blue-mosque-with-blue-dome-mosque-logo_641822-993.jpg?w=740",
  logoCustomUrl: "",
  logoSize: 4.5,

  titleText: "MASJID JAMI NURUL IMAN",
  addressText: "Jl. Raya Kota Depok, Jawa Barat • Telp: 0812-0000-0000",
  titleAlign: "center",
  titleColor: "#ffffff",
  titleSize: 2.3,
  dateColor: "#ffffff",

  theme: "gold-classic",
  clockPos: "right",
  clockFont: "serif-classic",
  clockStyle: "clean",
  clockColor: "#facc15",
  clockSize: 4.6,
  spotColor: "#fde047",
  rightInfoText: "Isra Mi'raj 127 hari lagi",

  prayerColor: "#ffffff",
  prayerSize: 3.9,
  headSize: 1.65,
  countdownColor: "#fde047",
  countdownSize: 2.15,

  /* Durasi manual (menit) & ukuran font fase sholat / jumat */
  phaseDurationsMin: {
    pre: 3,
    adzan: 5,
    iqomah: 5,
    jumatTausiyah: 5,
    jumatAdzan: 5,
    jumatKhutbah: 10
  },
  phaseSizesRem: {
    preTitle: 3.6,
    adzanTitle: 3.6,
    iqomahTitle: 3.4,
    timer: 7.2,
    message: 2.2
  },

  marqueeText: "Janganlah engkau marah, niscaya bagimu surga • Luruskan dan rapatkan shaf sebelum sholat dimulai",
  marqueeColor: "#ffffff",
  marqueeSize: 1.9,
  marqueeSpeed: 24,

  jumat: {
    imam: "Ust. H. Ahmad Fauzi, Lc",
    khotib: "Dr. KH. M. Ridwan",
    muadzin: "Bpk. Hendra Wijaya",
    bilal: "Bpk. Salman Alfarisi",
    roleColor: "#fde047",
    roleSize: 2.2,
    nameColor: "#ffffff",
    nameSize: 3.2
  },

  announcement: {
    text: "PENGUMUMAN & LAPORAN KAS MASJID — Kajian Rutin ba'da Maghrib & Laporan Keuangan Mingguan DKM.",
    color: "#ffffff",
    size: 3.1,
    kasMasuk: "Rp 2.500.000",
    kasDigunakan: "Rp 1.200.000",
    kasSisa: "Rp 1.300.000",
    kasKeterangan: "Infaq Jumat & Operasional Kebersihan Masjid",
    kasAnim: "stag",
    kasColor: "#ffffff",
    kasLabelColor: "#fde047",
    kasSize: 2.2,
    kasDescSize: 1.6
  },

  galleryInterval: 5,
  galleryPhotos: DEFAULT_GALLERY_ITEMS.map((item) => ({ ...item }))
};

function cloneDefaultConfig() {
  return {
    ...DEFAULT_CONFIG,
    pagesActive: { ...DEFAULT_CONFIG.pagesActive },
    pageDurations: { ...DEFAULT_CONFIG.pageDurations },
    gradColors: [...DEFAULT_CONFIG.gradColors],
    phaseDurationsMin: { ...DEFAULT_CONFIG.phaseDurationsMin },
    phaseSizesRem: { ...DEFAULT_CONFIG.phaseSizesRem },
    jumat: { ...DEFAULT_CONFIG.jumat },
    announcement: { ...DEFAULT_CONFIG.announcement },
    galleryPhotos: DEFAULT_GALLERY_ITEMS.map((item) => ({ ...item }))
  };
}

let currentConfig = cloneDefaultConfig();

let prayerTimes = {
  subuh: "04:06",
  syuruq: "05:25",
  dzuhur: "11:45",
  ashar: "15:10",
  maghrib: "17:59",
  isya: "19:12"
};

let lastFetchedDate = "";
let lastScheduleFailAt = 0;
let pendingTitleChange = null;
let titleSecurityUnlocked = false;

let activePageNum = 1;
let pageTimerId = null;
let gallerySlideTimerId = null;
let gallerySlideIndex = 0;

let activePhaseKey = "";
let jumatCycleDayKey = "";
let jumatCycleEndSec = null;
let manualTestPhase = null;
let lastSyncedConfigJson = "";

function isFirebaseConfigured() {
  if (!FIREBASE_DATABASE_URL || typeof FIREBASE_DATABASE_URL !== "string") return false;
  const trimmed = FIREBASE_DATABASE_URL.trim();
  return /^https:\/\/[a-z0-9-]+-default-rtdb\.[a-z0-9.-]+\.firebaseio\.com$/i.test(trimmed) ||
    /^https:\/\/[a-z0-9.-]+\.firebasedatabase\.app$/i.test(trimmed);
}

function getFirebaseConfigEndpoint() {
  return `${FIREBASE_DATABASE_URL.trim().replace(/\/+$/, "")}${FIREBASE_CONFIG_PATH}`;
}

function sanitizeUrl(rawUrl, fallback = FALLBACK_BG_URL) {
  if (!rawUrl || typeof rawUrl !== "string") return fallback;
  const cleaned = rawUrl.trim();
  if (!cleaned) return fallback;
  if (/^(https?:\/\/|data:image\/(?:png|jpe?g|gif|webp|bmp|svg\+xml);base64,|blob:|\.{0,2}\/)/i.test(cleaned)) {
    return cleaned.replace(/["'<>\\]/g, "");
  }
  return fallback;
}

function sanitizeHexColor(rawColor, fallback) {
  if (typeof rawColor !== "string") return fallback;
  const trimmed = rawColor.trim();
  return /^#[0-9a-fA-F]{6}$/.test(trimmed) ? trimmed : fallback;
}

function normalizeConfigObject(parsed) {
  const safeParsed = parsed && typeof parsed === "object" ? parsed : {};
  const mergedPhotos = DEFAULT_GALLERY_ITEMS.map((def, idx) => {
    const src = Array.isArray(safeParsed.galleryPhotos) && safeParsed.galleryPhotos[idx]
      ? safeParsed.galleryPhotos[idx]
      : def;
    return {
      checked: Boolean(src.checked),
      url: typeof src.url === "string" ? src.url : def.url,
      caption: typeof src.caption === "string" ? src.caption : def.caption
    };
  });

  const mergedPhaseDur = {
    ...DEFAULT_CONFIG.phaseDurationsMin,
    ...(safeParsed.phaseDurationsMin || {})
  };

  return {
    ...cloneDefaultConfig(),
    ...safeParsed,
    pagesActive: { ...DEFAULT_CONFIG.pagesActive, ...(safeParsed.pagesActive || {}) },
    pageDurations: { ...DEFAULT_CONFIG.pageDurations, ...(safeParsed.pageDurations || {}) },
    gradColors: Array.isArray(safeParsed.gradColors) && safeParsed.gradColors.length >= 4
      ? [
          sanitizeHexColor(safeParsed.gradColors[0], DEFAULT_CONFIG.gradColors[0]),
          sanitizeHexColor(safeParsed.gradColors[1], DEFAULT_CONFIG.gradColors[1]),
          sanitizeHexColor(safeParsed.gradColors[2], DEFAULT_CONFIG.gradColors[2]),
          sanitizeHexColor(safeParsed.gradColors[3], DEFAULT_CONFIG.gradColors[3])
        ]
      : [...DEFAULT_CONFIG.gradColors],
    overlayOpacity: Math.min(95, Math.max(0, Number(safeParsed.overlayOpacity ?? DEFAULT_CONFIG.overlayOpacity) || 0)),
    cityId: String(safeParsed.cityId ?? DEFAULT_CONFIG.cityId).trim() || DEFAULT_CONFIG.cityId,
    titleColor: sanitizeHexColor(safeParsed.titleColor, DEFAULT_CONFIG.titleColor),
    dateColor: sanitizeHexColor(safeParsed.dateColor, DEFAULT_CONFIG.dateColor),
    clockColor: sanitizeHexColor(safeParsed.clockColor, DEFAULT_CONFIG.clockColor),
    spotColor: sanitizeHexColor(safeParsed.spotColor, DEFAULT_CONFIG.spotColor),
    prayerColor: sanitizeHexColor(safeParsed.prayerColor, DEFAULT_CONFIG.prayerColor),
    countdownColor: sanitizeHexColor(safeParsed.countdownColor, DEFAULT_CONFIG.countdownColor),
    marqueeColor: sanitizeHexColor(safeParsed.marqueeColor, DEFAULT_CONFIG.marqueeColor),
    phaseDurationsMin: mergedPhaseDur,
    phaseSizesRem: { ...DEFAULT_CONFIG.phaseSizesRem, ...(safeParsed.phaseSizesRem || {}) },
    jumat: {
      ...DEFAULT_CONFIG.jumat,
      ...(safeParsed.jumat || {}),
      roleColor: sanitizeHexColor(safeParsed.jumat && safeParsed.jumat.roleColor, DEFAULT_CONFIG.jumat.roleColor),
      nameColor: sanitizeHexColor(safeParsed.jumat && safeParsed.jumat.nameColor, DEFAULT_CONFIG.jumat.nameColor)
    },
    announcement: {
      ...DEFAULT_CONFIG.announcement,
      ...(safeParsed.announcement || {}),
      color: sanitizeHexColor(safeParsed.announcement && safeParsed.announcement.color, DEFAULT_CONFIG.announcement.color),
      kasColor: sanitizeHexColor(safeParsed.announcement && safeParsed.announcement.kasColor, DEFAULT_CONFIG.announcement.kasColor),
      kasLabelColor: sanitizeHexColor(safeParsed.announcement && safeParsed.announcement.kasLabelColor, DEFAULT_CONFIG.announcement.kasLabelColor)
    },
    galleryPhotos: mergedPhotos
  };
}

async function pushConfigToFirebase(cfgObj) {
  if (!isFirebaseConfigured()) return false;
  try {
    const serialized = JSON.stringify(cfgObj);
    const res = await fetch(getFirebaseConfigEndpoint(), {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: serialized
    });
    if (!res.ok) return false;
    lastSyncedConfigJson = serialized;
    return true;
  } catch (err) {
    return false;
  }
}

async function pullConfigFromFirebase() {
  if (!isFirebaseConfigured()) return;
  const isModalOpen = modal && !modal.classList.contains("hidden");
  const isSecOpen = securityModal && !securityModal.classList.contains("hidden");
  if (isModalOpen || isSecOpen) return;

  try {
    const res = await fetch(getFirebaseConfigEndpoint(), { cache: "no-store" });
    if (!res.ok) return;
    const remoteData = await res.json();
    if (!remoteData || typeof remoteData !== "object") return;

    const normalized = normalizeConfigObject(remoteData);
    const remoteSerialized = JSON.stringify(normalized);
    if (remoteSerialized === lastSyncedConfigJson) return;

    const oldCity = currentConfig.cityId;
    currentConfig = normalized;
    lastSyncedConfigJson = remoteSerialized;
    localStorage.setItem("jws_jasma_config", remoteSerialized);
    applyConfigToUI();

    if (oldCity !== currentConfig.cityId) {
      lastFetchedDate = "";
      lastScheduleFailAt = 0;
      fetchPrayerSchedule(new Date());
    }
  } catch (err) {
    // Tetap gunakan cache lokal / konfigurasi aktif bila jaringan bermasalah
  }
}

function getEnabledPages() {
  const list = [1, 2, 3, 4].filter((p) => Boolean(currentConfig.pagesActive && currentConfig.pagesActive[p]));
  return list.length > 0 ? list : [1];
}

function applyBackgroundNow(cfg) {
  const root = document.documentElement;
  const bgLayer = document.getElementById("bg-layer");

  if (cfg.bgMode === "gradient4") {
    const colors = Array.isArray(cfg.gradColors) && cfg.gradColors.length >= 4
      ? cfg.gradColors
      : DEFAULT_CONFIG.gradColors;
    const [c1, c2, c3, c4] = colors;
    const gradCss = `linear-gradient(135deg, ${c1} 0%, ${c2} 35%, ${c3} 70%, ${c4} 100%)`;

    root.style.setProperty("--bg-mode-layer", gradCss);
    if (bgLayer) {
      bgLayer.style.backgroundImage = gradCss;
      bgLayer.style.backgroundSize = "100% 100%";
    }
    return;
  }

  const cleanUrl = sanitizeUrl(cfg.bgUrl, FALLBACK_BG_URL);
  const urlCss = `url("${cleanUrl}")`;
  root.style.setProperty("--bg-mode-layer", urlCss);
  if (bgLayer) {
    bgLayer.style.backgroundImage = urlCss;
    bgLayer.style.backgroundSize = "cover";
  }

  const imgCheck = new Image();
  imgCheck.onload = () => {
    root.style.setProperty("--bg-mode-layer", urlCss);
    if (bgLayer) {
      bgLayer.style.backgroundImage = urlCss;
      bgLayer.style.backgroundSize = "cover";
    }
  };
  imgCheck.onerror = () => {
    const fallbackCss = `url("${FALLBACK_BG_URL}")`;
    root.style.setProperty("--bg-mode-layer", fallbackCss);
    if (bgLayer) {
      bgLayer.style.backgroundImage = fallbackCss;
      bgLayer.style.backgroundSize = "cover";
    }
  };
  imgCheck.src = cleanUrl;
}

function moveClockWidgetToPos(pos) {
  const clockWidget = document.getElementById("clock-widget");
  const topLeft = document.getElementById("el-top-left");
  const topCenter = document.getElementById("el-top-center");
  const topRight = document.getElementById("el-top-right");
  const heroSpace = document.getElementById("el-hero-space");

  if (!clockWidget) return;

  if (pos === "left" && topLeft) {
    if (clockWidget.parentElement !== topLeft) topLeft.appendChild(clockWidget);
  } else if (pos === "center-top" && topCenter) {
    if (clockWidget.parentElement !== topCenter) topCenter.appendChild(clockWidget);
  } else if (pos === "center-transparent" && heroSpace) {
    if (clockWidget.parentElement !== heroSpace) heroSpace.appendChild(clockWidget);
  } else if (topRight) {
    if (clockWidget.parentElement !== topRight) topRight.appendChild(clockWidget);
  }
}

function applyClockThemeAndPosition(cfg) {
  const root = document.documentElement;
  const body = document.body;

  const activeTheme = THEME_PRESETS[cfg.theme] ? cfg.theme : DEFAULT_CONFIG.theme;
  const activePos = cfg.clockPos || DEFAULT_CONFIG.clockPos;
  const activeFont = cfg.clockFont || DEFAULT_CONFIG.clockFont;
  const activeStyle = cfg.clockStyle || DEFAULT_CONFIG.clockStyle;

  body.setAttribute("data-theme", activeTheme);
  body.setAttribute("data-clock-pos", activePos);
  body.setAttribute("data-clock-font", activeFont);
  body.setAttribute("data-clock-style", activeStyle);

  moveClockWidgetToPos(activePos);

  root.style.setProperty("--clock-color", cfg.clockColor || DEFAULT_CONFIG.clockColor);
  root.style.setProperty("--clock-size", `${Number(cfg.clockSize) || DEFAULT_CONFIG.clockSize}rem`);
  root.style.setProperty("--spot-color", cfg.spotColor || DEFAULT_CONFIG.spotColor);
}

function applyPhaseStyles(cfg) {
  const root = document.documentElement;
  const sizes = cfg.phaseSizesRem || DEFAULT_CONFIG.phaseSizesRem;
  root.style.setProperty("--phase-pre-size", `${Number(sizes.preTitle) || DEFAULT_CONFIG.phaseSizesRem.preTitle}rem`);
  root.style.setProperty("--phase-adzan-size", `${Number(sizes.adzanTitle) || DEFAULT_CONFIG.phaseSizesRem.adzanTitle}rem`);
  root.style.setProperty("--phase-iqomah-size", `${Number(sizes.iqomahTitle) || DEFAULT_CONFIG.phaseSizesRem.iqomahTitle}rem`);
  root.style.setProperty("--phase-timer-size", `${Number(sizes.timer) || DEFAULT_CONFIG.phaseSizesRem.timer}rem`);
  root.style.setProperty("--phase-msg-size", `${Number(sizes.message) || DEFAULT_CONFIG.phaseSizesRem.message}rem`);
}

function getCheckedGalleryItems() {
  const list = Array.isArray(currentConfig.galleryPhotos) ? currentConfig.galleryPhotos : [];
  return list
    .filter((item) => item && item.checked)
    .map((item) => ({
      url: sanitizeUrl(item.url, ""),
      caption: typeof item.caption === "string" ? item.caption.trim() : ""
    }))
    .filter((item) => Boolean(item.url));
}

function stopGallerySlideshow() {
  if (gallerySlideTimerId !== null) {
    clearInterval(gallerySlideTimerId);
    gallerySlideTimerId = null;
  }
}

function renderGallerySlides() {
  const galleryBg = document.getElementById("gallery-bg-layer");
  const galleryStage = document.getElementById("gallery-stage");
  if (!galleryBg) return;

  const checkedItems = getCheckedGalleryItems();
  galleryBg.innerHTML = "";
  if (galleryStage) galleryStage.innerHTML = "";

  if (checkedItems.length === 0) {
    const emptyNote = document.createElement("div");
    emptyNote.className = "gallery-empty-note";
    emptyNote.textContent = "Centang minimal 1 foto (1-8) di Pengaturan Galeri";
    galleryBg.appendChild(emptyNote);
    return;
  }

  checkedItems.forEach((item, idx) => {
    const isFirst = idx === 0;

    const img = document.createElement("img");
    img.src = item.url;
    img.alt = item.caption || `Foto Galeri ${idx + 1}`;
    img.decoding = "async";
    img.loading = "eager";
    img.className = "gallery-slide-img" + (isFirst ? " active" : "");
    galleryBg.appendChild(img);

    if (galleryStage && item.caption) {
      const cap = document.createElement("div");
      cap.className = "gallery-slide-caption" + (isFirst ? " active" : "");
      cap.textContent = item.caption;
      galleryStage.appendChild(cap);
    }
  });

  gallerySlideIndex = 0;
}

function startGallerySlideshowIfNeeded() {
  stopGallerySlideshow();
  const galleryBg = document.getElementById("gallery-bg-layer");
  const galleryStage = document.getElementById("gallery-stage");
  if (!galleryBg) return;

  if (activePageNum !== 4) {
    galleryBg.classList.add("hidden");
    return;
  }

  galleryBg.classList.remove("hidden");
  renderGallerySlides();

  const slides = galleryBg.querySelectorAll(".gallery-slide-img");
  if (slides.length <= 1) return;

  const intervalSec = Math.max(2, Number(currentConfig.galleryInterval) || 5);
  gallerySlideTimerId = setInterval(() => {
    const currentSlides = galleryBg.querySelectorAll(".gallery-slide-img");
    const currentCaps = galleryStage ? galleryStage.querySelectorAll(".gallery-slide-caption") : [];
    if (currentSlides.length === 0) return;

    currentSlides[gallerySlideIndex].classList.remove("active");
    if (currentCaps[gallerySlideIndex]) currentCaps[gallerySlideIndex].classList.remove("active");

    gallerySlideIndex = (gallerySlideIndex + 1) % currentSlides.length;

    currentSlides[gallerySlideIndex].classList.add("active");
    if (currentCaps[gallerySlideIndex]) currentCaps[gallerySlideIndex].classList.add("active");
  }, intervalSec * 1000);
}

function scheduleNextPageRotation() {
  if (pageTimerId !== null) {
    clearTimeout(pageTimerId);
    pageTimerId = null;
  }

  if (activePhaseKey) return;

  const enabledPages = getEnabledPages();
  if (enabledPages.length <= 1) return;

  const durSec = Math.max(3, Number(currentConfig.pageDurations[activePageNum]) || 10);
  pageTimerId = setTimeout(() => {
    if (activePhaseKey) return;
    const list = getEnabledPages();
    const curIdx = list.indexOf(activePageNum);
    const nextPage = list[(curIdx + 1) % list.length];
    showPage(nextPage, true);
  }, durSec * 1000);
}

function restartKasCardAnim() {
  const kasCard = document.getElementById("el-kas-card");
  if (!kasCard) return;
  kasCard.style.animation = "none";
  void kasCard.offsetWidth;
  kasCard.style.animation = "";
}

function showPage(pageNum, restartTimer = true) {
  const enabledPages = getEnabledPages();
  const targetPage = enabledPages.includes(pageNum) ? pageNum : enabledPages[0];
  activePageNum = targetPage;

  document.body.setAttribute("data-active-page", String(targetPage));

  [1, 2, 3, 4].forEach((p) => {
    const pageEl = document.getElementById(`page-${p}`);
    if (pageEl) {
      pageEl.classList.toggle("active", p === targetPage);
    }
  });

  if (targetPage === 3) {
    restartKasCardAnim();
  }

  startGallerySlideshowIfNeeded();

  if (restartTimer) {
    scheduleNextPageRotation();
  }
}

function loadConfig() {
  const saved = localStorage.getItem("jws_jasma_config");
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      currentConfig = normalizeConfigObject(parsed);
      lastSyncedConfigJson = JSON.stringify(currentConfig);
    } catch (e) {
      currentConfig = cloneDefaultConfig();
    }
  }
  applyConfigToUI();
  pullConfigFromFirebase();
}

function applyConfigToUI() {
  const root = document.documentElement;

  applyBackgroundNow(currentConfig);
  applyClockThemeAndPosition(currentConfig);
  applyPhaseStyles(currentConfig);

  const overlayVal = Number(currentConfig.overlayOpacity);
  root.style.setProperty("--overlay-opacity", String((Number.isNaN(overlayVal) ? 40 : overlayVal) / 100));

  const logoEl = document.getElementById("el-logo");
  const logoBox = document.getElementById("logo-box");
  let activeLogoSrc = "";

  if (currentConfig.logoMode === "none") {
    activeLogoSrc = "";
  } else if (currentConfig.logoMode === "custom") {
    activeLogoSrc = sanitizeUrl(currentConfig.logoCustomUrl, "");
  } else {
    activeLogoSrc = sanitizeUrl(currentConfig.logoMode, DEFAULT_CONFIG.logoMode);
  }

  if (logoEl && logoBox) {
    if (activeLogoSrc) {
      logoEl.src = activeLogoSrc;
      logoBox.style.display = "flex";
    } else {
      logoBox.style.display = "none";
    }
  }
  root.style.setProperty("--logo-size", `${currentConfig.logoSize}rem`);

  const titleEl = document.getElementById("el-title");
  const addrEl = document.getElementById("el-address");
  const metaLeftEl = document.getElementById("el-meta-left");
  const metaRightEl = document.getElementById("el-meta-right");
  const rightInfoEl = document.getElementById("el-right-info");

  if (titleEl) titleEl.textContent = currentConfig.titleText;
  if (addrEl) addrEl.textContent = currentConfig.addressText;
  if (metaLeftEl) metaLeftEl.textContent = `JWS-KIOSK • ID-${currentConfig.cityId || DEFAULT_CONFIG.cityId}`;
  if (metaRightEl) metaRightEl.textContent = currentConfig.titleText;
  if (rightInfoEl) rightInfoEl.textContent = currentConfig.rightInfoText;

  root.style.setProperty("--title-color", currentConfig.titleColor);
  root.style.setProperty("--title-size", `${currentConfig.titleSize}rem`);
  root.style.setProperty("--title-align", currentConfig.titleAlign);
  root.style.setProperty("--date-color", currentConfig.dateColor);

  root.style.setProperty("--prayer-color", currentConfig.prayerColor);
  root.style.setProperty("--prayer-size", `${currentConfig.prayerSize}rem`);
  root.style.setProperty("--head-size", `${currentConfig.headSize}rem`);
  root.style.setProperty("--countdown-color", currentConfig.countdownColor);
  root.style.setProperty("--countdown-size", `${currentConfig.countdownSize}rem`);

  const marqueeEl = document.getElementById("el-marquee");
  if (marqueeEl) {
    marqueeEl.textContent = currentConfig.marqueeText;
    root.style.setProperty("--marquee-color", currentConfig.marqueeColor);
    root.style.setProperty("--marquee-size", `${currentConfig.marqueeSize}rem`);
    root.style.setProperty("--marquee-duration", `${currentConfig.marqueeSpeed}s`);

    marqueeEl.style.animation = "none";
    void marqueeEl.offsetWidth;
    marqueeEl.style.animation = "";
  }

  const j = currentConfig.jumat || DEFAULT_CONFIG.jumat;
  const imamEl = document.getElementById("jumat-name-imam");
  const khotibEl = document.getElementById("jumat-name-khotib");
  const muadzinEl = document.getElementById("jumat-name-muadzin");
  const bilalEl = document.getElementById("jumat-name-bilal");

  if (imamEl) imamEl.textContent = j.imam;
  if (khotibEl) khotibEl.textContent = j.khotib;
  if (muadzinEl) muadzinEl.textContent = j.muadzin;
  if (bilalEl) bilalEl.textContent = j.bilal;

  root.style.setProperty("--role-color", j.roleColor);
  root.style.setProperty("--role-size", `${Number(j.roleSize) || DEFAULT_CONFIG.jumat.roleSize}rem`);
  root.style.setProperty("--name-color", j.nameColor);
  root.style.setProperty("--name-size", `${Number(j.nameSize) || DEFAULT_CONFIG.jumat.nameSize}rem`);

  const ann = currentConfig.announcement || DEFAULT_CONFIG.announcement;
  const annEl = document.getElementById("el-announcement-text");
  if (annEl) {
    annEl.textContent = ann.text;
  }
  root.style.setProperty("--announcement-color", ann.color);
  root.style.setProperty("--announcement-size", `${Number(ann.size) || DEFAULT_CONFIG.announcement.size}rem`);

  const masukEl = document.getElementById("el-kas-masuk");
  const digunaEl = document.getElementById("el-kas-digunakan");
  const sisaEl = document.getElementById("el-kas-sisa");
  const ketEl = document.getElementById("el-kas-keterangan");
  const kasCardEl = document.getElementById("el-kas-card");

  if (masukEl) masukEl.textContent = ann.kasMasuk ?? DEFAULT_CONFIG.announcement.kasMasuk;
  if (digunaEl) digunaEl.textContent = ann.kasDigunakan ?? DEFAULT_CONFIG.announcement.kasDigunakan;
  if (sisaEl) sisaEl.textContent = ann.kasSisa ?? DEFAULT_CONFIG.announcement.kasSisa;
  if (ketEl) ketEl.textContent = ann.kasKeterangan ?? DEFAULT_CONFIG.announcement.kasKeterangan;

  const validAnim = ["stag", "fade", "slide-lr", "shutter"].includes(ann.kasAnim)
    ? ann.kasAnim
    : DEFAULT_CONFIG.announcement.kasAnim;
  if (kasCardEl) {
    kasCardEl.setAttribute("data-anim", validAnim);
  }

  root.style.setProperty("--kas-color", ann.kasColor || DEFAULT_CONFIG.announcement.kasColor);
  root.style.setProperty("--kas-label-color", ann.kasLabelColor || DEFAULT_CONFIG.announcement.kasLabelColor);
  root.style.setProperty("--kas-size", `${Number(ann.kasSize) || DEFAULT_CONFIG.announcement.kasSize}rem`);
  root.style.setProperty("--kas-desc-size", `${Number(ann.kasDescSize) || DEFAULT_CONFIG.announcement.kasDescSize}rem`);

  showPage(activePageNum, true);
}

function readGalleryFormSlots() {
  const slots = [];
  for (let i = 1; i <= 8; i++) {
    const chk = document.getElementById(`cfg-g${i}-chk`);
    const urlInput = document.getElementById(`cfg-g${i}-url`);
    const capInput = document.getElementById(`cfg-g${i}-caption`);
    slots.push({
      checked: Boolean(chk && chk.checked),
      url: urlInput ? sanitizeUrl(urlInput.value.trim(), "") : "",
      caption: capInput ? capInput.value.trim() : ""
    });
  }
  return slots;
}

function readNonEmptyNumber(id, fallback, minVal) {
  const el = document.getElementById(id);
  if (!el) return fallback;
  const raw = String(el.value).trim();
  if (raw === "") return fallback;
  const num = Number(raw);
  if (Number.isNaN(num)) return fallback;
  return typeof minVal === "number" ? Math.max(minVal, num) : num;
}

function readFormIntoConfig(options = {}) {
  const { closeModalAfter = false, allowTitleChange = true, syncFirebase = false } = options;
  const oldCity = currentConfig.cityId;
  const rawOverlay = Number(document.getElementById("cfg-overlay").value);
  const titleInputEl = document.getElementById("cfg-title-text");
  const requestedTitle = titleInputEl ? titleInputEl.value : currentConfig.titleText;
  const finalTitle = allowTitleChange ? requestedTitle : currentConfig.titleText;

  if (!allowTitleChange && titleInputEl) {
    titleInputEl.value = currentConfig.titleText;
  }

  const p1 = Boolean(document.getElementById("cfg-p1-active").checked);
  const p2 = Boolean(document.getElementById("cfg-p2-active").checked);
  const p3 = Boolean(document.getElementById("cfg-p3-active").checked);
  const p4 = Boolean(document.getElementById("cfg-p4-active").checked);
  const anyPage = p1 || p2 || p3 || p4;

  const prevPhaseDur = currentConfig.phaseDurationsMin || DEFAULT_CONFIG.phaseDurationsMin;
  const nextAdzanDur = readNonEmptyNumber("cfg-dur-adzan", DEFAULT_CONFIG.phaseDurationsMin.adzan, 0);
  const nextIqomahDur = readNonEmptyNumber("cfg-dur-iqomah", DEFAULT_CONFIG.phaseDurationsMin.iqomah, 0);

  currentConfig = {
    pagesActive: {
      1: anyPage ? p1 : true,
      2: anyPage ? p2 : false,
      3: anyPage ? p3 : false,
      4: anyPage ? p4 : false
    },
    pageDurations: {
      1: Math.max(3, Number(document.getElementById("cfg-p1-dur").value) || 15),
      2: Math.max(3, Number(document.getElementById("cfg-p2-dur").value) || 10),
      3: Math.max(3, Number(document.getElementById("cfg-p3-dur").value) || 10),
      4: Math.max(3, Number(document.getElementById("cfg-p4-dur").value) || 12)
    },

    bgMode: document.getElementById("cfg-bg-mode").value,
    bgUrl: sanitizeUrl(document.getElementById("cfg-bg-url").value, DEFAULT_CONFIG.bgUrl),
    gradColors: [
      sanitizeHexColor(document.getElementById("cfg-grad-1").value, DEFAULT_CONFIG.gradColors[0]),
      sanitizeHexColor(document.getElementById("cfg-grad-2").value, DEFAULT_CONFIG.gradColors[1]),
      sanitizeHexColor(document.getElementById("cfg-grad-3").value, DEFAULT_CONFIG.gradColors[2]),
      sanitizeHexColor(document.getElementById("cfg-grad-4").value, DEFAULT_CONFIG.gradColors[3])
    ],
    overlayOpacity: Number.isNaN(rawOverlay) ? 40 : rawOverlay,
    cityId: document.getElementById("cfg-city-id").value.trim() || "1225",

    logoMode: document.getElementById("cfg-logo-select").value,
    logoCustomUrl: sanitizeUrl(document.getElementById("cfg-logo-custom-url").value, ""),
    logoSize: Number(document.getElementById("cfg-logo-size").value) || DEFAULT_CONFIG.logoSize,

    titleText: finalTitle,
    addressText: document.getElementById("cfg-address-text").value,
    titleAlign: document.getElementById("cfg-title-align").value,
    titleColor: sanitizeHexColor(document.getElementById("cfg-title-color").value, DEFAULT_CONFIG.titleColor),
    titleSize: Number(document.getElementById("cfg-title-size").value) || DEFAULT_CONFIG.titleSize,
    dateColor: sanitizeHexColor(document.getElementById("cfg-date-color").value, DEFAULT_CONFIG.dateColor),

    theme: document.getElementById("cfg-theme").value,
    clockPos: document.getElementById("cfg-clock-pos").value,
    clockFont: document.getElementById("cfg-clock-font").value,
    clockStyle: document.getElementById("cfg-clock-style").value,
    clockColor: sanitizeHexColor(document.getElementById("cfg-clock-color").value, DEFAULT_CONFIG.clockColor),
    clockSize: Number(document.getElementById("cfg-clock-size").value) || DEFAULT_CONFIG.clockSize,
    spotColor: sanitizeHexColor(document.getElementById("cfg-spot-color").value, DEFAULT_CONFIG.spotColor),
    rightInfoText: document.getElementById("cfg-right-info").value,

    prayerColor: sanitizeHexColor(document.getElementById("cfg-prayer-color").value, DEFAULT_CONFIG.prayerColor),
    prayerSize: Number(document.getElementById("cfg-prayer-size").value) || DEFAULT_CONFIG.prayerSize,
    headSize: Number(document.getElementById("cfg-head-size").value) || DEFAULT_CONFIG.headSize,
    countdownColor: sanitizeHexColor(document.getElementById("cfg-countdown-color").value, DEFAULT_CONFIG.countdownColor),
    countdownSize: Number(document.getElementById("cfg-countdown-size").value) || DEFAULT_CONFIG.countdownSize,

    phaseDurationsMin: {
      pre: readNonEmptyNumber("cfg-dur-pre", DEFAULT_CONFIG.phaseDurationsMin.pre, 0),
      adzan: nextAdzanDur,
      iqomah: nextIqomahDur,
      jumatTausiyah: nextAdzanDur,
      jumatAdzan: nextAdzanDur,
      jumatKhutbah: typeof prevPhaseDur.jumatKhutbah === "number" ? prevPhaseDur.jumatKhutbah : nextIqomahDur
    },

    phaseSizesRem: {
      preTitle: readNonEmptyNumber("cfg-size-pre", DEFAULT_CONFIG.phaseSizesRem.preTitle, 1),
      adzanTitle: readNonEmptyNumber("cfg-size-adzan", DEFAULT_CONFIG.phaseSizesRem.adzanTitle, 1),
      iqomahTitle: readNonEmptyNumber("cfg-size-iqomah", DEFAULT_CONFIG.phaseSizesRem.iqomahTitle, 1),
      timer: readNonEmptyNumber("cfg-size-phase-timer", DEFAULT_CONFIG.phaseSizesRem.timer, 1.5),
      message: readNonEmptyNumber("cfg-size-phase-msg", DEFAULT_CONFIG.phaseSizesRem.message, 0.8)
    },

    marqueeText: document.getElementById("cfg-marquee-text").value,
    marqueeColor: sanitizeHexColor(document.getElementById("cfg-marquee-color").value, DEFAULT_CONFIG.marqueeColor),
    marqueeSize: Number(document.getElementById("cfg-marquee-size").value) || DEFAULT_CONFIG.marqueeSize,
    marqueeSpeed: Number(document.getElementById("cfg-marquee-speed").value) || DEFAULT_CONFIG.marqueeSpeed,

    jumat: {
      imam: document.getElementById("cfg-imam-name").value,
      khotib: document.getElementById("cfg-khotib-name").value,
      muadzin: document.getElementById("cfg-muadzin-name").value,
      bilal: document.getElementById("cfg-bilal-name").value,
      roleColor: sanitizeHexColor(document.getElementById("cfg-role-color").value, DEFAULT_CONFIG.jumat.roleColor),
      roleSize: Number(document.getElementById("cfg-role-size").value) || DEFAULT_CONFIG.jumat.roleSize,
      nameColor: sanitizeHexColor(document.getElementById("cfg-name-color").value, DEFAULT_CONFIG.jumat.nameColor),
      nameSize: Number(document.getElementById("cfg-name-size").value) || DEFAULT_CONFIG.jumat.nameSize
    },

    announcement: {
      text: document.getElementById("cfg-announcement-text").value,
      color: sanitizeHexColor(document.getElementById("cfg-announcement-color").value, DEFAULT_CONFIG.announcement.color),
      size: Number(document.getElementById("cfg-announcement-size").value) || DEFAULT_CONFIG.announcement.size,
      kasMasuk: document.getElementById("cfg-kas-masuk").value,
      kasDigunakan: document.getElementById("cfg-kas-digunakan").value,
      kasSisa: document.getElementById("cfg-kas-sisa").value,
      kasKeterangan: document.getElementById("cfg-kas-keterangan").value,
      kasAnim: document.getElementById("cfg-kas-anim").value,
      kasColor: sanitizeHexColor(document.getElementById("cfg-kas-color").value, DEFAULT_CONFIG.announcement.kasColor),
      kasLabelColor: sanitizeHexColor(document.getElementById("cfg-kas-label-color").value, DEFAULT_CONFIG.announcement.kasLabelColor),
      kasSize: readNonEmptyNumber("cfg-kas-size", DEFAULT_CONFIG.announcement.kasSize, 1),
      kasDescSize: readNonEmptyNumber("cfg-kas-desc-size", DEFAULT_CONFIG.announcement.kasDescSize, 1)
    },

    galleryInterval: Math.max(2, Number(document.getElementById("cfg-gallery-interval").value) || 5),
    galleryPhotos: readGalleryFormSlots()
  };

  const serialized = JSON.stringify(currentConfig);
  localStorage.setItem("jws_jasma_config", serialized);
  if (syncFirebase) {
    pushConfigToFirebase(currentConfig);
  }
  applyConfigToUI();

  if (oldCity !== currentConfig.cityId) {
    lastFetchedDate = "";
    lastScheduleFailAt = 0;
    fetchPrayerSchedule(new Date());
  }

  if (closeModalAfter && modal) {
    modal.classList.add("hidden");
  }
}

function toggleBgInputs() {
  const mode = document.getElementById("cfg-bg-mode").value;
  document.getElementById("bg-image-fields").classList.toggle("hidden", mode !== "image");
  document.getElementById("bg-gradient-fields").classList.toggle("hidden", mode !== "gradient4");
}

function toggleLogoCustomInput() {
  const mode = document.getElementById("cfg-logo-select").value;
  document.getElementById("logo-custom-field").classList.toggle("hidden", mode !== "custom");
}

function selectSettingsSection(secNum) {
  const val = ["1", "2", "3", "4", "5", "6"].includes(String(secNum)) ? String(secNum) : "1";
  const dropdown = document.getElementById("cfg-section-select");
  if (dropdown && dropdown.value !== val) {
    dropdown.value = val;
  }
  document.querySelectorAll("#settings-modal .setting-pane").forEach((pane) => {
    pane.classList.toggle("hidden", pane.getAttribute("data-pane") !== val);
  });
}

async function fetchPrayerSchedule(dateObj) {
  const year = dateObj.getFullYear();
  const month = String(dateObj.getMonth() + 1).padStart(2, "0");
  const day = String(dateObj.getDate()).padStart(2, "0");
  const dateKey = `${year}/${month}/${day}`;

  if (lastFetchedDate === dateKey) return;
  if (Date.now() - lastScheduleFailAt < SCHEDULE_RETRY_COOLDOWN_MS) return;

  try {
    const res = await fetch(`https://api.myquran.com/v2/sholat/jadwal/${encodeURIComponent(currentConfig.cityId)}/${dateKey}`);
    const json = await res.json();

    if (json && json.status && json.data && json.data.jadwal) {
      const j = json.data.jadwal;
      prayerTimes = {
        subuh: j.subuh,
        syuruq: j.terbit || "05:25",
        dzuhur: j.dzuhur,
        ashar: j.ashar,
        maghrib: j.maghrib,
        isya: j.isya
      };
      lastFetchedDate = dateKey;
      lastScheduleFailAt = 0;
      localStorage.setItem("jws_jasma_schedule", JSON.stringify(prayerTimes));
      renderPrayerCards();
    } else {
      lastScheduleFailAt = Date.now();
    }
  } catch (err) {
    lastScheduleFailAt = Date.now();
    const cached = localStorage.getItem("jws_jasma_schedule");
    if (cached) {
      try {
        prayerTimes = JSON.parse(cached);
      } catch (e) {
        // Biarkan nilai bawaan
      }
    }
    renderPrayerCards();
  }
}

function renderPrayerCards() {
  for (const [key, val] of Object.entries(prayerTimes)) {
    const el = document.getElementById(`time-${key}`);
    if (el) el.textContent = val;
  }
}

function formatDuration(totalSec) {
  const safe = Math.max(0, Math.floor(totalSec));
  const rH = Math.floor(safe / 3600);
  const rM = Math.floor((safe % 3600) / 60);
  const rS = safe % 60;
  return `-${String(rH).padStart(2, "0")}:${String(rM).padStart(2, "0")}:${String(rS).padStart(2, "0")}`;
}

function formatMmSs(totalSec) {
  const safe = Math.max(0, Math.ceil(totalSec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function parseTimeToSec(hhmm) {
  if (!hhmm || typeof hhmm !== "string") return null;
  const parts = hhmm.split(":").map(Number);
  if (parts.length < 2 || Number.isNaN(parts[0]) || Number.isNaN(parts[1])) return null;
  return parts[0] * 3600 + parts[1] * 60;
}

function buildPhasePayload(type, remainingSec, isManual = false) {
  const dMin = currentConfig.phaseDurationsMin || DEFAULT_CONFIG.phaseDurationsMin;

  if (type === "pre") {
    const mins = Number(dMin.pre ?? 3);
    return {
      key: "test-pre",
      titleClass: "phase-title-pre",
      kicker: "MENUJU WAKTU SHOLAT",
      title: "DZUHUR",
      timerText: formatMmSs(remainingSec),
      message: `${mins} menit hitung mundur menuju waktu sholat`,
      isManual
    };
  }

  if (type === "adzan") {
    const mins = Number(dMin.adzan ?? 5);
    return {
      key: "test-adzan",
      titleClass: "phase-title-adzan",
      kicker: "WAKTU SHOLAT",
      title: "MENDENGARKAN ADZAN",
      timerText: formatMmSs(remainingSec),
      message: `${mins} menit mendengarkan adzan`,
      isManual
    };
  }

  if (type === "iqomah") {
    const mins = Number(dMin.iqomah ?? 5);
    return {
      key: "test-iqomah",
      titleClass: "phase-title-iqomah",
      kicker: "MENUJU WAKTU IQOMAH",
      title: "PERSIAPAN IQOMAH",
      timerText: formatMmSs(remainingSec),
      message: `${mins} menit menuju waktu iqomah • Luruskan & rapatkan shaf`,
      isManual
    };
  }

  if (type === "jumat-tausiyah") {
    const mins = Number(dMin.jumatTausiyah ?? dMin.adzan ?? 5);
    return {
      key: "test-jumat-tausiyah",
      titleClass: "phase-title-adzan",
      kicker: "PERSIAPAN SHOLAT JUM'AT",
      title: "MENDENGARKAN TAUSIYAH",
      timerText: formatMmSs(remainingSec),
      message: `${mins} menit sebelum adzan mendengarkan tausiyah`,
      isManual
    };
  }

  if (type === "jumat-adzan") {
    const mins = Number(dMin.jumatAdzan ?? dMin.adzan ?? 5);
    return {
      key: "test-jumat-adzan",
      titleClass: "phase-title-adzan",
      kicker: "WAKTU ADZAN JUM'AT",
      title: "MENDENGARKAN ADZAN",
      timerText: formatMmSs(remainingSec),
      message: `${mins} menit mendengarkan adzan`,
      isManual
    };
  }

  const khutbahMins = Number(dMin.jumatKhutbah ?? dMin.iqomah ?? 10);
  return {
    key: "test-jumat-khutbah",
    titleClass: "phase-title-iqomah",
    kicker: `KHUTBAH JUM'AT (${khutbahMins} MENIT)`,
    title: "TENANG DAN DIAM DENGARKAN DENGAN KHUSUK KHUTBAH KARENA ITU SEBAGIAN DARI KESEMPURNAAN IBADAH SHOLAT JUM'AT",
    timerText: formatMmSs(remainingSec),
    message: "",
    isManual
  };
}

function triggerManualPhaseTest(type) {
  const dMin = currentConfig.phaseDurationsMin || DEFAULT_CONFIG.phaseDurationsMin;
  let durationSec = 180;

  if (type === "pre") durationSec = Math.max(1, Number(dMin.pre ?? 3)) * 60;
  else if (type === "adzan") durationSec = Math.max(1, Number(dMin.adzan ?? 5)) * 60;
  else if (type === "iqomah") durationSec = Math.max(1, Number(dMin.iqomah ?? 5)) * 60;
  else if (type === "jumat-tausiyah") durationSec = Math.max(1, Number(dMin.jumatTausiyah ?? dMin.adzan ?? 5)) * 60;
  else if (type === "jumat-adzan") durationSec = Math.max(1, Number(dMin.jumatAdzan ?? dMin.adzan ?? 5)) * 60;
  else if (type === "jumat-khutbah") durationSec = Math.max(1, Number(dMin.jumatKhutbah ?? dMin.iqomah ?? 10)) * 60;

  manualTestPhase = {
    type,
    endAtMs: Date.now() + durationSec * 1000
  };

  if (modal) modal.classList.add("hidden");
  updateClockAndSchedule();
}

function stopManualPhaseTest() {
  manualTestPhase = null;
  setPhaseOverlay(null);
  showPage(1, true);
}

function setPhaseOverlay(phaseData) {
  const overlayEl = document.getElementById("prayer-phase-overlay");
  const kickerEl = document.getElementById("phase-kicker");
  const titleEl = document.getElementById("phase-title");
  const timerEl = document.getElementById("phase-timer");
  const msgEl = document.getElementById("phase-message");
  const stopBtn = document.getElementById("btn-stop-phase-test");

  if (!phaseData) {
    if (activePhaseKey) {
      activePhaseKey = "";
      if (overlayEl) overlayEl.classList.add("hidden");
      scheduleNextPageRotation();
    }
    return;
  }

  const wasInactive = !activePhaseKey;
  activePhaseKey = phaseData.key;

  if (wasInactive && pageTimerId !== null) {
    clearTimeout(pageTimerId);
    pageTimerId = null;
  }

  if (overlayEl) overlayEl.classList.remove("hidden");
  if (kickerEl) kickerEl.textContent = phaseData.kicker;
  if (titleEl) {
    titleEl.textContent = phaseData.title;
    titleEl.className = `phase-title ${phaseData.titleClass || ""}`;
  }
  if (timerEl) timerEl.textContent = phaseData.timerText;
  if (msgEl) {
    msgEl.textContent = phaseData.message || "";
    msgEl.classList.toggle("hidden", !phaseData.message);
  }
  if (stopBtn) {
    stopBtn.classList.toggle("hidden", !phaseData.isManual);
  }
}

function evaluatePrayerAndJumatPhases(now, nowSec) {
  if (manualTestPhase) {
    const remSec = Math.ceil((manualTestPhase.endAtMs - Date.now()) / 1000);
    if (remSec > 0) {
      return buildPhasePayload(manualTestPhase.type, remSec, true);
    }
    manualTestPhase = null;
    showPage(1, true);
    return null;
  }

  const dMin = currentConfig.phaseDurationsMin || DEFAULT_CONFIG.phaseDurationsMin;
  const preSec = Math.max(0, Number(dMin.pre ?? 3)) * 60;
  const adzanSec = Math.max(0, Number(dMin.adzan ?? 5)) * 60;
  const iqomahSec = Math.max(0, Number(dMin.iqomah ?? 5)) * 60;
  const jumatAdzanSec = Math.max(0, Number(dMin.jumatAdzan ?? dMin.adzan ?? 5)) * 60;
  const jumatKhutbahSec = Math.max(0, Number(dMin.jumatKhutbah ?? dMin.iqomah ?? 10)) * 60;

  const isFriday = now.getDay() === 5;
  const dayKey = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;

  if (jumatCycleDayKey !== dayKey) {
    jumatCycleDayKey = dayKey;
    jumatCycleEndSec = null;
  }

  const dzuhurSec = parseTimeToSec(prayerTimes.dzuhur);

  if (isFriday && dzuhurSec !== null) {
    const tausiyahStart = dzuhurSec - jumatAdzanSec;
    const adzanStart = dzuhurSec;
    const khutbahStart = dzuhurSec + jumatAdzanSec;
    const khutbahEnd = khutbahStart + jumatKhutbahSec;

    if (jumatAdzanSec > 0 && nowSec >= tausiyahStart && nowSec < adzanStart) {
      jumatCycleEndSec = khutbahEnd;
      return {
        key: "jumat-tausiyah",
        titleClass: "phase-title-adzan",
        kicker: "PERSIAPAN SHOLAT JUM'AT",
        title: "MENDENGARKAN TAUSIYAH",
        timerText: formatMmSs(adzanStart - nowSec),
        message: `${dMin.jumatTausiyah ?? dMin.adzan ?? 5} menit sebelum adzan mendengarkan tausiyah`,
        isManual: false
      };
    }

    if (jumatAdzanSec > 0 && nowSec >= adzanStart && nowSec < khutbahStart) {
      jumatCycleEndSec = khutbahEnd;
      return {
        key: "jumat-adzan",
        titleClass: "phase-title-adzan",
        kicker: "WAKTU ADZAN JUM'AT",
        title: "MENDENGARKAN ADZAN",
        timerText: formatMmSs(khutbahStart - nowSec),
        message: `${dMin.jumatAdzan ?? dMin.adzan ?? 5} menit mendengarkan adzan`,
        isManual: false
      };
    }

    if (jumatKhutbahSec > 0 && nowSec >= khutbahStart && nowSec < khutbahEnd) {
      jumatCycleEndSec = khutbahEnd;
      return {
        key: "jumat-khutbah",
        titleClass: "phase-title-iqomah",
        kicker: "KHUTBAH JUM'AT",
        title: "TENANG DAN DIAM DENGARKAN DENGAN KHUSUK KHUTBAH KARENA ITU SEBAGIAN DARI KESEMPURNAAN IBADAH SHOLAT JUM'AT",
        timerText: formatMmSs(khutbahEnd - nowSec),
        message: "",
        isManual: false
      };
    }

    if (jumatCycleEndSec !== null && nowSec >= jumatCycleEndSec) {
      jumatCycleEndSec = null;
      showPage(1, true);
      return null;
    }
  }

  const sholatKeys = ["subuh", "dzuhur", "ashar", "maghrib", "isya"];
  for (const key of sholatKeys) {
    if (key === "dzuhur" && isFriday) continue;
    const pSec = parseTimeToSec(prayerTimes[key]);
    if (pSec === null) continue;

    const label = key === "subuh" ? "Shubuh" : key.charAt(0).toUpperCase() + key.slice(1);
    const preStart = pSec - preSec;
    const adzanEnd = pSec + adzanSec;
    const iqomahEnd = adzanEnd + iqomahSec;

    if (preSec > 0 && nowSec >= preStart && nowSec < pSec) {
      return {
        key: `pre-${key}`,
        titleClass: "phase-title-pre",
        kicker: "MENUJU WAKTU SHOLAT",
        title: label.toUpperCase(),
        timerText: formatMmSs(pSec - nowSec),
        message: `${dMin.pre ?? 3} menit hitung mundur menuju waktu ${label}`,
        isManual: false
      };
    }

    if (adzanSec > 0 && nowSec >= pSec && nowSec < adzanEnd) {
      return {
        key: `adzan-${key}`,
        titleClass: "phase-title-adzan",
        kicker: `WAKTU SHOLAT ${label.toUpperCase()}`,
        title: "MENDENGARKAN ADZAN",
        timerText: formatMmSs(adzanEnd - nowSec),
        message: `${dMin.adzan ?? 5} menit mendengarkan adzan`,
        isManual: false
      };
    }

    if (iqomahSec > 0 && nowSec >= adzanEnd && nowSec < iqomahEnd) {
      return {
        key: `iqomah-${key}`,
        titleClass: "phase-title-iqomah",
        kicker: `MENUJU WAKTU IQOMAH • ${label.toUpperCase()}`,
        title: "PERSIAPAN IQOMAH",
        timerText: formatMmSs(iqomahEnd - nowSec),
        message: `${dMin.iqomah ?? 5} menit menuju waktu iqomah • Luruskan & rapatkan shaf`,
        isManual: false
      };
    }
  }

  return null;
}

function updateClockAndSchedule() {
  const now = new Date();

  const dayEl = document.getElementById("el-day");
  const masehiEl = document.getElementById("el-date-masehi");
  const hijriEl = document.getElementById("el-date-hijri");

  if (dayEl) dayEl.textContent = now.toLocaleDateString("id-ID", { weekday: "long" });
  if (masehiEl) {
    masehiEl.textContent = now.toLocaleDateString("id-ID", {
      day: "numeric", month: "long", year: "numeric"
    });
  }
  if (hijriEl) {
    try {
      hijriEl.textContent = new Intl.DateTimeFormat("id-ID-u-ca-islamic", {
        day: "numeric", month: "long", year: "numeric"
      }).format(now) + " H";
    } catch (e) {
      hijriEl.textContent = "";
    }
  }

  const hours24 = now.getHours();
  const hours12 = hours24 % 12 || 12;
  const hh = String(hours12).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  const ss = String(now.getSeconds()).padStart(2, "0");
  const ampm = hours24 >= 12 ? "PM" : "AM";

  const clockHmEl = document.getElementById("el-clock-hm");
  const ampmEl = document.getElementById("el-ampm");
  const secEl = document.getElementById("el-sec");

  if (clockHmEl) clockHmEl.textContent = `${hh}:${mm}`;
  if (ampmEl) ampmEl.textContent = ampm;
  if (secEl) secEl.textContent = ss;

  fetchPrayerSchedule(now);

  const nowSec = hours24 * 3600 + now.getMinutes() * 60 + now.getSeconds();
  const phaseData = evaluatePrayerAndJumatPhases(now, nowSec);
  setPhaseOverlay(phaseData);

  const order = ["subuh", "syuruq", "dzuhur", "ashar", "maghrib", "isya"];
  let nextKey = null;
  let minDiff = Infinity;

  for (const key of order) {
    const pSec = parseTimeToSec(prayerTimes[key]);
    if (pSec === null) continue;
    if (pSec > nowSec && (pSec - nowSec) < minDiff) {
      minDiff = pSec - nowSec;
      nextKey = key;
    }
  }

  document.querySelectorAll(".prayer-col").forEach((col) => {
    col.classList.remove("active");
  });

  const outsideCdEl = document.getElementById("el-outside-countdown");

  if (nextKey) {
    const activeCol = document.querySelector(`.prayer-col[data-sholat="${nextKey}"]`);
    if (activeCol) activeCol.classList.add("active");

    const label = nextKey.charAt(0).toUpperCase() + nextKey.slice(1);
    if (outsideCdEl) outsideCdEl.textContent = `Menuju Waktu ${label} : ${formatDuration(minDiff)}`;
  } else {
    const subuhCol = document.querySelector('.prayer-col[data-sholat="subuh"]');
    if (subuhCol) subuhCol.classList.add("active");

    const sSec = parseTimeToSec(prayerTimes.subuh || "04:06");
    const subuhSecTomorrow = (sSec !== null ? sSec : 14760) + 86400;
    if (outsideCdEl) outsideCdEl.textContent = `Menuju Waktu Subuh : ${formatDuration(subuhSecTomorrow - nowSec)}`;
  }
}

const modal = document.getElementById("settings-modal");
const securityModal = document.getElementById("security-popup-modal");
const securityCard = securityModal ? securityModal.querySelector(".security-popup-card") : null;
const securityPasswordInput = document.getElementById("cfg-security-password");
const securityErrorMsg = document.getElementById("security-error-msg");

function openSecurityPopup(onSuccess, onCancel) {
  if (!securityModal) {
    onSuccess();
    return;
  }

  pendingTitleChange = { onSuccess, onCancel };
  if (securityPasswordInput) securityPasswordInput.value = "";
  if (securityErrorMsg) securityErrorMsg.classList.add("hidden");
  securityModal.classList.remove("hidden");

  setTimeout(() => {
    if (securityPasswordInput) securityPasswordInput.focus();
  }, 50);
}

function closeSecurityPopup(confirmed) {
  const handler = pendingTitleChange;
  pendingTitleChange = null;

  if (securityModal) securityModal.classList.add("hidden");

  if (confirmed && handler && typeof handler.onSuccess === "function") {
    handler.onSuccess();
  } else if (!confirmed && handler && typeof handler.onCancel === "function") {
    handler.onCancel();
  }
}

function verifyTitleChangeIfNeeded(closeModalAfter = false, syncFirebase = false) {
  const titleInputEl = document.getElementById("cfg-title-text");
  const candidateTitle = titleInputEl ? titleInputEl.value : currentConfig.titleText;
  const isTitleChanged = candidateTitle !== currentConfig.titleText;

  if (!isTitleChanged || titleSecurityUnlocked) {
    readFormIntoConfig({ closeModalAfter, allowTitleChange: true, syncFirebase });
    return;
  }

  openSecurityPopup(
    () => {
      titleSecurityUnlocked = true;
      readFormIntoConfig({ closeModalAfter, allowTitleChange: true, syncFirebase });
    },
    () => {
      if (titleInputEl) titleInputEl.value = currentConfig.titleText;
      readFormIntoConfig({ closeModalAfter, allowTitleChange: false, syncFirebase });
    }
  );
}

function openSettings(defaultSection = "1") {
  titleSecurityUnlocked = false;
  pendingTitleChange = null;

  document.getElementById("cfg-p1-active").checked = Boolean(currentConfig.pagesActive[1]);
  document.getElementById("cfg-p2-active").checked = Boolean(currentConfig.pagesActive[2]);
  document.getElementById("cfg-p3-active").checked = Boolean(currentConfig.pagesActive[3]);
  document.getElementById("cfg-p4-active").checked = Boolean(currentConfig.pagesActive[4]);

  document.getElementById("cfg-p1-dur").value = currentConfig.pageDurations[1];
  document.getElementById("cfg-p2-dur").value = currentConfig.pageDurations[2];
  document.getElementById("cfg-p3-dur").value = currentConfig.pageDurations[3];
  document.getElementById("cfg-p4-dur").value = currentConfig.pageDurations[4];

  document.getElementById("cfg-bg-mode").value = currentConfig.bgMode;
  document.getElementById("cfg-bg-url").value = currentConfig.bgUrl;
  document.getElementById("cfg-grad-1").value = currentConfig.gradColors[0];
  document.getElementById("cfg-grad-2").value = currentConfig.gradColors[1];
  document.getElementById("cfg-grad-3").value = currentConfig.gradColors[2];
  document.getElementById("cfg-grad-4").value = currentConfig.gradColors[3];
  document.getElementById("cfg-overlay").value = currentConfig.overlayOpacity;
  document.getElementById("cfg-city-id").value = currentConfig.cityId;

  document.getElementById("cfg-logo-select").value = currentConfig.logoMode;
  document.getElementById("cfg-logo-custom-url").value = currentConfig.logoCustomUrl;
  document.getElementById("cfg-logo-size").value = currentConfig.logoSize;

  document.getElementById("cfg-title-text").value = currentConfig.titleText;
  document.getElementById("cfg-address-text").value = currentConfig.addressText;
  document.getElementById("cfg-title-align").value = currentConfig.titleAlign;
  document.getElementById("cfg-title-color").value = currentConfig.titleColor;
  document.getElementById("cfg-title-size").value = currentConfig.titleSize;
  document.getElementById("cfg-date-color").value = currentConfig.dateColor;

  document.getElementById("cfg-theme").value = currentConfig.theme || DEFAULT_CONFIG.theme;
  document.getElementById("cfg-clock-pos").value = currentConfig.clockPos || DEFAULT_CONFIG.clockPos;
  document.getElementById("cfg-clock-font").value = currentConfig.clockFont || DEFAULT_CONFIG.clockFont;
  document.getElementById("cfg-clock-style").value = currentConfig.clockStyle || DEFAULT_CONFIG.clockStyle;
  document.getElementById("cfg-clock-color").value = currentConfig.clockColor;
  document.getElementById("cfg-clock-size").value = currentConfig.clockSize;
  document.getElementById("cfg-spot-color").value = currentConfig.spotColor;
  document.getElementById("cfg-right-info").value = currentConfig.rightInfoText;

  document.getElementById("cfg-prayer-color").value = currentConfig.prayerColor;
  document.getElementById("cfg-prayer-size").value = currentConfig.prayerSize;
  document.getElementById("cfg-head-size").value = currentConfig.headSize;
  document.getElementById("cfg-countdown-color").value = currentConfig.countdownColor;
  document.getElementById("cfg-countdown-size").value = currentConfig.countdownSize;

  const dMin = currentConfig.phaseDurationsMin || DEFAULT_CONFIG.phaseDurationsMin;
  document.getElementById("cfg-dur-pre").value = dMin.pre ?? 3;
  document.getElementById("cfg-dur-adzan").value = dMin.adzan ?? 5;
  document.getElementById("cfg-dur-iqomah").value = dMin.iqomah ?? 5;

  const pSizes = currentConfig.phaseSizesRem || DEFAULT_CONFIG.phaseSizesRem;
  document.getElementById("cfg-size-pre").value = pSizes.preTitle ?? 3.6;
  document.getElementById("cfg-size-adzan").value = pSizes.adzanTitle ?? 3.6;
  document.getElementById("cfg-size-iqomah").value = pSizes.iqomahTitle ?? 3.4;
  document.getElementById("cfg-size-phase-timer").value = pSizes.timer ?? 7.2;
  document.getElementById("cfg-size-phase-msg").value = pSizes.message ?? 2.2;

  document.getElementById("cfg-marquee-text").value = currentConfig.marqueeText;
  document.getElementById("cfg-marquee-color").value = currentConfig.marqueeColor;
  document.getElementById("cfg-marquee-size").value = currentConfig.marqueeSize;
  document.getElementById("cfg-marquee-speed").value = currentConfig.marqueeSpeed;

  const j = currentConfig.jumat || DEFAULT_CONFIG.jumat;
  document.getElementById("cfg-imam-name").value = j.imam;
  document.getElementById("cfg-khotib-name").value = j.khotib;
  document.getElementById("cfg-muadzin-name").value = j.muadzin;
  document.getElementById("cfg-bilal-name").value = j.bilal;
  document.getElementById("cfg-role-color").value = j.roleColor;
  document.getElementById("cfg-role-size").value = j.roleSize;
  document.getElementById("cfg-name-color").value = j.nameColor;
  document.getElementById("cfg-name-size").value = j.nameSize;

  const ann = currentConfig.announcement || DEFAULT_CONFIG.announcement;
  document.getElementById("cfg-announcement-text").value = ann.text;
  document.getElementById("cfg-announcement-color").value = ann.color;
  document.getElementById("cfg-announcement-size").value = ann.size;
  document.getElementById("cfg-kas-masuk").value = ann.kasMasuk ?? DEFAULT_CONFIG.announcement.kasMasuk;
  document.getElementById("cfg-kas-digunakan").value = ann.kasDigunakan ?? DEFAULT_CONFIG.announcement.kasDigunakan;
  document.getElementById("cfg-kas-sisa").value = ann.kasSisa ?? DEFAULT_CONFIG.announcement.kasSisa;
  document.getElementById("cfg-kas-keterangan").value = ann.kasKeterangan ?? DEFAULT_CONFIG.announcement.kasKeterangan;
  document.getElementById("cfg-kas-anim").value = ann.kasAnim ?? DEFAULT_CONFIG.announcement.kasAnim;
  document.getElementById("cfg-kas-color").value = ann.kasColor ?? DEFAULT_CONFIG.announcement.kasColor;
  document.getElementById("cfg-kas-label-color").value = ann.kasLabelColor ?? DEFAULT_CONFIG.announcement.kasLabelColor;
  document.getElementById("cfg-kas-size").value = ann.kasSize ?? DEFAULT_CONFIG.announcement.kasSize;
  document.getElementById("cfg-kas-desc-size").value = ann.kasDescSize ?? DEFAULT_CONFIG.announcement.kasDescSize;

  document.getElementById("cfg-gallery-interval").value = currentConfig.galleryInterval || 5;
  for (let i = 1; i <= 8; i++) {
    const slot = (currentConfig.galleryPhotos && currentConfig.galleryPhotos[i - 1]) || DEFAULT_GALLERY_ITEMS[i - 1];
    document.getElementById(`cfg-g${i}-chk`).checked = Boolean(slot.checked);
    document.getElementById(`cfg-g${i}-url`).value = slot.url || "";
    document.getElementById(`cfg-g${i}-caption`).value = slot.caption || "";
  }

  toggleBgInputs();
  toggleLogoCustomInput();
  selectSettingsSection(defaultSection);
  modal.classList.remove("hidden");
}

const testBtnMap = [
  ["btn-test-pre", "pre"],
  ["btn-test-adzan", "adzan"],
  ["btn-test-iqomah", "iqomah"],
  ["btn-test-jumat-tausiyah", "jumat-tausiyah"],
  ["btn-test-jumat-adzan", "jumat-adzan"],
  ["btn-test-jumat-khutbah", "jumat-khutbah"]
];

testBtnMap.forEach(([btnId, phaseType]) => {
  const btn = document.getElementById(btnId);
  if (btn) {
    btn.addEventListener("click", () => {
      readFormIntoConfig({ closeModalAfter: true, allowTitleChange: true, syncFirebase: false });
      triggerManualPhaseTest(phaseType);
    });
  }
});

const stopPhaseBtn = document.getElementById("btn-stop-phase-test");
if (stopPhaseBtn) {
  stopPhaseBtn.addEventListener("click", stopManualPhaseTest);
}

const sectionSelectEl = document.getElementById("cfg-section-select");
if (sectionSelectEl) {
  sectionSelectEl.addEventListener("change", (e) => {
    selectSettingsSection(e.target.value);
  });
}

const btnConfirmSecurity = document.getElementById("btn-confirm-security");
const btnCancelSecurity = document.getElementById("btn-cancel-security");

if (btnConfirmSecurity) {
  btnConfirmSecurity.addEventListener("click", () => {
    const entered = securityPasswordInput ? securityPasswordInput.value : "";
    if (entered === TITLE_SECURITY_PASSWORD) {
      closeSecurityPopup(true);
    } else {
      if (securityErrorMsg) securityErrorMsg.classList.remove("hidden");
      if (securityCard) {
        securityCard.classList.remove("shake");
        void securityCard.offsetWidth;
        securityCard.classList.add("shake");
      }
      if (securityPasswordInput) {
        securityPasswordInput.focus();
        securityPasswordInput.select();
      }
    }
  });
}

if (btnCancelSecurity) {
  btnCancelSecurity.addEventListener("click", () => {
    closeSecurityPopup(false);
  });
}

if (securityPasswordInput) {
  securityPasswordInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (btnConfirmSecurity) btnConfirmSecurity.click();
    } else if (e.key === "Escape") {
      e.preventDefault();
      closeSecurityPopup(false);
    }
  });
}

const titleTextInputEl = document.getElementById("cfg-title-text");
if (titleTextInputEl) {
  titleTextInputEl.addEventListener("change", () => {
    verifyTitleChangeIfNeeded(false, false);
  });
}

const themeSelectEl = document.getElementById("cfg-theme");
if (themeSelectEl) {
  themeSelectEl.addEventListener("change", () => {
    const preset = THEME_PRESETS[themeSelectEl.value];
    if (preset) {
      document.getElementById("cfg-clock-color").value = preset.clockColor;
      document.getElementById("cfg-spot-color").value = preset.spotColor;
      document.getElementById("cfg-clock-font").value = preset.clockFont;
    }
    readFormIntoConfig({ closeModalAfter: false, allowTitleChange: true, syncFirebase: false });
  });
}

document.getElementById("cfg-bg-mode").addEventListener("change", () => {
  toggleBgInputs();
  readFormIntoConfig({ closeModalAfter: false, allowTitleChange: true, syncFirebase: false });
});

[
  "cfg-clock-pos",
  "cfg-clock-font",
  "cfg-clock-style",
  "cfg-clock-color",
  "cfg-clock-size",
  "cfg-spot-color",
  "cfg-grad-1",
  "cfg-grad-2",
  "cfg-grad-3",
  "cfg-grad-4",
  "cfg-overlay",
  "cfg-size-pre",
  "cfg-size-adzan",
  "cfg-size-iqomah",
  "cfg-size-phase-timer",
  "cfg-size-phase-msg",
  "cfg-kas-anim",
  "cfg-kas-color",
  "cfg-kas-label-color",
  "cfg-kas-size",
  "cfg-kas-desc-size"
].forEach((id) => {
  const el = document.getElementById(id);
  if (el) {
    const handler = () => readFormIntoConfig({ closeModalAfter: false, allowTitleChange: true, syncFirebase: false });
    el.addEventListener("input", handler);
    el.addEventListener("change", handler);
  }
});

const bgUrlInput = document.getElementById("cfg-bg-url");
const bgUrlHandler = () => readFormIntoConfig({ closeModalAfter: false, allowTitleChange: true, syncFirebase: false });
bgUrlInput.addEventListener("input", bgUrlHandler);
bgUrlInput.addEventListener("change", bgUrlHandler);
bgUrlInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    bgUrlHandler();
  }
});

document.getElementById("cfg-logo-select").addEventListener("change", toggleLogoCustomInput);

const logoSettingsBtn = document.getElementById("logo-box");
if (logoSettingsBtn) {
  logoSettingsBtn.addEventListener("click", () => openSettings("1"));
  logoSettingsBtn.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openSettings("1");
    }
  });
}

document.getElementById("btn-close-settings").addEventListener("click", () => modal.classList.add("hidden"));

document.addEventListener("keydown", (e) => {
  if (securityModal && !securityModal.classList.contains("hidden")) {
    if (e.key === "Escape") {
      e.preventDefault();
      closeSecurityPopup(false);
    }
    return;
  }

  const isModalVisible = modal && !modal.classList.contains("hidden");
  const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
  if (tag === "input" || tag === "textarea" || tag === "select") {
    if (e.key === "Escape" && isModalVisible) {
      modal.classList.add("hidden");
    }
    return;
  }

  if (e.key.toLowerCase() === "s" && !isModalVisible) openSettings("1");
  else if (e.key === "Escape" && isModalVisible) modal.classList.add("hidden");
  else if (!isModalVisible && ["1", "2", "3", "4"].includes(e.key)) {
    showPage(Number(e.key), true);
  }
});

document.getElementById("btn-save-settings").addEventListener("click", () => {
  verifyTitleChangeIfNeeded(true, true);
});

document.getElementById("btn-reset-default").addEventListener("click", () => {
  localStorage.removeItem("jws_jasma_config");
  titleSecurityUnlocked = false;
  pendingTitleChange = null;
  manualTestPhase = null;
  currentConfig = cloneDefaultConfig();
  lastSyncedConfigJson = JSON.stringify(currentConfig);
  activePageNum = 1;
  jumatCycleEndSec = null;
  lastFetchedDate = "";
  lastScheduleFailAt = 0;
  applyConfigToUI();
  pushConfigToFirebase(currentConfig);
  fetchPrayerSchedule(new Date());
  modal.classList.add("hidden");
});

loadConfig();
renderPrayerCards();
updateClockAndSchedule();
setInterval(updateClockAndSchedule, 1000);
setInterval(pullConfigFromFirebase, FIREBASE_SYNC_INTERVAL_MS);