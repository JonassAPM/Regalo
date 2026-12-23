/**
 * REGISTRO DE CARTAS
 * ---------------------------------------------------------------------------
 * Para agregar una nueva carta en el futuro:
 * 1. Copia uno de los objetos dentro de `window.LETTERS`.
 * 2. Usa el código de acceso como clave (ej. "1234").
 * 3. Define su `theme` (puedes usar uno existente o crear uno nuevo en styles.css).
 * 4. Edita `recipient`, `badge`, `emblem`, `title`, `subtitle`, `paragraphs`, `signature` y `date`.
 * 5. Haz `git push` a GitHub y quedará publicada automáticamente.
 */
window.LETTERS = {
  "0224": {
    theme: "gordita",
    badge: "Edición Tulipán · 0224",
    emblem: "🌷",
    recipient: "Gordita",
    title: "Un pedacito de cariño guardado aquí",
    subtitle: "Boceto inicial — listo para personalizar cuando quieras.",
    paragraphs: [
      "Hola, Gordita.",
      "Este espacio fue creado especialmente para ti. Aquí irá la carta completa con todo lo que quiero decirte, recordar juntos y celebrar.",
      "Por ahora es un boceto funcional para comprobar que tu código abre exactamente tu rincón y con tu propio estilo."
    ],
    signature: "Con todo mi cariño,",
    date: "Carta #01"
  },

  "2402": {
    theme: "myriam",
    badge: "Edición Real · 2402",
    emblem: "👑",
    recipient: "Mamá Myriam",
    title: "Gracias por estar siempre",
    subtitle: "Boceto inicial — listo para llenar con tus palabras.",
    paragraphs: [
      "Querida mamá Myriam,",
      "Esta carta guarda un espacio pensado solo para ti, con una estética tranquila, sobria y cálida.",
      "Más adelante editaremos este texto con el mensaje definitivo para que puedas leerlo siempre que quieras."
    ],
    signature: "Con mucho amor,",
    date: "Carta #02"
  },

  "2423": {
    theme: "lumi",
    badge: "Reino de Corona · 2423",
    emblem: "☀️",
    recipient: "Lumi",
    title: "Una nota bajo tu propio cielo",
    subtitle: "Boceto inicial — diseño propio para Lumi.",
    paragraphs: [
      "Hola, Lumi.",
      "Tu código desbloquea esta carta con su propia paleta y detalles pensados exclusivamente para ti.",
      "Cuando estemos listos, reemplazaremos este borrador por la carta final."
    ],
    signature: "Con afecto,",
    date: "Carta #03"
  }
};
