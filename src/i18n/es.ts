// DRAFT: Spanish copy drafted from the English for Christian's review. Not reviewed by a fluent speaker. Do not publish as final.
import { leaguesEs } from "./leagues/es.ts";
import { teamsEs } from "./teams/es.ts";
import type { Dictionary } from "./types.ts";

export const es: Dictionary = {
  languageName: "Español",
  meta: {
    // DRAFT
    title: "Maneja tu equipo o tu liga en línea | Onzio",
    description:
      "Onzio maneja la presencia en línea de tu equipo o tu liga: la página web, los marcadores, los calendarios y tablas, y las inscripciones, todo desde un solo portal.",
  },
  header: {
    primaryNavLabel: "Navegación principal",
    mobileNavLabel: "Navegación móvil",
    homeLabel: "Inicio de Onzio",
    openNavLabel: "Abrir navegación",
    closeNavLabel: "Cerrar navegación",
    // DRAFT
    bookCall: "Agenda una llamada",
    // DRAFT: "Preguntas" stays short so four links fit the nav pill.
    links: {
      teams: "Equipos",
      leagues: "Ligas",
      pricing: "Precios",
      faq: "Preguntas",
    },
  },
  // DRAFT
  hero: {
    titleLead: "Tu equipo. Tu liga.",
    titleEmphasis: "Un solo lugar para manejarlo todo en línea.",
    copy: "Onzio crea y aloja tu página web y le da a tu staff un solo portal para publicar marcadores, actualizar calendarios y tablas, y manejar inscripciones. Sin desarrollador, sin GIFs, sin PDFs.",
    bookCall: "Agenda una llamada de 15 minutos",
    buyersLabel: "Elige tu camino",
    buyers: { team: "Dirijo un equipo", league: "Dirijo una liga" },
  },
  // DRAFT
  problem: {
    title: "Tus resultados no deberían vivir en un GIF, un PDF o un grupo de WhatsApp.",
    tiles: {
      gif: {
        tag: "calendario.gif",
        title: "El calendario es un GIF",
        copy: "Los partidos del domingo salen en una sola imagen. No se puede buscar nada en ella, y cada cambio exige hacer otra.",
      },
      pdf: {
        tag: "tabla.pdf",
        title: "La tabla es un PDF",
        copy: "Alguien rehace el archivo después de cada jornada, así que la tabla siempre va un paso atrás.",
      },
      chat: {
        tag: "Grupo de WhatsApp",
        title: "El marcador está en el grupo",
        copy: "Los cambios de cancha y los resultados finales salen por mensaje, y siempre alguien se los pierde.",
      },
    },
  },
  // DRAFT
  choosePath: {
    title: "Hecho para equipos. Hecho para ligas.",
    team: {
      title: "Para equipos",
      points: [
        "Una página de equipo que se ve como tú",
        "Páginas del día de partido para cada juego",
        "Publica el marcador desde tu celular",
      ],
      link: "Mira lo que reciben los equipos",
      visualAlt: "El calendario de Rose City FC en un celular, con el próximo partido, resultados pasados y enlaces al resumen de cada partido.",
    },
    league: {
      title: "Para ligas",
      points: [
        "Un sitio de liga con todos los equipos, el calendario, las tablas y los resultados",
        "Responsivas, inscripciones y credenciales de jugador",
        "Anuncios de la liguilla y las finales",
        "Onzio Assistant: solo dile a Onzio qué cambió",
      ],
      link: "Mira lo que reciben las ligas",
      visualLabel: "Sitio de liga",
    },
  },
  // DRAFT
  proof: {
    title: "Míralo en vivo: Rose City FC",
    meta: "Rose City FC · UPSL Premier SoCal North · Pasadena",
    body: "El sitio de Rose City funciona con Onzio: el calendario, los resultados, la plantilla, los boletos y las noticias se actualizan desde un solo portal. Ábrelo y recórrelo.",
    siteCta: "Ver el sitio de Rose City",
    reelCta: "Mira el reel",
    desktopAlt: "La página de inicio de Rose City FC en una pantalla de escritorio, con el escudo del equipo, la navegación y una foto principal.",
    phoneAlt: "El calendario de Rose City FC en un celular, con el próximo partido, resultados pasados y enlaces al resumen de cada partido.",
  },
  // DRAFT
  staffTools: {
    titleLine1: "Un solo portal para todo",
    titleLine2: "lo que tu staff actualiza.",
    introLine1: "El trabajo diario detrás de un gran equipo o una gran liga.",
    introLine2: "Todo en un solo lugar. Fácil de mantener al día.",
    cta: "Ver el panel",
    tools: {
      website: {
        title: "Actualiza tu sitio web",
        subtitle: "Publica sin un desarrollador.",
        copy: "Mantén al día tu página de inicio, programas, pruebas, patrocinadores y los datos de tu equipo o tu liga.",
      },
      competition: {
        title: "Organiza la temporada",
        subtitle: "Mantén cada partido en orden.",
        copy: "Gestiona plantillas, calendarios, resultados, tablas de posiciones y estadísticas de la temporada, para un equipo o toda una liga.",
      },
      staff: {
        title: "Reúne a tu staff",
        subtitle: "Da acceso a las personas indicadas.",
        copy: "Invita al staff aprobado del equipo o de la liga a un espacio de trabajo separado del sitio público.",
      },
      analytics: {
        title: "Entiende la temporada",
        subtitle: "Mira cómo avanza tu equipo.",
        copy: "Revisa el rendimiento de partidos y jugadores en una sola vista clara.",
      },
    },
    descriptions: {
      website: "Ilustración: en el panel de Rose City FC, un miembro del staff publica la página de pruebas y aparece en el sitio web del equipo.",
      competition: "Ilustración: un miembro del staff registra un resultado de 3-1 y Rose City FC sube al primer lugar de la tabla.",
      staff: "Ilustración: en Acceso del equipo, un administrador del equipo invita a un entrenador por correo electrónico y este aparece en la lista como invitado.",
      analytics: "Ilustración: las contribuciones de gol de un jugador por partido, revisadas partido a partido. Los nombres y las cifras son inventados.",
    },
    replay: "Repetir",
    pauseTour: "Pausar recorrido",
    playTour: "Reproducir recorrido",
    footer: "Hecho para el trabajo detrás de cada equipo y cada liga.",
  },
  // DRAFT
  pricing: {
    title: "Precios",
    copy: "Un plan mensual, sin contrato. Todo plan empieza con el sitio web, el alojamiento, el panel de administración y las actualizaciones. Agrega las funciones que necesites, para un solo equipo o toda una liga. Te damos una cotización en una llamada corta, incluida la configuración única del sitio web.",
    close: "¿No sabes bien qué necesitas? Cuéntanos sobre tu equipo o tu liga y lo armamos juntos.",
    cta: "Agenda una llamada",
    planFeaturesLabel: "Todos los planes incluyen sitio web, alojamiento, panel de administración y actualizaciones. Para equipos y academias: registro para pruebas, inscripciones y responsivas, pagos en línea, plantillas, calendarios, resultados de la temporada. Para ligas y torneos: inscripción de equipos y responsivas, calendarios y tablas, cuadros de torneo, credenciales de jugador, anuncios, Onzio Assistant, cuentas de equipo, cuentas del staff, pagos en línea.",
  },
  adminTour: {
    stageLabel: "Ilustración: el panel de administración de Onzio de Rose City FC junto a su sitio web público. {chapter}. Los nombres y las cifras son inventados.",
    chaptersLabel: "Capítulos del recorrido por el panel de administración",
  },
  notFound: {
    title: "Página no encontrada",
    text: "La página que buscas no existe o cambió de lugar.",
    backHome: "Volver al inicio",
  },
  // DRAFT
  faq: {
    title: "Preguntas de equipos y ligas",
    intro: "Costos, qué incluye y qué puede cambiar tu staff por su cuenta.",
    topicsLabel: "Temas de preguntas frecuentes",
    hint: "Elige otro tema para ver más preguntas.",
    topics: {
      costs: { label: "Costos", title: "Costos y compromiso" },
      website: { label: "Sitio web", title: "Cómo administrar tu sitio web" },
      registrations: { label: "Inscripciones", title: "Inscripción de jugadores" },
    },
    pictures: {
      costs: "Todo plan incluye el sitio web, el alojamiento, el panel de administración y las actualizaciones, y se cotiza según lo que necesites. Trae tu propio dominio o te ayudamos con uno.",
      website: "El staff puede actualizar la página de inicio, los programas, las pruebas, la plantilla, el calendario, los resultados y los patrocinadores.",
      registrations: "Una inscripción de jugador con la responsiva firmada y el pago realizado con Stripe.",
    },
    items: [
      {
        question: "¿Cuánto cuesta Onzio?",
        answer: "Todos los planes incluyen tu sitio web profesional, el alojamiento, el portal de administración de Onzio y las actualizaciones de la plataforma. Tu precio mensual depende de lo que necesite tu equipo, liga o torneo, y lo definimos contigo en una sola conversación.",
      },
      {
        question: "¿Necesito mi propio dominio?",
        answer: "Puedes usar el tuyo, o te ayudamos a conseguir uno.",
      },
      {
        question: "¿Nuestro equipo puede actualizar el sitio web?",
        answer: "Sí. El staff aprobado del equipo puede usar el portal de Onzio para actualizar la página de inicio, programas, pruebas, plantilla, calendario, resultados de partidos, patrocinadores y otro contenido compatible del equipo.",
      },
      {
        question: "¿La suscripción es mes a mes?",
        answer: "Sí. Onzio es mes a mes, sin compromiso anual y sin periodo especial de aviso. Cancela antes de la próxima renovación y conservas tu acceso durante el periodo que ya pagaste.",
      },
      {
        question: "¿Onzio gestiona la inscripción de jugadores o los pagos de los participantes?",
        answer: "Sí. Los equipos y las ligas pueden crear formularios de inscripción propios, recopilar los datos y las responsivas de los participantes, y aceptar pagos a través de su cuenta de Stripe conectada. Los enlaces de inscripción externos que ya existen pueden mantenerse donde el equipo lo prefiera.",
      },
      {
        question: "¿Nuestra liga puede actualizar el sitio por su cuenta?",
        answer: "Sí. El staff de la liga publica marcadores, mueve partidos, actualiza el calendario y las tablas, y envía anuncios desde el portal de Onzio. No se necesita un desarrollador.",
      },
      {
        question: "¿Podemos manejar responsivas, inscripciones y credenciales de jugador para toda la liga?",
        answer: "Sí. Configuras las responsivas, los formularios de inscripción y las credenciales de jugador en pocos toques en el portal de Onzio. Cada credencial muestra la foto, el nombre, el número y el equipo del jugador, con un código QR y una insignia de verificado.",
      },
    ],
  },
  // DRAFT
  contact: {
    title: "Hablemos de tu equipo o tu liga.",
    intro: "Compártenos algunos datos y agendamos una llamada corta para ver cómo Onzio puede ayudarte.",
    form: {
      ariaLabel: "Consulta de equipo o liga",
      nameLabel: "Nombre",
      namePlaceholder: "Tu nombre",
      emailLabel: "Correo electrónico",
      emailPlaceholder: "tu@tuequipo.com",
      phoneLabel: "Número de teléfono",
      phonePlaceholder: "(555) 123-4567",
      interestLegend: "¿Qué te interesa?",
      // DRAFT
      interests: {
        "team-portal": "Página web y portal del equipo",
        "league-portal": "Página web y portal de la liga",
        "registration-forms": "Inscripciones, responsivas y formularios",
        "something-else": "Otra cosa",
      },
      submit: "Enviar consulta",
      sending: "Enviando consulta…",
      consent: "Al enviar, aceptas que Onzio se comunique contigo sobre tu consulta.",
      successTitle: "Gracias por escribirnos.",
      successText: "Tu consulta fue enviada. Nos pondremos en contacto pronto.",
      errorValidation: "Completa todos los campos con información válida.",
      errorGeneric: "No pudimos enviar tu consulta. Inténtalo de nuevo.",
    },
  },
  // DRAFT: footer columns.
  footer: {
    homeLabel: "Inicio de Onzio",
    tagline: "Hecho para el deporte rey.",
    exploreHeading: "Explorar",
    contact: "Contacto",
    seeItLiveHeading: "Míralo en vivo",
    roseCityFc: "Sitio de Rose City FC",
    reel: "Mira el reel",
    opensInNewTab: "(se abre en una pestaña nueva)",
    legalHeading: "Legal",
    privacyChoices: "No vender ni compartir mi información personal",
    copyright: "© {year} Onzio",
  },
  // DRAFT: privacy choices page.
  privacyChoices: {
    metaTitle: "Opciones de privacidad · Onzio",
    metaDescription: "Elige si Onzio comparte con Meta información sobre tus visitas y el formulario de contacto, y cómo contamos las visitas al sitio con PostHog.",
    title: "Opciones de privacidad",
    intro:
      "Cuando estas herramientas están activas, Onzio puede compartir con Meta información sobre cómo navegas este sitio y cuándo envías el formulario de contacto, para medir nuestros anuncios, y con PostHog, para entender cómo se usa el sitio.",
    optOut:
      "Aquí puedes optar por no compartir esta información. Si lo haces, dejamos de compartir información con Meta desde este navegador. Seguimos contando las visitas básicas al sitio con PostHog, sin grabaciones de sesión y sin tu nombre, correo electrónico ni teléfono.",
    gpc: "Si tu navegador envía una señal de Global Privacy Control, la tratamos automáticamente como una opción de no compartir.",
    backHome: "Volver a Onzio",
    toggle: {
      checking: "Revisando tu elección actual…",
      statusLine: "Estado actual: {status}",
      optedOut: "Optaste por no compartir",
      notOptedOut: "No has optado por no compartir",
      gpcNotice:
        "Tu navegador está enviando una señal de Global Privacy Control. La respetamos automáticamente, así que no compartimos tus datos con Meta mientras esté activa.",
      optBackIn: "Volver a compartir",
      optOutButton: "Dejar de compartir",
    },
  },
  // DRAFT: reel placeholder tag.
  reelSlot: {
    placeholder: "Espacio para clip del reel",
  },
  teams: teamsEs,
  leagues: leaguesEs,
};
