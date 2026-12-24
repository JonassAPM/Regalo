/**
 * REGISTRO DE CARTAS
 * ---------------------------------------------------------------------------
 * Para agregar una nueva carta en el futuro:
 * 1. Copia uno de los objetos dentro de `window.LETTERS`.
 * 2. Usa el código de acceso como clave (ej. "1234").
 * 3. Define su `theme` ("gordita", "myriam", "lumi" o uno nuevo en styles.css).
 * 4. Edita `recipient`, `badge`, `title`, `subtitle`, `paragraphs`, `signature` y `date`.
 * 5. Haz `git push` a GitHub y quedará publicada automáticamente.
 */
window.LETTERS = {
  "0224": {
    theme: "gordita",
    badge: "Edición Tulipán · 0224",
    recipient: "Gordita",
    title: "La guapota",
    subtitle: "",
    audio: {
      src: "Canciones/Gordita%20.mp3",
      volume: 0.65
    },
    paragraphs: [
      "Gordita, quería decirte lo mucho que te aprecio y lo importante que eres para mí. Ya te he dicho que para mí eres prácticamente una hermana y mi familia, por eso eres, de verdad, una de las mejores personas que conozco.",
      "Sé que a veces cargas con tus problemas y que te pesan, pero quiero recordarte que tienes un corazón enorme e inquebrantable y una bondad que no se encuentra fácil. Gracias por estar siempre ahí cuando más lo he necesitado, y sobre todo gracias por haberme aguantado todo este año, incluso con mis arranques de idiotez. Te quiero con todo mi corazón. Eres una excelente amiga y sé que siempre vas a contar conmigo, así como yo siempre voy a contar contigo."
    ],
    signature: "- Gordito",
    date: "",
    riddle: {
      prompt: "Puede que no sea de sangre, pero igualmente soy tu...",
      keywords: [
        "hermano", "hermanito", "hermanote", "hermanazo", "hermanillo",
        "bro", "hermanastro"
      ]
    }
  },

  "2402": {
    theme: "myriam",
    badge: "Edición Real · 2402",
    recipient: "Hermana Myriam",
    title: "Gracias por hacerme sentir un hogar",
    subtitle: "",
    audio: {
      src: "Canciones/Myriam.mp3",
      volume: 0.53
    },
    paragraphs: [
      "Hermana Myriam, quería tomarme un momento para decirle lo agradecido que estoy con usted por todo este año. Gracias de verdad por su amabilidad, por la forma de tratarme y por hacerme sentir siempre como si estuviera en mi propia casa.",
      "Usted se ha vuelto una persona demasiado importante para mí. Me hace reír un montón con su forma de ser y tiene un corazón enorme, y por eso mismo le he agarrado un cariño muy grande. Hoy la siento como parte de mi familia, la madre de dos de las mejores mujeres que conozco. Simplemente quería que lo supiera y darle las gracias por estar en mi vida."
    ],
    signature: "- El mejor hijo adoptivo",
    date: "",
    riddle: {
      prompt: "Antes tenías tres, pero ahora somos cuatro porque tienes un nuevo...",
      keywords: ["hijo", "hijito", "hijote", "hijazo", "hijillo"]
    }
  },

  "2423": {
    theme: "lumi",
    badge: "Reino de Corona · 2423",
    recipient: "Lumi",
    title: "Mi bobita",
    subtitle: "",
    audio: {
      src: "Canciones/Lumi%20.mp3",
      volume: 0.85
    },
    paragraphs: [
      "Lumi, quería ser totalmente honesto contigo y decirte todo esto de tú a tú. Sé que muchas veces te he faltado, que te he incumplido y que no siempre hice las cosas como debía, pero quiero que sepas que de verdad te quiero con todo mi corazón. Eres una mujer increíble y una persona demasiado especial; aunque a veces no lo creas, solo Dios sabe lo mucho que significas para mí y todo el amor que te tengo.",
      "No te voy a mentir, tu indiferencia me duele muchísimo y a veces siento que me va a volver loco no poder arreglarlo o estar cerca como antes. Pero, por encima de todo, lo único que quiero es que tú estés bien y te sientas en paz. Si lo que tú necesitas ahora mismo es distancia y que yo me mantenga lejos, lo entiendo y lo voy a aceptar.",
      "De todos modos, quería que supieras que siempre vas a ser mi Lumi y que siempre te voy a querer con todo mi corazón. Porque eres mi bobita y siempre lo serás, aunque yo ya no sea el bobito tuyo."
    ],
    signature: "- Bobito",
    date: "",
    riddle: {
      prompt: "A veces bastante tonto y a veces bastante molesto, pero espero siempre ser tu...",
      keywords: [
        "bobito", "bobo", "bobote", "bobazo", "bobi",
        "tontito", "tonto", "tontote", "tontazo", "tontuelo",
        "cerebrito", "cerebro", "cerebrote",
        "idiota", "idiotita"
      ]
    }
  }
};
