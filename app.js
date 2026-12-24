(() => {
  const gateView = document.getElementById("gate-view");
  const letterView = document.getElementById("letter-view");
  const codeForm = document.getElementById("code-form");
  const codeInput = document.getElementById("code-input");
  const inputWrapper = document.getElementById("input-wrapper");
  const codeFeedback = document.getElementById("code-feedback");
  const backBtn = document.getElementById("back-btn");
  const downloadPdfBtn = document.getElementById("download-pdf-btn");
  const lockNotice = document.getElementById("lock-notice");
  const cdDays = document.getElementById("cd-days");
  const cdHours = document.getElementById("cd-hours");
  const cdMinutes = document.getElementById("cd-minutes");
  const cdSeconds = document.getElementById("cd-seconds");

  // Desbloqueo programado: cambiar ENABLE_UNLOCK_LOCK a true para activarlo
  const ENABLE_UNLOCK_LOCK = true;
  // 25 de diciembre de 2026 a las 00:00:00 hora Colombia (UTC-5)
  const UNLOCK_TIMESTAMP = Date.parse("2026-12-25T00:00:00-05:00");
  const FADE_DURATION_MS = 2800;
  let countdownTimerId = null;
  let pendingLockedCode = null;
  let activeAudio = null;
  let audioFadeRafId = null;

  const themeBackdrop = document.getElementById("theme-backdrop");
  const letterCard = document.querySelector(".letter-card");
  const letterInner = document.getElementById("letter-inner");
  const letterCorners = document.getElementById("letter-corners");
  const letterDecor = document.getElementById("letter-decor");
  const letterEmblem = document.getElementById("letter-emblem");
  const letterRecipient = document.getElementById("letter-recipient");
  const letterTitle = document.getElementById("letter-title");
  const letterSubtitle = document.getElementById("letter-subtitle");
  const letterBody = document.getElementById("letter-body");
  const riddleOverlay = document.getElementById("riddle-overlay");
  const riddlePrompt = document.getElementById("riddle-prompt");
  const riddleForm = document.getElementById("riddle-form");
  const riddleInput = document.getElementById("riddle-input");
  const riddleFeedback = document.getElementById("riddle-feedback");
  const letterSignature = document.getElementById("letter-signature");
  const letterDate = document.getElementById("letter-date");
  const letterFooterOrnament = document.getElementById("letter-footer-ornament");

  let activeRiddle = null;

  const THEME_ASSETS = {
    gordita: {
      backdrop: `
        <div class="backdrop-layer backdrop-layer--gordita">
          <!-- Tulipanes flotantes animados en el fondo -->
          <svg class="float-item float-item--1" viewBox="0 0 48 64" fill="none">
            <path d="M24 60V28" stroke="#15803d" stroke-width="3" stroke-linecap="round"/>
            <path d="M24 46C16 46 12 40 12 34C18 34 22 38 24 46Z" fill="#22c55e" stroke="#1f1703" stroke-width="1.6"/>
            <path d="M13 21C13 13 17.5 8 24 6C30.5 8 35 13 35 21C35 28 30 33 24 33C18 33 13 28 13 21Z" fill="#fb7185" stroke="#1f1703" stroke-width="2"/>
            <path d="M18 10L24 18L30 10" stroke="#1f1703" stroke-width="1.8" stroke-linecap="round"/>
          </svg>
          <svg class="float-item float-item--2" viewBox="0 0 48 64" fill="none">
            <path d="M24 60V28" stroke="#15803d" stroke-width="3" stroke-linecap="round"/>
            <path d="M24 44C32 44 36 38 36 32C30 32 26 36 24 44Z" fill="#4ade80" stroke="#1f1703" stroke-width="1.6"/>
            <path d="M13 21C13 13 17.5 8 24 6C30.5 8 35 13 35 21C35 28 30 33 24 33C18 33 13 28 13 21Z" fill="#fb923c" stroke="#1f1703" stroke-width="2"/>
            <path d="M18 10L24 18L30 10" stroke="#1f1703" stroke-width="1.8" stroke-linecap="round"/>
          </svg>
          <svg class="float-item float-item--3" viewBox="0 0 48 64" fill="none">
            <path d="M24 60V28" stroke="#15803d" stroke-width="3" stroke-linecap="round"/>
            <path d="M13 21C13 13 17.5 8 24 6C30.5 8 35 13 35 21C35 28 30 33 24 33C18 33 13 28 13 21Z" fill="#f43f5e" stroke="#1f1703" stroke-width="2"/>
            <path d="M18 10L24 18L30 10" stroke="#1f1703" stroke-width="1.8" stroke-linecap="round"/>
          </svg>
          <svg class="float-item float-item--4" viewBox="0 0 48 64" fill="none">
            <path d="M24 60V28" stroke="#15803d" stroke-width="3" stroke-linecap="round"/>
            <path d="M13 21C13 13 17.5 8 24 6C30.5 8 35 13 35 21C35 28 30 33 24 33C18 33 13 28 13 21Z" fill="#fffbeb" stroke="#1f1703" stroke-width="2"/>
            <path d="M18 10L24 18L30 10" stroke="#1f1703" stroke-width="1.8" stroke-linecap="round"/>
          </svg>
          <!-- Destellos editoriales -->
          <svg class="sparkle-item sparkle-item--1" viewBox="0 0 32 32" fill="none">
            <path d="M16 2L19.5 12.5L30 16L19.5 19.5L16 30L12.5 19.5L2 16L12.5 12.5L16 2Z" fill="#fffbeb" stroke="#1f1703" stroke-width="1.5"/>
          </svg>
          <svg class="sparkle-item sparkle-item--2" viewBox="0 0 32 32" fill="none">
            <path d="M16 2L19.5 12.5L30 16L19.5 19.5L16 30L12.5 19.5L2 16L12.5 12.5L16 2Z" fill="#fb7185" stroke="#1f1703" stroke-width="1.5"/>
          </svg>
          <svg class="sparkle-item sparkle-item--3" viewBox="0 0 32 32" fill="none">
            <path d="M16 2L19.5 12.5L30 16L19.5 19.5L16 30L12.5 19.5L2 16L12.5 12.5L16 2Z" fill="#facc15" stroke="#1f1703" stroke-width="1.5"/>
          </svg>
          <svg class="sparkle-item sparkle-item--4" viewBox="0 0 32 32" fill="none">
            <path d="M16 2L19.5 12.5L30 16L19.5 19.5L16 30L12.5 19.5L2 16L12.5 12.5L16 2Z" fill="#fb923c" stroke="#1f1703" stroke-width="1.5"/>
          </svg>
          <svg class="float-item float-item--5" viewBox="0 0 48 64" fill="none">
            <path d="M24 60V28" stroke="#15803d" stroke-width="3" stroke-linecap="round"/>
            <path d="M13 21C13 13 17.5 8 24 6C30.5 8 35 13 35 21C35 28 30 33 24 33C18 33 13 28 13 21Z" fill="#fde047" stroke="#1f1703" stroke-width="2"/>
            <path d="M18 10L24 18L30 10" stroke="#1f1703" stroke-width="1.8" stroke-linecap="round"/>
          </svg>
        </div>
      `,
      emblem: `
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <path d="M16 29V15" stroke="#15803d" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M16 24C12 24 9.5 21.5 9.5 18.5C12.5 18.5 15 20.5 16 24Z" fill="#22c55e" stroke="#1f1703" stroke-width="1.3"/>
          <path d="M16 22C20 22 22.5 19.5 22.5 16.5C19.5 16.5 17 18.5 16 22Z" fill="#4ade80" stroke="#1f1703" stroke-width="1.3"/>
          <path d="M10 11C10 7.5 12.5 5 16 4C19.5 5 22 7.5 22 11C22 14.8 19.3 17 16 17C12.7 17 10 14.8 10 11Z" fill="#fb7185" stroke="#1f1703" stroke-width="1.6"/>
          <path d="M13 5.5L16 9.5L19 5.5" stroke="#1f1703" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      `,
      decor: `
        <div class="decor-strip decor-strip--gordita">
          <svg class="tulip-garland" viewBox="0 0 340 50" fill="none">
            <g transform="translate(20,5)">
              <g class="tulip-bob tulip-bob--1">
                <path d="M14 40V18" stroke="#15803d" stroke-width="2.2" stroke-linecap="round"/>
                <path d="M7 13C7 8 10 5 14 4C18 5 21 8 21 13C21 17 18 20 14 20C10 20 7 17 7 13Z" fill="#fb7185" stroke="#1f1703" stroke-width="1.6"/>
                <path d="M11 6L14 11L17 6" stroke="#1f1703" stroke-width="1.4" stroke-linecap="round"/>
              </g>
            </g>
            <path class="star-twinkle" d="M84 24L87 16L90 24L98 27L90 30L87 38L84 30L76 27L84 24Z" fill="#f59e0b" stroke="#1f1703" stroke-width="1.2"/>
            <g transform="translate(116,3)">
              <g class="tulip-bob tulip-bob--2">
                <path d="M14 42V18" stroke="#15803d" stroke-width="2.2" stroke-linecap="round"/>
                <path d="M6 13C6 8 9.5 4.5 14 3.5C18.5 4.5 22 8 22 13C22 17.5 18.5 20.5 14 20.5C9.5 20.5 6 17.5 6 13Z" fill="#fb923c" stroke="#1f1703" stroke-width="1.6"/>
                <path d="M10.5 6L14 11L17.5 6" stroke="#1f1703" stroke-width="1.4" stroke-linecap="round"/>
              </g>
            </g>
            <g transform="translate(162,2)">
              <g class="tulip-bob tulip-bob--3">
                <path d="M14 43V18" stroke="#15803d" stroke-width="2.2" stroke-linecap="round"/>
                <path d="M6 13C6 8 9.5 4.5 14 3.5C18.5 4.5 22 8 22 13C22 17.5 18.5 20.5 14 20.5C9.5 20.5 6 17.5 6 13Z" fill="#fde047" stroke="#1f1703" stroke-width="1.6"/>
                <path d="M10.5 6L14 11L17.5 6" stroke="#1f1703" stroke-width="1.4" stroke-linecap="round"/>
              </g>
            </g>
            <g transform="translate(208,3)">
              <g class="tulip-bob tulip-bob--4">
                <path d="M14 42V18" stroke="#15803d" stroke-width="2.2" stroke-linecap="round"/>
                <path d="M6 13C6 8 9.5 4.5 14 3.5C18.5 4.5 22 8 22 13C22 17.5 18.5 20.5 14 20.5C9.5 20.5 6 17.5 6 13Z" fill="#fffbeb" stroke="#1f1703" stroke-width="1.6"/>
                <path d="M10.5 6L14 11L17.5 6" stroke="#1f1703" stroke-width="1.4" stroke-linecap="round"/>
              </g>
            </g>
            <path class="star-twinkle" d="M254 24L257 16L260 24L268 27L260 30L257 38L254 30L246 27L254 24Z" fill="#f59e0b" stroke="#1f1703" stroke-width="1.2"/>
            <g transform="translate(288,5)">
              <g class="tulip-bob tulip-bob--1">
                <path d="M14 40V18" stroke="#15803d" stroke-width="2.2" stroke-linecap="round"/>
                <path d="M7 13C7 8 10 5 14 4C18 5 21 8 21 13C21 17 18 20 14 20C10 20 7 17 7 13Z" fill="#f43f5e" stroke="#1f1703" stroke-width="1.6"/>
                <path d="M11 6L14 11L17 6" stroke="#1f1703" stroke-width="1.4" stroke-linecap="round"/>
              </g>
            </g>
          </svg>
        </div>
      `,
      corners: `
        <span class="corner-mark corner-mark--tl">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><path d="M14 2L16.8 11.2L26 14L16.8 16.8L14 26L11.2 16.8L2 14L11.2 11.2L14 2Z" fill="#facc15" stroke="#1f1703" stroke-width="1.6"/></svg>
        </span>
        <span class="corner-mark corner-mark--tr">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><path d="M14 24V13" stroke="#15803d" stroke-width="2" stroke-linecap="round"/><path d="M9 10C9 6.5 11.2 4.5 14 3.5C16.8 4.5 19 6.5 19 10C19 13 16.8 15 14 15C11.2 15 9 13 9 10Z" fill="#fb7185" stroke="#1f1703" stroke-width="1.5"/></svg>
        </span>
        <span class="corner-mark corner-mark--bl">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><path d="M14 24V13" stroke="#15803d" stroke-width="2" stroke-linecap="round"/><path d="M9 10C9 6.5 11.2 4.5 14 3.5C16.8 4.5 19 6.5 19 10C19 13 16.8 15 14 15C11.2 15 9 13 9 10Z" fill="#fb923c" stroke="#1f1703" stroke-width="1.5"/></svg>
        </span>
        <span class="corner-mark corner-mark--br">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><path d="M14 2L16.8 11.2L26 14L16.8 16.8L14 26L11.2 16.8L2 14L11.2 11.2L14 2Z" fill="#fb7185" stroke="#1f1703" stroke-width="1.6"/></svg>
        </span>
      `,
      footerOrnament: `
        <svg width="160" height="28" viewBox="0 0 160 28" fill="none">
          <path d="M6 14H56M104 14H154" stroke="#1f1703" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="4 4"/>
          <path d="M80 25V12" stroke="#15803d" stroke-width="2" stroke-linecap="round"/>
          <path d="M73 10C73 6.5 76 3.5 80 2.5C84 3.5 87 6.5 87 10C87 14 84 16.5 80 16.5C76 16.5 73 14 73 10Z" fill="#facc15" stroke="#1f1703" stroke-width="1.5"/>
        </svg>
      `
    },

    myriam: {
      backdrop: `
        <div class="backdrop-layer backdrop-layer--myriam">
          <!-- Coronas y polvo de oro flotando en el fondo verde real -->
          <svg class="royal-float royal-float--1" viewBox="0 0 48 36" fill="none">
            <path d="M6 28L10 10L18 18L24 6L30 18L38 10L42 28H6Z" fill="#d4af37" fill-opacity="0.16" stroke="#d4af37" stroke-width="1.8" stroke-linejoin="round"/>
            <path d="M8 32H40" stroke="#f3d97d" stroke-width="1.8" stroke-linecap="round"/>
          </svg>
          <svg class="royal-float royal-float--2" viewBox="0 0 48 36" fill="none">
            <path d="M6 28L10 10L18 18L24 6L30 18L38 10L42 28H6Z" fill="#d4af37" fill-opacity="0.14" stroke="#f3d97d" stroke-width="1.6" stroke-linejoin="round"/>
            <path d="M8 32H40" stroke="#d4af37" stroke-width="1.6" stroke-linecap="round"/>
          </svg>
          <span class="gold-mote gold-mote--1"></span>
          <span class="gold-mote gold-mote--2"></span>
          <span class="gold-mote gold-mote--3"></span>
          <span class="gold-mote gold-mote--4"></span>
          <span class="gold-mote gold-mote--5"></span>
          <span class="gold-mote gold-mote--6"></span>
        </div>
      `,
      emblem: `
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <path d="M5 23L7.5 10L12.5 15.5L16 7L19.5 15.5L24.5 10L27 23H5Z" fill="#e5c158" fill-opacity="0.32" stroke="#f3d97d" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="M6.5 26H25.5" stroke="#f3d97d" stroke-width="2" stroke-linecap="round"/>
          <circle cx="16" cy="5" r="1.5" fill="#fef08a"/>
          <circle cx="7" cy="8.5" r="1.3" fill="#f3d97d"/>
          <circle cx="25" cy="8.5" r="1.3" fill="#f3d97d"/>
        </svg>
      `,
      decor: `
        <div class="decor-strip decor-strip--myriam">
          <span class="gold-rule"></span>
          <svg width="110" height="28" viewBox="0 0 110 28" fill="none">
            <path d="M2 14H34M76 14H108" stroke="#d4af37" stroke-width="1.4" stroke-linecap="round"/>
            <circle cx="38" cy="14" r="2" fill="#f3d97d"/>
            <circle cx="72" cy="14" r="2" fill="#f3d97d"/>
            <path d="M44 20L46.5 9L51 14L55 6L59 14L63.5 9L66 20H44Z" fill="#d4af37" fill-opacity="0.28" stroke="#f3d97d" stroke-width="1.6" stroke-linejoin="round"/>
            <path d="M45 22.5H65" stroke="#f3d97d" stroke-width="1.6" stroke-linecap="round"/>
          </svg>
          <span class="gold-rule"></span>
        </div>
      `,
      corners: `
        <span class="corner-mark corner-mark--tl">
          <svg width="38" height="38" viewBox="0 0 38 38" fill="none"><path d="M3 26V3H26" stroke="#d4af37" stroke-width="2"/><path d="M8 19V8H19" stroke="#f3d97d" stroke-width="1.3"/><circle cx="8" cy="8" r="2" fill="#f3d97d"/></svg>
        </span>
        <span class="corner-mark corner-mark--tr">
          <svg width="38" height="38" viewBox="0 0 38 38" fill="none"><path d="M35 26V3H12" stroke="#d4af37" stroke-width="2"/><path d="M30 19V8H19" stroke="#f3d97d" stroke-width="1.3"/><circle cx="30" cy="8" r="2" fill="#f3d97d"/></svg>
        </span>
        <span class="corner-mark corner-mark--bl">
          <svg width="38" height="38" viewBox="0 0 38 38" fill="none"><path d="M3 12V35H26" stroke="#d4af37" stroke-width="2"/><path d="M8 19V30H19" stroke="#f3d97d" stroke-width="1.3"/><circle cx="8" cy="30" r="2" fill="#f3d97d"/></svg>
        </span>
        <span class="corner-mark corner-mark--br">
          <svg width="38" height="38" viewBox="0 0 38 38" fill="none"><path d="M35 12V35H12" stroke="#d4af37" stroke-width="2"/><path d="M30 19V30H19" stroke="#f3d97d" stroke-width="1.3"/><circle cx="30" cy="30" r="2" fill="#f3d97d"/></svg>
        </span>
      `,
      footerOrnament: `
        <svg width="210" height="36" viewBox="0 0 210 36" fill="none">
          <path d="M8 18H70M140 18H202" stroke="#d4af37" stroke-width="1.4" stroke-linecap="round"/>
          <circle cx="105" cy="18" r="14" fill="#0d261c" stroke="#d4af37" stroke-width="1.8"/>
          <circle cx="105" cy="18" r="10.5" stroke="#f3d97d" stroke-width="0.9" stroke-dasharray="2 2"/>
          <path d="M97 22L99 14L102.5 17.5L105 12L107.5 17.5L111 14L113 22H97Z" fill="#d4af37" fill-opacity="0.45" stroke="#f3d97d" stroke-width="1.2" stroke-linejoin="round"/>
        </svg>
      `
    },

    lumi: {
      backdrop: `
        <div class="backdrop-layer backdrop-layer--lumi">
          <!-- Muchos globitos/linternas flotantes ascendiendo al tiempo -->
          <svg class="lantern-float lantern-float--1" viewBox="0 0 32 42" fill="none">
            <rect x="6" y="6" width="20" height="28" rx="4" fill="url(#lumiLanternA)" stroke="#f59e0b" stroke-width="1.6"/>
            <circle cx="16" cy="20" r="4.5" fill="#fffbeb"/>
            <path d="M9 34H23" stroke="#b45309" stroke-width="2" stroke-linecap="round"/>
            <defs><linearGradient id="lumiLanternA" x1="16" y1="6" x2="16" y2="34" gradientUnits="userSpaceOnUse"><stop stop-color="#fef08a"/><stop offset="1" stop-color="#fb923c"/></linearGradient></defs>
          </svg>
          <svg class="lantern-float lantern-float--2" viewBox="0 0 32 42" fill="none">
            <rect x="6" y="6" width="20" height="28" rx="4" fill="url(#lumiLanternB)" stroke="#ec4899" stroke-width="1.6"/>
            <circle cx="16" cy="20" r="4.5" fill="#fef9c3"/>
            <path d="M9 34H23" stroke="#9d174d" stroke-width="2" stroke-linecap="round"/>
            <defs><linearGradient id="lumiLanternB" x1="16" y1="6" x2="16" y2="34" gradientUnits="userSpaceOnUse"><stop stop-color="#fbcfe8"/><stop offset="1" stop-color="#f472b6"/></linearGradient></defs>
          </svg>
          <svg class="lantern-float lantern-float--3" viewBox="0 0 32 42" fill="none">
            <rect x="6" y="6" width="20" height="28" rx="4" fill="url(#lumiLanternC)" stroke="#eab308" stroke-width="1.6"/>
            <circle cx="16" cy="20" r="4.5" fill="#ffffff"/>
            <path d="M9 34H23" stroke="#b45309" stroke-width="2" stroke-linecap="round"/>
            <defs><linearGradient id="lumiLanternC" x1="16" y1="6" x2="16" y2="34" gradientUnits="userSpaceOnUse"><stop stop-color="#fde047"/><stop offset="1" stop-color="#f59e0b"/></linearGradient></defs>
          </svg>
          <svg class="lantern-float lantern-float--4" viewBox="0 0 32 42" fill="none">
            <rect x="6" y="6" width="20" height="28" rx="4" fill="url(#lumiLanternD)" stroke="#38bdf8" stroke-width="1.6"/>
            <circle cx="16" cy="20" r="4.5" fill="#fef9c3"/>
            <path d="M9 34H23" stroke="#0369a1" stroke-width="2" stroke-linecap="round"/>
            <defs><linearGradient id="lumiLanternD" x1="16" y1="6" x2="16" y2="34" gradientUnits="userSpaceOnUse"><stop stop-color="#bae6fd"/><stop offset="1" stop-color="#7dd3fc"/></linearGradient></defs>
          </svg>
          <svg class="lantern-float lantern-float--5" viewBox="0 0 32 42" fill="none">
            <rect x="6" y="6" width="20" height="28" rx="4" fill="#fde047" stroke="#b45309" stroke-width="1.6"/>
            <circle cx="16" cy="20" r="4.5" fill="#fffbeb"/>
            <path d="M9 34H23" stroke="#92400e" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <svg class="lantern-float lantern-float--6" viewBox="0 0 32 42" fill="none">
            <rect x="6" y="6" width="20" height="28" rx="4" fill="#e9d5ff" stroke="#9333ea" stroke-width="1.6"/>
            <circle cx="16" cy="20" r="4.5" fill="#fef08a"/>
            <path d="M9 34H23" stroke="#6b21a8" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <svg class="lantern-float lantern-float--7" viewBox="0 0 32 42" fill="none">
            <rect x="6" y="6" width="20" height="28" rx="4" fill="#f9a8d4" stroke="#db2777" stroke-width="1.6"/>
            <circle cx="16" cy="20" r="4.5" fill="#fffbeb"/>
            <path d="M9 34H23" stroke="#9d174d" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <svg class="lantern-float lantern-float--8" viewBox="0 0 32 42" fill="none">
            <rect x="6" y="6" width="20" height="28" rx="4" fill="#fef08a" stroke="#d97706" stroke-width="1.6"/>
            <circle cx="16" cy="20" r="4.5" fill="#ffffff"/>
            <path d="M9 34H23" stroke="#b45309" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <svg class="lantern-float lantern-float--9" viewBox="0 0 32 42" fill="none">
            <rect x="6" y="6" width="20" height="28" rx="4" fill="#bae6fd" stroke="#0284c7" stroke-width="1.6"/>
            <circle cx="16" cy="20" r="4.5" fill="#fef9c3"/>
            <path d="M9 34H23" stroke="#0369a1" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <svg class="lantern-float lantern-float--10" viewBox="0 0 32 42" fill="none">
            <rect x="6" y="6" width="20" height="28" rx="4" fill="#fb923c" stroke="#c2410c" stroke-width="1.6"/>
            <circle cx="16" cy="20" r="4.5" fill="#fffbeb"/>
            <path d="M9 34H23" stroke="#9a3412" stroke-width="2" stroke-linecap="round"/>
          </svg>

          <!-- Muchas flores doradas y de Corona con pétalos intercalados -->
          <svg class="lumi-flower lumi-flower--1" viewBox="0 0 36 36" fill="none">
            <path d="M18 33V19" stroke="#4ade80" stroke-width="2.2" stroke-linecap="round"/>
            <g transform="translate(18,14)">
              <ellipse cx="0" cy="-7" rx="2.6" ry="5.5" transform="rotate(30)" fill="#f59e0b" stroke="#b45309" stroke-width="1"/>
              <ellipse cx="0" cy="-7" rx="2.6" ry="5.5" transform="rotate(90)" fill="#f59e0b" stroke="#b45309" stroke-width="1"/>
              <ellipse cx="0" cy="-7" rx="2.6" ry="5.5" transform="rotate(150)" fill="#f59e0b" stroke="#b45309" stroke-width="1"/>
              <ellipse cx="0" cy="-7" rx="2.6" ry="5.5" transform="rotate(210)" fill="#f59e0b" stroke="#b45309" stroke-width="1"/>
              <ellipse cx="0" cy="-7" rx="2.6" ry="5.5" transform="rotate(270)" fill="#f59e0b" stroke="#b45309" stroke-width="1"/>
              <ellipse cx="0" cy="-7" rx="2.6" ry="5.5" transform="rotate(330)" fill="#f59e0b" stroke="#b45309" stroke-width="1"/>
              <ellipse cx="0" cy="-6.5" rx="2.8" ry="5.5" transform="rotate(0)" fill="#fde047" stroke="#b45309" stroke-width="1.1"/>
              <ellipse cx="0" cy="-6.5" rx="2.8" ry="5.5" transform="rotate(60)" fill="#fde047" stroke="#b45309" stroke-width="1.1"/>
              <ellipse cx="0" cy="-6.5" rx="2.8" ry="5.5" transform="rotate(120)" fill="#fde047" stroke="#b45309" stroke-width="1.1"/>
              <ellipse cx="0" cy="-6.5" rx="2.8" ry="5.5" transform="rotate(180)" fill="#fde047" stroke="#b45309" stroke-width="1.1"/>
              <ellipse cx="0" cy="-6.5" rx="2.8" ry="5.5" transform="rotate(240)" fill="#fde047" stroke="#b45309" stroke-width="1.1"/>
              <ellipse cx="0" cy="-6.5" rx="2.8" ry="5.5" transform="rotate(300)" fill="#fde047" stroke="#b45309" stroke-width="1.1"/>
              <circle cx="0" cy="0" r="3" fill="#f59e0b" stroke="#b45309" stroke-width="1"/>
            </g>
          </svg>
          <svg class="lumi-flower lumi-flower--2" viewBox="0 0 36 36" fill="none">
            <path d="M18 33V19" stroke="#4ade80" stroke-width="2.2" stroke-linecap="round"/>
            <g transform="translate(18,14)">
              <ellipse cx="0" cy="-7" rx="2.6" ry="5.5" transform="rotate(30)" fill="#eab308" stroke="#a16207" stroke-width="1"/>
              <ellipse cx="0" cy="-7" rx="2.6" ry="5.5" transform="rotate(90)" fill="#eab308" stroke="#a16207" stroke-width="1"/>
              <ellipse cx="0" cy="-7" rx="2.6" ry="5.5" transform="rotate(150)" fill="#eab308" stroke="#a16207" stroke-width="1"/>
              <ellipse cx="0" cy="-7" rx="2.6" ry="5.5" transform="rotate(210)" fill="#eab308" stroke="#a16207" stroke-width="1"/>
              <ellipse cx="0" cy="-7" rx="2.6" ry="5.5" transform="rotate(270)" fill="#eab308" stroke="#a16207" stroke-width="1"/>
              <ellipse cx="0" cy="-7" rx="2.6" ry="5.5" transform="rotate(330)" fill="#eab308" stroke="#a16207" stroke-width="1"/>
              <ellipse cx="0" cy="-6.5" rx="2.8" ry="5.5" transform="rotate(0)" fill="#fef08a" stroke="#a16207" stroke-width="1.1"/>
              <ellipse cx="0" cy="-6.5" rx="2.8" ry="5.5" transform="rotate(60)" fill="#fef08a" stroke="#a16207" stroke-width="1.1"/>
              <ellipse cx="0" cy="-6.5" rx="2.8" ry="5.5" transform="rotate(120)" fill="#fef08a" stroke="#a16207" stroke-width="1.1"/>
              <ellipse cx="0" cy="-6.5" rx="2.8" ry="5.5" transform="rotate(180)" fill="#fef08a" stroke="#a16207" stroke-width="1.1"/>
              <ellipse cx="0" cy="-6.5" rx="2.8" ry="5.5" transform="rotate(240)" fill="#fef08a" stroke="#a16207" stroke-width="1.1"/>
              <ellipse cx="0" cy="-6.5" rx="2.8" ry="5.5" transform="rotate(300)" fill="#fef08a" stroke="#a16207" stroke-width="1.1"/>
              <circle cx="0" cy="0" r="3" fill="#f59e0b" stroke="#b45309" stroke-width="1"/>
            </g>
          </svg>
          <svg class="lumi-flower lumi-flower--3" viewBox="0 0 36 36" fill="none">
            <path d="M18 33V19" stroke="#4ade80" stroke-width="2.2" stroke-linecap="round"/>
            <g transform="translate(18,14)">
              <ellipse cx="0" cy="-7" rx="2.6" ry="5.5" transform="rotate(30)" fill="#d97706" stroke="#92400e" stroke-width="1"/>
              <ellipse cx="0" cy="-7" rx="2.6" ry="5.5" transform="rotate(90)" fill="#d97706" stroke="#92400e" stroke-width="1"/>
              <ellipse cx="0" cy="-7" rx="2.6" ry="5.5" transform="rotate(150)" fill="#d97706" stroke="#92400e" stroke-width="1"/>
              <ellipse cx="0" cy="-7" rx="2.6" ry="5.5" transform="rotate(210)" fill="#d97706" stroke="#92400e" stroke-width="1"/>
              <ellipse cx="0" cy="-7" rx="2.6" ry="5.5" transform="rotate(270)" fill="#d97706" stroke="#92400e" stroke-width="1"/>
              <ellipse cx="0" cy="-7" rx="2.6" ry="5.5" transform="rotate(330)" fill="#d97706" stroke="#92400e" stroke-width="1"/>
              <ellipse cx="0" cy="-6.5" rx="2.8" ry="5.5" transform="rotate(0)" fill="#fbbf24" stroke="#92400e" stroke-width="1.1"/>
              <ellipse cx="0" cy="-6.5" rx="2.8" ry="5.5" transform="rotate(60)" fill="#fbbf24" stroke="#92400e" stroke-width="1.1"/>
              <ellipse cx="0" cy="-6.5" rx="2.8" ry="5.5" transform="rotate(120)" fill="#fbbf24" stroke="#92400e" stroke-width="1.1"/>
              <ellipse cx="0" cy="-6.5" rx="2.8" ry="5.5" transform="rotate(180)" fill="#fbbf24" stroke="#92400e" stroke-width="1.1"/>
              <ellipse cx="0" cy="-6.5" rx="2.8" ry="5.5" transform="rotate(240)" fill="#fbbf24" stroke="#92400e" stroke-width="1.1"/>
              <ellipse cx="0" cy="-6.5" rx="2.8" ry="5.5" transform="rotate(300)" fill="#fbbf24" stroke="#92400e" stroke-width="1.1"/>
              <circle cx="0" cy="0" r="3" fill="#fef08a" stroke="#b45309" stroke-width="1"/>
            </g>
          </svg>
          <svg class="lumi-flower lumi-flower--4" viewBox="0 0 36 36" fill="none">
            <path d="M18 33V19" stroke="#4ade80" stroke-width="2.2" stroke-linecap="round"/>
            <g transform="translate(18,14)">
              <ellipse cx="0" cy="-7" rx="2.6" ry="5.5" transform="rotate(30)" fill="#f59e0b" stroke="#b45309" stroke-width="1"/>
              <ellipse cx="0" cy="-7" rx="2.6" ry="5.5" transform="rotate(90)" fill="#f59e0b" stroke="#b45309" stroke-width="1"/>
              <ellipse cx="0" cy="-7" rx="2.6" ry="5.5" transform="rotate(150)" fill="#f59e0b" stroke="#b45309" stroke-width="1"/>
              <ellipse cx="0" cy="-7" rx="2.6" ry="5.5" transform="rotate(210)" fill="#f59e0b" stroke="#b45309" stroke-width="1"/>
              <ellipse cx="0" cy="-7" rx="2.6" ry="5.5" transform="rotate(270)" fill="#f59e0b" stroke="#b45309" stroke-width="1"/>
              <ellipse cx="0" cy="-7" rx="2.6" ry="5.5" transform="rotate(330)" fill="#f59e0b" stroke="#b45309" stroke-width="1"/>
              <ellipse cx="0" cy="-6.5" rx="2.8" ry="5.5" transform="rotate(0)" fill="#fde047" stroke="#b45309" stroke-width="1.1"/>
              <ellipse cx="0" cy="-6.5" rx="2.8" ry="5.5" transform="rotate(60)" fill="#fde047" stroke="#b45309" stroke-width="1.1"/>
              <ellipse cx="0" cy="-6.5" rx="2.8" ry="5.5" transform="rotate(120)" fill="#fde047" stroke="#b45309" stroke-width="1.1"/>
              <ellipse cx="0" cy="-6.5" rx="2.8" ry="5.5" transform="rotate(180)" fill="#fde047" stroke="#b45309" stroke-width="1.1"/>
              <ellipse cx="0" cy="-6.5" rx="2.8" ry="5.5" transform="rotate(240)" fill="#fde047" stroke="#b45309" stroke-width="1.1"/>
              <ellipse cx="0" cy="-6.5" rx="2.8" ry="5.5" transform="rotate(300)" fill="#fde047" stroke="#b45309" stroke-width="1.1"/>
              <circle cx="0" cy="0" r="3" fill="#f59e0b" stroke="#b45309" stroke-width="1"/>
            </g>
          </svg>
          <svg class="lumi-flower lumi-flower--5" viewBox="0 0 36 36" fill="none">
            <path d="M18 33V19" stroke="#4ade80" stroke-width="2.2" stroke-linecap="round"/>
            <g transform="translate(18,14)">
              <ellipse cx="0" cy="-7" rx="2.6" ry="5.5" transform="rotate(30)" fill="#facc15" stroke="#a16207" stroke-width="1"/>
              <ellipse cx="0" cy="-7" rx="2.6" ry="5.5" transform="rotate(90)" fill="#facc15" stroke="#a16207" stroke-width="1"/>
              <ellipse cx="0" cy="-7" rx="2.6" ry="5.5" transform="rotate(150)" fill="#facc15" stroke="#a16207" stroke-width="1"/>
              <ellipse cx="0" cy="-7" rx="2.6" ry="5.5" transform="rotate(210)" fill="#facc15" stroke="#a16207" stroke-width="1"/>
              <ellipse cx="0" cy="-7" rx="2.6" ry="5.5" transform="rotate(270)" fill="#facc15" stroke="#a16207" stroke-width="1"/>
              <ellipse cx="0" cy="-7" rx="2.6" ry="5.5" transform="rotate(330)" fill="#facc15" stroke="#a16207" stroke-width="1"/>
              <ellipse cx="0" cy="-6.5" rx="2.8" ry="5.5" transform="rotate(0)" fill="#fffbeb" stroke="#a16207" stroke-width="1.1"/>
              <ellipse cx="0" cy="-6.5" rx="2.8" ry="5.5" transform="rotate(60)" fill="#fffbeb" stroke="#a16207" stroke-width="1.1"/>
              <ellipse cx="0" cy="-6.5" rx="2.8" ry="5.5" transform="rotate(120)" fill="#fffbeb" stroke="#a16207" stroke-width="1.1"/>
              <ellipse cx="0" cy="-6.5" rx="2.8" ry="5.5" transform="rotate(180)" fill="#fffbeb" stroke="#a16207" stroke-width="1.1"/>
              <ellipse cx="0" cy="-6.5" rx="2.8" ry="5.5" transform="rotate(240)" fill="#fffbeb" stroke="#a16207" stroke-width="1.1"/>
              <ellipse cx="0" cy="-6.5" rx="2.8" ry="5.5" transform="rotate(300)" fill="#fffbeb" stroke="#a16207" stroke-width="1.1"/>
              <circle cx="0" cy="0" r="3" fill="#eab308" stroke="#92400e" stroke-width="1"/>
            </g>
          </svg>
          <svg class="lumi-flower lumi-flower--6" viewBox="0 0 36 36" fill="none">
            <path d="M18 33V19" stroke="#4ade80" stroke-width="2.2" stroke-linecap="round"/>
            <g transform="translate(18,14)">
              <ellipse cx="0" cy="-7" rx="2.6" ry="5.5" transform="rotate(30)" fill="#f59e0b" stroke="#b45309" stroke-width="1"/>
              <ellipse cx="0" cy="-7" rx="2.6" ry="5.5" transform="rotate(90)" fill="#f59e0b" stroke="#b45309" stroke-width="1"/>
              <ellipse cx="0" cy="-7" rx="2.6" ry="5.5" transform="rotate(150)" fill="#f59e0b" stroke="#b45309" stroke-width="1"/>
              <ellipse cx="0" cy="-7" rx="2.6" ry="5.5" transform="rotate(210)" fill="#f59e0b" stroke="#b45309" stroke-width="1"/>
              <ellipse cx="0" cy="-7" rx="2.6" ry="5.5" transform="rotate(270)" fill="#f59e0b" stroke="#b45309" stroke-width="1"/>
              <ellipse cx="0" cy="-7" rx="2.6" ry="5.5" transform="rotate(330)" fill="#f59e0b" stroke="#b45309" stroke-width="1"/>
              <ellipse cx="0" cy="-6.5" rx="2.8" ry="5.5" transform="rotate(0)" fill="#facc15" stroke="#b45309" stroke-width="1.1"/>
              <ellipse cx="0" cy="-6.5" rx="2.8" ry="5.5" transform="rotate(60)" fill="#facc15" stroke="#b45309" stroke-width="1.1"/>
              <ellipse cx="0" cy="-6.5" rx="2.8" ry="5.5" transform="rotate(120)" fill="#facc15" stroke="#b45309" stroke-width="1.1"/>
              <ellipse cx="0" cy="-6.5" rx="2.8" ry="5.5" transform="rotate(180)" fill="#facc15" stroke="#b45309" stroke-width="1.1"/>
              <ellipse cx="0" cy="-6.5" rx="2.8" ry="5.5" transform="rotate(240)" fill="#facc15" stroke="#b45309" stroke-width="1.1"/>
              <ellipse cx="0" cy="-6.5" rx="2.8" ry="5.5" transform="rotate(300)" fill="#facc15" stroke="#b45309" stroke-width="1.1"/>
              <circle cx="0" cy="0" r="3" fill="#fde047" stroke="#b45309" stroke-width="1"/>
            </g>
          </svg>

          <!-- Soles de Corona de 8 puntas girando -->
          <svg class="corona-sun-bg corona-sun-bg--1" viewBox="0 0 40 40" fill="none">
            <circle cx="20" cy="20" r="6.5" fill="#fde047" fill-opacity="0.38" stroke="#fde047" stroke-width="1.5"/>
            <path d="M20 2L22 10H18L20 2ZM20 38L22 30H18L20 38ZM2 20L10 18V22L2 20ZM38 20L30 18V22L38 20Z" fill="#fde047" fill-opacity="0.65"/>
            <path d="M7.3 7.3L14.2 11.4L11.4 14.2L7.3 7.3ZM32.7 32.7L25.8 28.6L28.6 25.8L32.7 32.7ZM32.7 7.3L28.6 14.2L25.8 11.4L32.7 7.3ZM7.3 32.7L11.4 25.8L14.2 28.6L7.3 32.7Z" fill="#f59e0b" fill-opacity="0.7"/>
          </svg>
          <svg class="corona-sun-bg corona-sun-bg--2" viewBox="0 0 40 40" fill="none">
            <circle cx="20" cy="20" r="6.5" fill="#f9a8d4" fill-opacity="0.38" stroke="#f9a8d4" stroke-width="1.5"/>
            <path d="M20 2L22 10H18L20 2ZM20 38L22 30H18L20 38ZM2 20L10 18V22L2 20ZM38 20L30 18V22L38 20Z" fill="#f9a8d4" fill-opacity="0.65"/>
            <path d="M7.3 7.3L14.2 11.4L11.4 14.2L7.3 7.3ZM32.7 32.7L25.8 28.6L28.6 25.8L32.7 32.7ZM32.7 7.3L28.6 14.2L25.8 11.4L32.7 7.3ZM7.3 32.7L11.4 25.8L14.2 28.6L7.3 32.7Z" fill="#fde047" fill-opacity="0.7"/>
          </svg>
        </div>
      `,
      emblem: `
        <svg class="sun-spin" width="34" height="34" viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="6" fill="#fde047" stroke="#9333ea" stroke-width="1.5"/>
          <path d="M16 3L17.6 8.5H14.4L16 3ZM16 29L17.6 23.5H14.4L16 29ZM3 16L8.5 14.4V17.6L3 16ZM29 16L23.5 14.4V17.6L29 16Z" fill="#f59e0b"/>
          <path d="M6.8 6.8L11.5 9.8L9.8 11.5L6.8 6.8ZM25.2 25.2L20.5 22.2L22.2 20.5L25.2 25.2ZM25.2 6.8L22.2 11.5L20.5 9.8L25.2 6.8ZM6.8 25.2L9.8 20.5L11.5 22.2L6.8 25.2Z" fill="#ec4899"/>
        </svg>
      `,
      decor: `
        <div class="decor-strip decor-strip--lumi">
          <svg class="golden-hair-wave" viewBox="0 0 340 28" fill="none" preserveAspectRatio="none">
            <path d="M0 14C42 2 84 26 126 14C168 2 210 26 252 14C294 2 318 20 340 14" stroke="url(#goldHairMain)" stroke-width="3.4" stroke-linecap="round"/>
            <path d="M0 20C42 8 84 28 126 17C168 6 210 28 252 17C294 6 318 22 340 18" stroke="url(#goldHairGlow)" stroke-width="1.8" stroke-linecap="round"/>
            <defs>
              <linearGradient id="goldHairMain" x1="0" y1="0" x2="340" y2="0" gradientUnits="userSpaceOnUse">
                <stop stop-color="#f59e0b"/>
                <stop offset="0.35" stop-color="#fde047"/>
                <stop offset="0.7" stop-color="#facc15"/>
                <stop offset="1" stop-color="#f59e0b"/>
              </linearGradient>
              <linearGradient id="goldHairGlow" x1="0" y1="0" x2="340" y2="0" gradientUnits="userSpaceOnUse">
                <stop stop-color="#fef08a" stop-opacity="0.4"/>
                <stop offset="0.5" stop-color="#ffffff"/>
                <stop offset="1" stop-color="#fef08a" stop-opacity="0.4"/>
              </linearGradient>
            </defs>
          </svg>
          <div class="tangled-icons">
            <svg class="tangled-icon tangled-icon--pascal" width="26" height="22" viewBox="0 0 28 24" fill="none" title="Pascal">
              <path d="M7 16C4 16 2 14 2 11.5C2 9.5 3.5 8 5.2 8C6.5 8 7.4 9 7.4 10.2C7.4 11.2 6.6 12 5.7 12" stroke="#16a34a" stroke-width="2" stroke-linecap="round"/>
              <path d="M7 15.5C9.5 10.5 14 8.5 19.5 9.5C23 10.2 25.5 12.2 25.5 14.5C25.5 16.5 23 17.5 19 17.5H10.5" fill="#4ade80" stroke="#15803d" stroke-width="1.6" stroke-linejoin="round"/>
              <circle cx="21.5" cy="12.5" r="2.1" fill="#ffffff" stroke="#15803d" stroke-width="1.2"/>
              <circle cx="22" cy="12.5" r="0.9" fill="#1e293b"/>
              <path d="M12 17.5V20M18 17.5V20" stroke="#15803d" stroke-width="1.6" stroke-linecap="round"/>
            </svg>
            <svg class="tangled-icon tangled-icon--lantern" width="22" height="24" viewBox="0 0 22 26" fill="none" title="Linterna">
              <rect x="4" y="3" width="14" height="19" rx="3" fill="url(#lanternFill)" stroke="#b45309" stroke-width="1.5"/>
              <circle cx="11" cy="12.5" r="3" fill="#fef9c3" stroke="#d97706" stroke-width="1.1"/>
              <path d="M6 22H16" stroke="#92400e" stroke-width="1.8" stroke-linecap="round"/>
              <defs><linearGradient id="lanternFill" x1="11" y1="3" x2="11" y2="22" gradientUnits="userSpaceOnUse"><stop stop-color="#fde047"/><stop offset="1" stop-color="#fb923c"/></linearGradient></defs>
            </svg>
            <svg class="tangled-icon tangled-icon--sun" width="24" height="24" viewBox="0 0 24 24" fill="none" title="Sol de Corona">
              <circle cx="12" cy="12" r="4" fill="#fde047" stroke="#a855f7" stroke-width="1.4"/>
              <path d="M12 1.5L13.3 6H10.7L12 1.5ZM12 22.5L13.3 18H10.7L12 22.5ZM1.5 12L6 10.7V13.3L1.5 12ZM22.5 12L18 10.7V13.3L22.5 12Z" fill="#f59e0b"/>
              <path d="M4.6 4.6L8.4 6.9L6.9 8.4L4.6 4.6ZM19.4 19.4L15.6 17.1L17.1 15.6L19.4 19.4ZM19.4 4.6L17.1 8.4L15.6 6.9L19.4 4.6ZM4.6 19.4L6.9 15.6L8.4 17.1L4.6 19.4Z" fill="#ec4899"/>
            </svg>
            <svg class="tangled-icon tangled-icon--pan" width="26" height="22" viewBox="0 0 28 22" fill="none" title="Sartén">
              <circle cx="10" cy="11" r="7" fill="#475569" stroke="#1e293b" stroke-width="1.6"/>
              <circle cx="10" cy="11" r="4.5" fill="#64748b"/>
              <path d="M17 11H26" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
            </svg>
            <svg class="tangled-icon tangled-icon--flower" width="24" height="24" viewBox="0 0 26 26" fill="none" title="Flor dorada">
              <path d="M13 24V14" stroke="#15803d" stroke-width="2" stroke-linecap="round"/>
              <g transform="translate(13,10)">
                <ellipse cx="0" cy="-5" rx="1.9" ry="4" transform="rotate(30)" fill="#f59e0b" stroke="#b45309" stroke-width="0.9"/>
                <ellipse cx="0" cy="-5" rx="1.9" ry="4" transform="rotate(90)" fill="#f59e0b" stroke="#b45309" stroke-width="0.9"/>
                <ellipse cx="0" cy="-5" rx="1.9" ry="4" transform="rotate(150)" fill="#f59e0b" stroke="#b45309" stroke-width="0.9"/>
                <ellipse cx="0" cy="-5" rx="1.9" ry="4" transform="rotate(210)" fill="#f59e0b" stroke="#b45309" stroke-width="0.9"/>
                <ellipse cx="0" cy="-5" rx="1.9" ry="4" transform="rotate(270)" fill="#f59e0b" stroke="#b45309" stroke-width="0.9"/>
                <ellipse cx="0" cy="-5" rx="1.9" ry="4" transform="rotate(330)" fill="#f59e0b" stroke="#b45309" stroke-width="0.9"/>
                <ellipse cx="0" cy="-4.7" rx="2" ry="4" transform="rotate(0)" fill="#fde047" stroke="#b45309" stroke-width="0.9"/>
                <ellipse cx="0" cy="-4.7" rx="2" ry="4" transform="rotate(60)" fill="#fde047" stroke="#b45309" stroke-width="0.9"/>
                <ellipse cx="0" cy="-4.7" rx="2" ry="4" transform="rotate(120)" fill="#fde047" stroke="#b45309" stroke-width="0.9"/>
                <ellipse cx="0" cy="-4.7" rx="2" ry="4" transform="rotate(180)" fill="#fde047" stroke="#b45309" stroke-width="0.9"/>
                <ellipse cx="0" cy="-4.7" rx="2" ry="4" transform="rotate(240)" fill="#fde047" stroke="#b45309" stroke-width="0.9"/>
                <ellipse cx="0" cy="-4.7" rx="2" ry="4" transform="rotate(300)" fill="#fde047" stroke="#b45309" stroke-width="0.9"/>
                <circle cx="0" cy="0" r="2.2" fill="#f59e0b"/>
              </g>
            </svg>
          </div>
          <svg class="golden-hair-wave golden-hair-wave--reverse" viewBox="0 0 340 20" fill="none" preserveAspectRatio="none">
            <path d="M0 10C42 18 84 2 126 10C168 18 210 2 252 10C294 18 318 6 340 10" stroke="url(#goldHairMain)" stroke-width="2.4" stroke-linecap="round"/>
          </svg>
        </div>
      `,
      corners: `
        <span class="corner-mark corner-mark--tl">
          <svg width="28" height="32" viewBox="0 0 24 28" fill="none"><rect x="5" y="4" width="14" height="19" rx="3" fill="#fde047" stroke="#b45309" stroke-width="1.5"/><circle cx="12" cy="13.5" r="2.8" fill="#fffbeb"/></svg>
        </span>
        <span class="corner-mark corner-mark--tr">
          <svg width="28" height="32" viewBox="0 0 24 28" fill="none"><rect x="5" y="4" width="14" height="19" rx="3" fill="#f472b6" stroke="#9d174d" stroke-width="1.5"/><circle cx="12" cy="13.5" r="2.8" fill="#fef08a"/></svg>
        </span>
        <span class="corner-mark corner-mark--bl">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="4" fill="#fde047" stroke="#7e22ce" stroke-width="1.4"/>
            <path d="M12 1.5L13.3 6H10.7L12 1.5ZM12 22.5L13.3 18H10.7L12 22.5ZM1.5 12L6 10.7V13.3L1.5 12ZM22.5 12L18 10.7V13.3L22.5 12Z" fill="#f59e0b"/>
            <path d="M4.6 4.6L8.4 6.9L6.9 8.4L4.6 4.6ZM19.4 19.4L15.6 17.1L17.1 15.6L19.4 19.4ZM19.4 4.6L17.1 8.4L15.6 6.9L19.4 4.6ZM4.6 19.4L6.9 15.6L8.4 17.1L4.6 19.4Z" fill="#ec4899"/>
          </svg>
        </span>
        <span class="corner-mark corner-mark--br">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="4" fill="#f9a8d4" stroke="#7e22ce" stroke-width="1.4"/>
            <path d="M12 1.5L13.3 6H10.7L12 1.5ZM12 22.5L13.3 18H10.7L12 22.5ZM1.5 12L6 10.7V13.3L1.5 12ZM22.5 12L18 10.7V13.3L22.5 12Z" fill="#fde047"/>
            <path d="M4.6 4.6L8.4 6.9L6.9 8.4L4.6 4.6ZM19.4 19.4L15.6 17.1L17.1 15.6L19.4 19.4ZM19.4 4.6L17.1 8.4L15.6 6.9L19.4 4.6ZM4.6 19.4L6.9 15.6L8.4 17.1L4.6 19.4Z" fill="#a855f7"/>
          </svg>
        </span>
      `,
      footerOrnament: `
        <svg width="190" height="30" viewBox="0 0 190 30" fill="none">
          <path d="M6 15C30 7 50 23 74 15" stroke="#f59e0b" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M116 15C140 7 160 23 184 15" stroke="#f59e0b" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="95" cy="15" r="4.5" fill="#fde047" stroke="#7e22ce" stroke-width="1.5"/>
          <path d="M95 2L96.4 7.5H93.6L95 2ZM95 28L96.4 22.5H93.6L95 28ZM82 15L87.5 13.6V16.4L82 15ZM108 15L102.5 13.6V16.4L108 15Z" fill="#ec4899"/>
          <path d="M85.8 5.8L90.2 8.6L88.6 10.2L85.8 5.8ZM104.2 24.2L99.8 21.4L101.4 19.8L104.2 24.2ZM104.2 5.8L101.4 10.2L99.8 8.6L104.2 5.8ZM85.8 24.2L88.6 19.8L90.2 21.4L85.8 24.2Z" fill="#f59e0b"/>
        </svg>
      `
    }
  };

  function normalizeText(value) {
    return value
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function setupRiddle(riddle) {
    activeRiddle = riddle || null;
    riddleInput.value = "";
    riddleFeedback.textContent = "";
    riddleOverlay.classList.remove("is-error");

    if (!activeRiddle) {
      letterInner.classList.remove("letter-inner--locked");
      riddleOverlay.hidden = true;
      return;
    }

    riddlePrompt.textContent = activeRiddle.prompt || "";
    letterInner.classList.add("letter-inner--locked");
    riddleOverlay.hidden = false;
  }

  function unlockRiddle() {
    activeRiddle = null;
    letterInner.classList.remove("letter-inner--locked");
    riddleOverlay.hidden = true;
    requestAnimationFrame(() => fitLetterTypography(false));
  }

  function normalizeCode(rawValue) {
    return rawValue.trim().toLowerCase();
  }

  function showError(message) {
    codeFeedback.textContent = message;
    inputWrapper.classList.remove("is-error");
    void inputWrapper.offsetWidth;
    inputWrapper.classList.add("is-error");
    codeInput.focus();
  }

  function clearError() {
    codeFeedback.textContent = "";
    inputWrapper.classList.remove("is-error");
  }

  function cancelAudioFade() {
    if (audioFadeRafId !== null) {
      cancelAnimationFrame(audioFadeRafId);
      audioFadeRafId = null;
    }
  }

  function animateAudioVolume(audio, fromVolume, toVolume, durationMs, onComplete) {
    cancelAudioFade();
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min(1, (now - startTime) / durationMs);
      // Curva suave (easeInOutSine) para transición natural
      const eased = 0.5 - 0.5 * Math.cos(Math.PI * progress);
      audio.volume = Math.max(0, Math.min(1, fromVolume + (toVolume - fromVolume) * eased));

      if (progress < 1) {
        audioFadeRafId = requestAnimationFrame(step);
      } else {
        audioFadeRafId = null;
        if (onComplete) onComplete();
      }
    }

    audioFadeRafId = requestAnimationFrame(step);
  }

  function stopAudioImmediate() {
    cancelAudioFade();
    if (activeAudio) {
      activeAudio.pause();
      activeAudio.currentTime = 0;
      activeAudio = null;
    }
  }

  function startLetterAudio(audioConfig) {
    stopAudioImmediate();
    if (!audioConfig || !audioConfig.src) return;

    const targetVolume = typeof audioConfig.volume === "number" ? audioConfig.volume : 0.7;
    const audio = new Audio(audioConfig.src);
    audio.loop = true;
    audio.volume = 0;
    activeAudio = audio;

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          if (activeAudio === audio) {
            animateAudioVolume(audio, 0, targetVolume, FADE_DURATION_MS);
          }
        })
        .catch(() => {
          // Si el navegador bloqueó el autoplay (ej. desbloqueo automático sin clic),
          // reintenta en la primera interacción del usuario dentro de la carta.
          const resumeOnInteract = () => {
            if (activeAudio !== audio) return;
            audio.play().then(() => {
              animateAudioVolume(audio, 0, targetVolume, FADE_DURATION_MS);
            }).catch(() => {});
          };
          document.addEventListener("pointerdown", resumeOnInteract, { once: true });
        });
    } else {
      animateAudioVolume(audio, 0, targetVolume, FADE_DURATION_MS);
    }
  }

  function fadeOutLetterAudio() {
    if (!activeAudio) return;
    const audioToStop = activeAudio;
    const startVol = audioToStop.volume;

    animateAudioVolume(audioToStop, startVol, 0, FADE_DURATION_MS, () => {
      audioToStop.pause();
      audioToStop.currentTime = 0;
      if (activeAudio === audioToStop) {
        activeAudio = null;
      }
    });
  }

  function isDesktopLetterMode() {
    return window.matchMedia("(min-width: 601px)").matches;
  }

  function fitLetterTypography(isPrintMode = false) {
    if (!letterCard || letterView.hidden) return;

    // En móvil (pantalla) la carta crece libremente hacia abajo;
    // en PC o al exportar a PDF se ajusta para llenar el alto fijo de la tarjeta.
    if (!isPrintMode && !isDesktopLetterMode()) {
      letterBody.style.fontSize = "";
      return;
    }

    const maxRem = isPrintMode ? 1.85 : 1.55;
    const minRem = 0.62;
    let size = maxRem;

    letterBody.style.fontSize = `${size}rem`;
    while (letterBody.scrollHeight > letterBody.clientHeight + 1 && size > minRem) {
      size = Math.round((size - 0.025) * 1000) / 1000;
      letterBody.style.fontSize = `${size}rem`;
    }
  }

  function renderLetter(letter) {
    const theme = letter.theme || "";
    const assets = THEME_ASSETS[theme] || {};
    document.body.dataset.theme = theme;

    themeBackdrop.innerHTML = assets.backdrop || "";
    letterCorners.innerHTML = assets.corners || "";
    letterDecor.innerHTML = assets.decor || "";
    letterEmblem.innerHTML = assets.emblem || "";
    letterFooterOrnament.innerHTML = assets.footerOrnament || "";

    letterRecipient.textContent = letter.recipient || "";
    letterTitle.textContent = letter.title || "";
    letterSubtitle.textContent = letter.subtitle || "";
    letterSubtitle.hidden = !letter.subtitle;

    letterBody.innerHTML = "";
    (letter.paragraphs || []).forEach((text, index) => {
      const p = document.createElement("p");
      p.textContent = text;
      p.style.setProperty("--stagger", String(index));
      letterBody.appendChild(p);
    });

    letterSignature.textContent = letter.signature || "";
    letterDate.textContent = letter.date || "";
    letterCard.dataset.recipientName = letter.recipient || "Carta";

    setupRiddle(letter.riddle);
    requestAnimationFrame(() => fitLetterTypography(false));
  }

  function padTwo(value) {
    return String(Math.max(0, value)).padStart(2, "0");
  }

  function stopCountdown() {
    if (countdownTimerId !== null) {
      clearInterval(countdownTimerId);
      countdownTimerId = null;
    }
    pendingLockedCode = null;
    lockNotice.hidden = true;
  }

  function updateCountdownDisplay() {
    const remainingMs = UNLOCK_TIMESTAMP - Date.now();

    if (remainingMs <= 0) {
      const codeToOpen = pendingLockedCode;
      stopCountdown();
      if (codeToOpen) {
        openLetter(codeToOpen);
      }
      return;
    }

    const totalSeconds = Math.floor(remainingMs / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    cdDays.textContent = padTwo(days);
    cdHours.textContent = padTwo(hours);
    cdMinutes.textContent = padTwo(minutes);
    cdSeconds.textContent = padTwo(seconds);
  }

  function showLockCountdown(code) {
    pendingLockedCode = code;
    lockNotice.hidden = false;
    updateCountdownDisplay();

    if (countdownTimerId !== null) {
      clearInterval(countdownTimerId);
    }
    countdownTimerId = setInterval(updateCountdownDisplay, 1000);
  }

  function openLetter(code) {
    const letters = window.LETTERS || {};
    const letter = letters[code];

    if (!letter) {
      stopCountdown();
      showError("Ese código no coincide con ninguna carta.");
      return;
    }

    clearError();

    if (ENABLE_UNLOCK_LOCK && Date.now() < UNLOCK_TIMESTAMP) {
      showLockCountdown(code);
      return;
    }

    stopCountdown();
    renderLetter(letter);
    startLetterAudio(letter.audio);

    gateView.classList.remove("view--active");
    gateView.hidden = true;

    letterView.hidden = false;
    letterView.classList.add("view--active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function returnToGate() {
    fadeOutLetterAudio();
    delete document.body.dataset.theme;
    themeBackdrop.innerHTML = "";

    letterView.classList.remove("view--active");
    letterView.hidden = true;

    gateView.hidden = false;
    gateView.classList.add("view--active");

    codeInput.value = "";
    clearError();
    stopCountdown();
    codeInput.focus();
  }

  codeForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const code = normalizeCode(codeInput.value);

    if (!code) {
      showError("Escribe un código para continuar.");
      return;
    }

    openLetter(code);
  });

  codeInput.addEventListener("input", () => {
    if (codeFeedback.textContent) {
      clearError();
    }
  });

  backBtn.addEventListener("click", returnToGate);

  riddleForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!activeRiddle) return;

    const answer = normalizeText(riddleInput.value);
    if (!answer) {
      riddleFeedback.textContent = "Escribe una respuesta para desbloquear.";
      riddleOverlay.classList.remove("is-error");
      void riddleOverlay.offsetWidth;
      riddleOverlay.classList.add("is-error");
      riddleInput.focus();
      return;
    }

    const keywords = (activeRiddle.keywords || []).map(normalizeText);
    const isMatch = keywords.some((kw) => kw && answer.includes(kw));

    if (!isMatch) {
      riddleFeedback.textContent = "Esa no es la respuesta, inténtalo de nuevo.";
      riddleOverlay.classList.remove("is-error");
      void riddleOverlay.offsetWidth;
      riddleOverlay.classList.add("is-error");
      riddleInput.focus();
      return;
    }

    riddleFeedback.textContent = "";
    unlockRiddle();
  });

  riddleInput.addEventListener("input", () => {
    if (riddleFeedback.textContent) {
      riddleFeedback.textContent = "";
      riddleOverlay.classList.remove("is-error");
    }
  });

  function cleanupPrintState(prevTitle) {
    document.body.classList.remove("is-printing-fit");
    document.title = prevTitle;
    fitLetterTypography(false);
  }

  downloadPdfBtn.addEventListener("click", () => {
    const prevTitle = document.title;
    const recipientName = letterCard.dataset.recipientName || "Carta";
    document.title = `Carta - ${recipientName}`;
    document.body.classList.add("is-printing-fit");
    fitLetterTypography(true);

    const onAfterPrint = () => {
      window.removeEventListener("afterprint", onAfterPrint);
      cleanupPrintState(prevTitle);
    };
    window.addEventListener("afterprint", onAfterPrint);

    window.print();
    setTimeout(() => {
      if (document.body.classList.contains("is-printing-fit")) {
        cleanupPrintState(prevTitle);
      }
    }, 1000);
  });

  window.addEventListener("resize", () => {
    if (!letterView.hidden) {
      fitLetterTypography();
    }
  });
})();
