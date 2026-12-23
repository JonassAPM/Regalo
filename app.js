(() => {
  const gateView = document.getElementById("gate-view");
  const letterView = document.getElementById("letter-view");
  const codeForm = document.getElementById("code-form");
  const codeInput = document.getElementById("code-input");
  const inputWrapper = document.getElementById("input-wrapper");
  const codeFeedback = document.getElementById("code-feedback");
  const backBtn = document.getElementById("back-btn");

  const letterBadge = document.getElementById("letter-badge");
  const letterDecor = document.getElementById("letter-decor");
  const letterEmblem = document.getElementById("letter-emblem");
  const letterRecipient = document.getElementById("letter-recipient");
  const letterTitle = document.getElementById("letter-title");
  const letterSubtitle = document.getElementById("letter-subtitle");
  const letterBody = document.getElementById("letter-body");
  const letterSignature = document.getElementById("letter-signature");
  const letterDate = document.getElementById("letter-date");

  const THEME_DECORS = {
    gordita: `
      <div class="decor-strip decor-strip--gordita">
        <span class="decor-tag">🌷</span>
        <span class="decor-line"></span>
        <span class="decor-tag">✦</span>
        <span class="decor-line"></span>
        <span class="decor-tag">🌷</span>
      </div>
    `,
    myriam: `
      <div class="decor-strip decor-strip--myriam">
        <span class="decor-line"></span>
        <span class="decor-crown" title="Corona">
          <svg width="24" height="18" viewBox="0 0 24 18" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M2 15L4 5L9 10L12 3L15 10L20 5L22 15H2Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" fill="currentColor" fill-opacity="0.16"/>
            <path d="M3 17H21" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
          </svg>
        </span>
        <span class="decor-line"></span>
      </div>
    `,
    lumi: `
      <div class="decor-strip decor-strip--lumi">
        <svg class="golden-hair-wave" viewBox="0 0 320 26" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0 13C40 2 80 24 120 13C160 2 200 24 240 13C280 2 300 18 320 13" stroke="url(#goldHair)" stroke-width="3" stroke-linecap="round"/>
          <path d="M0 19C45 9 85 26 125 16C165 6 205 26 245 16C285 6 305 21 320 17" stroke="url(#goldHairSoft)" stroke-width="1.5" stroke-linecap="round"/>
          <defs>
            <linearGradient id="goldHair" x1="0" y1="0" x2="320" y2="0" gradientUnits="userSpaceOnUse">
              <stop stop-color="#f59e0b"/>
              <stop offset="0.5" stop-color="#fde047"/>
              <stop offset="1" stop-color="#f59e0b"/>
            </linearGradient>
            <linearGradient id="goldHairSoft" x1="0" y1="0" x2="320" y2="0" gradientUnits="userSpaceOnUse">
              <stop stop-color="#fbbf24" stop-opacity="0.4"/>
              <stop offset="0.5" stop-color="#fef08a"/>
              <stop offset="1" stop-color="#fbbf24" stop-opacity="0.4"/>
            </linearGradient>
          </defs>
        </svg>
        <div class="tangled-icons">
          <span title="Pascal">🦎</span>
          <span title="Linterna">🏮</span>
          <span title="Sol de Corona">☀️</span>
          <span title="Sartén">🍳</span>
          <span title="Cabello dorado">✨</span>
        </div>
      </div>
    `
  };

  function normalizeCode(rawValue) {
    return rawValue.trim().toLowerCase();
  }

  function showError(message) {
    codeFeedback.textContent = message;
    inputWrapper.classList.remove("is-error");
    // Reinicia la animación de error si se envía varias veces seguidas
    void inputWrapper.offsetWidth;
    inputWrapper.classList.add("is-error");
    codeInput.focus();
  }

  function clearError() {
    codeFeedback.textContent = "";
    inputWrapper.classList.remove("is-error");
  }

  function renderLetter(letter) {
    document.body.dataset.theme = letter.theme || "";

    letterDecor.innerHTML = THEME_DECORS[letter.theme] || "";
    letterBadge.textContent = letter.badge || "";
    letterEmblem.textContent = letter.emblem || "✉";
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
