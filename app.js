(() => {
  const gateView = document.getElementById("gate-view");
  const letterView = document.getElementById("letter-view");
  const codeForm = document.getElementById("code-form");
  const codeInput = document.getElementById("code-input");
  const inputWrapper = document.getElementById("input-wrapper");
  const codeFeedback = document.getElementById("code-feedback");
  const backBtn = document.getElementById("back-btn");

  const letterBadge = document.getElementById("letter-badge");
  const letterCorners = document.getElementById("letter-corners");
  const letterDecor = document.getElementById("letter-decor");
  const letterEmblem = document.getElementById("letter-emblem");
  const letterRecipient = document.getElementById("letter-recipient");
  const letterTitle = document.getElementById("letter-title");
  const letterSubtitle = document.getElementById("letter-subtitle");
  const letterBody = document.getElementById("letter-body");
  const letterSignature = document.getElementById("letter-signature");
  const letterDate = document.getElementById("letter-date");

  const THEME_ASSETS = {
    gordita: {
      emblem: `
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M16 29V15" stroke="#15803d" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M16 24C12 24 9.5 21.5 9.5 18.5C12.5 18.5 15 20.5 16 24Z" fill="#22c55e" stroke="#1f1703" stroke-width="1.3"/>
          <path d="M16 22C20 22 22.5 19.5 22.5 16.5C19.5 16.5 17 18.5 16 22Z" fill="#4ade80" stroke="#1f1703" stroke-width="1.3"/>
          <path d="M10 11C10 7.5 12.5 5 16 4C19.5 5 22 7.5 22 11C22 14.8 19.3 17 16 17C12.7 17 10 14.8 10 11Z" fill="#fb7185" stroke="#1f1703" stroke-width="1.6"/>
          <path d="M13 5.5L16 9.5L19 5.5" stroke="#1f1703" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      `,
      decor: `
        <div class="decor-strip decor-strip--gordita">
          <svg class="tulip-garland" viewBox="0 0 320 44" fill="none" xmlns="http://www.w3.org/2000/svg">
            <!-- Tulipán coral -->
            <g transform="translate(26,4)">
              <path d="M14 36V18" stroke="#15803d" stroke-width="2.2" stroke-linecap="round"/>
              <path d="M7 13C7 8 10 5 14 4C18 5 21 8 21 13C21 17 18 20 14 20C10 20 7 17 7 13Z" fill="#fb7185" stroke="#1f1703" stroke-width="1.6"/>
              <path d="M11 6L14 11L17 6" stroke="#1f1703" stroke-width="1.4" stroke-linecap="round"/>
            </g>
            <!-- Destello editorial -->
            <path d="M88 22L91 14L94 22L102 25L94 28L91 36L88 28L80 25L88 22Z" fill="#f59e0b" stroke="#1f1703" stroke-width="1.2"/>
            <!-- Tulipán durazno/naranja -->
            <g transform="translate(118,2)">
              <path d="M14 38V18" stroke="#15803d" stroke-width="2.2" stroke-linecap="round"/>
              <path d="M6 13C6 8 9.5 4.5 14 3.5C18.5 4.5 22 8 22 13C22 17.5 18.5 20.5 14 20.5C9.5 20.5 6 17.5 6 13Z" fill="#fb923c" stroke="#1f1703" stroke-width="1.6"/>
              <path d="M10.5 6L14 11L17.5 6" stroke="#1f1703" stroke-width="1.4" stroke-linecap="round"/>
            </g>
            <!-- Tulipán amarillo crema -->
            <g transform="translate(174,2)">
              <path d="M14 38V18" stroke="#15803d" stroke-width="2.2" stroke-linecap="round"/>
              <path d="M6 13C6 8 9.5 4.5 14 3.5C18.5 4.5 22 8 22 13C22 17.5 18.5 20.5 14 20.5C9.5 20.5 6 17.5 6 13Z" fill="#fde047" stroke="#1f1703" stroke-width="1.6"/>
              <path d="M10.5 6L14 11L17.5 6" stroke="#1f1703" stroke-width="1.4" stroke-linecap="round"/>
            </g>
            <!-- Destello editorial -->
            <path d="M229 22L232 14L235 22L243 25L235 28L232 36L229 28L221 25L229 22Z" fill="#f59e0b" stroke="#1f1703" stroke-width="1.2"/>
            <!-- Tulipán rojo frambuesa -->
            <g transform="translate(264,4)">
              <path d="M14 36V18" stroke="#15803d" stroke-width="2.2" stroke-linecap="round"/>
              <path d="M7 13C7 8 10 5 14 4C18 5 21 8 21 13C21 17 18 20 14 20C10 20 7 17 7 13Z" fill="#f43f5e" stroke="#1f1703" stroke-width="1.6"/>
              <path d="M11 6L14 11L17 6" stroke="#1f1703" stroke-width="1.4" stroke-linecap="round"/>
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
      `
    },

    myriam: {
      emblem: `
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M5 23L7.5 10L12.5 15.5L16 7L19.5 15.5L24.5 10L27 23H5Z" fill="#e5c158" fill-opacity="0.28" stroke="#e5c158" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="M6.5 26H25.5" stroke="#e5c158" stroke-width="2" stroke-linecap="round"/>
          <circle cx="16" cy="5" r="1.4" fill="#f3d97d"/>
          <circle cx="7" cy="8.5" r="1.2" fill="#f3d97d"/>
          <circle cx="25" cy="8.5" r="1.2" fill="#f3d97d"/>
        </svg>
      `,
      decor: `
        <div class="decor-strip decor-strip--myriam">
          <span class="gold-rule"></span>
          <svg width="88" height="24" viewBox="0 0 88 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M2 12H26" stroke="#d4af37" stroke-width="1.4" stroke-linecap="round"/>
            <path d="M62 12H86" stroke="#d4af37" stroke-width="1.4" stroke-linecap="round"/>
            <path d="M33 18L35.5 8L40 12.5L44 5L48 12.5L52.5 8L55 18H33Z" fill="#d4af37" fill-opacity="0.22" stroke="#f3d97d" stroke-width="1.5" stroke-linejoin="round"/>
            <path d="M34 20.5H54" stroke="#f3d97d" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
          <span class="gold-rule"></span>
        </div>
      `,
      corners: `
        <span class="corner-mark corner-mark--tl">
          <svg width="34" height="34" viewBox="0 0 34 34" fill="none"><path d="M3 22V3H22" stroke="#d4af37" stroke-width="2"/><path d="M8 16V8H16" stroke="#f3d97d" stroke-width="1.2"/></svg>
        </span>
        <span class="corner-mark corner-mark--tr">
          <svg width="34" height="34" viewBox="0 0 34 34" fill="none"><path d="M31 22V3H12" stroke="#d4af37" stroke-width="2"/><path d="M26 16V8H18" stroke="#f3d97d" stroke-width="1.2"/></svg>
        </span>
        <span class="corner-mark corner-mark--bl">
          <svg width="34" height="34" viewBox="0 0 34 34" fill="none"><path d="M3 12V31H22" stroke="#d4af37" stroke-width="2"/><path d="M8 18V26H16" stroke="#f3d97d" stroke-width="1.2"/></svg>
        </span>
        <span class="corner-mark corner-mark--br">
          <svg width="34" height="34" viewBox="0 0 34 34" fill="none"><path d="M31 12V31H12" stroke="#d4af37" stroke-width="2"/><path d="M26 18V26H18" stroke="#f3d97d" stroke-width="1.2"/></svg>
        </span>
      `
    },

    lumi: {
      emblem: `
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="16" cy="16" r="6" fill="#fde047" stroke="#9333ea" stroke-width="1.5"/>
          <path d="M16 3L17.6 8.5H14.4L16 3Z" fill="#f59e0b"/>
          <path d="M16 29L17.6 23.5H14.4L16 29Z" fill="#f59e0b"/>
          <path d="M3 16L8.5 14.4V17.6L3 16Z" fill="#f59e0b"/>
          <path d="M29 16L23.5 14.4V17.6L29 16Z" fill="#f59e0b"/>
          <path d="M6.8 6.8L11.5 9.8L9.8 11.5L6.8 6.8Z" fill="#ec4899"/>
          <path d="M25.2 25.2L20.5 22.2L22.2 20.5L25.2 25.2Z" fill="#ec4899"/>
          <path d="M25.2 6.8L22.2 11.5L20.5 9.8L25.2 6.8Z" fill="#ec4899"/>
          <path d="M6.8 25.2L9.8 20.5L11.5 22.2L6.8 25.2Z" fill="#ec4899"/>
        </svg>
      `,
      decor: `
        <div class="decor-strip decor-strip--lumi">
          <svg class="golden-hair-wave" viewBox="0 0 340 28" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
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
            <!-- Pascal (Camaleón) -->
            <svg width="26" height="22" viewBox="0 0 28 24" fill="none" title="Pascal">
              <path d="M7 16C4 16 2 14 2 11.5C2 9.5 3.5 8 5.2 8C6.5 8 7.4 9 7.4 10.2C7.4 11.2 6.6 12 5.7 12" stroke="#16a34a" stroke-width="2" stroke-linecap="round"/>
              <path d="M7 15.5C9.5 10.5 14 8.5 19.5 9.5C23 10.2 25.5 12.2 25.5 14.5C25.5 16.5 23 17.5 19 17.5H10.5" fill="#4ade80" stroke="#15803d" stroke-width="1.6" stroke-linejoin="round"/>
              <circle cx="21.5" cy="12.5" r="2.1" fill="#ffffff" stroke="#15803d" stroke-width="1.2"/>
              <circle cx="22" cy="12.5" r="0.9" fill="#1e293b"/>
              <path d="M12 17.5V20M18 17.5V20" stroke="#15803d" stroke-width="1.6" stroke-linecap="round"/>
            </svg>
            <!-- Linterna flotante -->
            <svg width="22" height="24" viewBox="0 0 22 26" fill="none" title="Linterna">
              <rect x="4" y="3" width="14" height="19" rx="3" fill="url(#lanternFill)" stroke="#b45309" stroke-width="1.5"/>
              <circle cx="11" cy="12.5" r="3" fill="#fef9c3" stroke="#d97706" stroke-width="1.1"/>
              <path d="M6 22H16" stroke="#92400e" stroke-width="1.8" stroke-linecap="round"/>
              <defs>
                <linearGradient id="lanternFill" x1="11" y1="3" x2="11" y2="22" gradientUnits="userSpaceOnUse">
                  <stop stop-color="#fde047"/>
                  <stop offset="1" stop-color="#fb923c"/>
                </linearGradient>
              </defs>
            </svg>
            <!-- Sol de Corona -->
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" title="Sol de Corona">
              <circle cx="12" cy="12" r="4.5" fill="#fde047" stroke="#a855f7" stroke-width="1.4"/>
              <path d="M12 2L13.3 6.5H10.7L12 2ZM12 22L13.3 17.5H10.7L12 22ZM2 12L6.5 10.7V13.3L2 12ZM22 12L17.5 10.7V13.3L22 12Z" fill="#f59e0b"/>
            </svg>
            <!-- Sartén -->
            <svg width="26" height="22" viewBox="0 0 28 22" fill="none" title="Sartén">
              <circle cx="10" cy="11" r="7" fill="#475569" stroke="#1e293b" stroke-width="1.6"/>
              <circle cx="10" cy="11" r="4.5" fill="#64748b"/>
              <path d="M17 11H26" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
            </svg>
            <!-- Flor dorada mágica -->
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" title="Flor dorada">
              <path d="M12 21V13" stroke="#15803d" stroke-width="2" stroke-linecap="round"/>
              <path d="M12 3C14 5.5 14 8.5 12 10.5C10 8.5 10 5.5 12 3Z" fill="#fde047" stroke="#b45309" stroke-width="1.2"/>
              <path d="M6.5 6.5C9.5 7 11.5 9 11.5 11.5C9 11.5 7 9.5 6.5 6.5Z" fill="#facc15" stroke="#b45309" stroke-width="1.2"/>
              <path d="M17.5 6.5C14.5 7 12.5 9 12.5 11.5C15 11.5 17 9.5 17.5 6.5Z" fill="#facc15" stroke="#b45309" stroke-width="1.2"/>
              <circle cx="12" cy="10.5" r="2" fill="#f59e0b"/>
            </svg>
          </div>
          <svg class="golden-hair-wave" viewBox="0 0 340 20" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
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
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="4.5" fill="#fde047" stroke="#7e22ce" stroke-width="1.4"/><path d="M12 2L13.3 6.5H10.7L12 2ZM12 22L13.3 17.5H10.7L12 22ZM2 12L6.5 10.7V13.3L2 12ZM22 12L17.5 10.7V13.3L22 12Z" fill="#f59e0b"/></svg>
        </span>
        <span class="corner-mark corner-mark--br">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="4.5" fill="#f9a8d4" stroke="#7e22ce" stroke-width="1.4"/><path d="M12 2L13.3 6.5H10.7L12 2ZM12 22L13.3 17.5H10.7L12 22ZM2 12L6.5 10.7V13.3L2 12ZM22 12L17.5 10.7V13.3L22 12Z" fill="#fde047"/></svg>
        </span>
      `
    }
  };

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

  function renderLetter(letter) {
    const theme = letter.theme || "";
    const assets = THEME_ASSETS[theme] || {};
    document.body.dataset.theme = theme;

    letterCorners.innerHTML = assets.corners || "";
    letterDecor.innerHTML = assets.decor || "";
    letterEmblem.innerHTML = assets.emblem || "";
    letterBadge.textContent = letter.badge || "";
    letterRecipient.textContent = letter.recipient || "";
    letterTitle.textContent = letter.title || "";
    letterSubtitle.textContent = letter.subtitle || "";
    letterSubtitle.hidden = !letter.subtitle;

    letterBody.innerHTML = "";
    (letter.paragraphs || []).forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      letterBody.appendChild(p);
    });

    letterSignature.textContent = letter.signature || "";
    letterDate.textContent = letter.date || "";
  }

  function openLetter(code) {
    const letters = window.LETTERS || {};
    const letter = letters[code];

    if (!letter) {
      showError("Ese código no coincide con ninguna carta.");
      return;
    }

    clearError();
    renderLetter(letter);

    gateView.classList.remove("view--active");
    gateView.hidden = true;

    letterView.hidden = false;
    letterView.classList.add("view--active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function returnToGate() {
    delete document.body.dataset.theme;

    letterView.classList.remove("view--active");
    letterView.hidden = true;

    gateView.hidden = false;
    gateView.classList.add("view--active");

    codeInput.value = "";
    clearError();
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
})();
