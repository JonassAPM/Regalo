(() => {
  const gateView = document.getElementById("gate-view");
  const letterView = document.getElementById("letter-view");
  const codeForm = document.getElementById("code-form");
  const codeInput = document.getElementById("code-input");
  const inputWrapper = document.getElementById("input-wrapper");
  const codeFeedback = document.getElementById("code-feedback");
  const backBtn = document.getElementById("back-btn");

  const letterBadge = document.getElementById("letter-badge");
  const letterEmblem = document.getElementById("letter-emblem");
  const letterRecipient = document.getElementById("letter-recipient");
  const letterTitle = document.getElementById("letter-title");
  const letterSubtitle = document.getElementById("letter-subtitle");
  const letterBody = document.getElementById("letter-body");
  const letterSignature = document.getElementById("letter-signature");
  const letterDate = document.getElementById("letter-date");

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
