// DRAFT: Spanish copy written for Christian's review. Not reviewed by a fluent speaker. Do not publish as final.
import type { AssistantDictionary, AssistantTeam } from "./types.ts";

// The Teams script uses Rose City FC, its crest and its real fixtures as example data. The people in it are made up.
const roseCity: AssistantTeam = { name: "Rose City FC", mark: "RC", color: "#111111", logo: "/images/rose-city/crest.webp" };
const tft: AssistantTeam = { name: "TFT FC", mark: "TF", color: "#3F3F46" };
const aysd: AssistantTeam = { name: "AYSD D1", mark: "AY", color: "#2563A8" };

// The Leagues script uses the made-up league from the League Sites reel, with its eight crests (public/images/assistant/crests, see CREDITS.md there).
const crest = (slug: string) => `/images/assistant/crests/${slug}.svg`;
const rangers: AssistantTeam = { name: "Eastside Rangers", mark: "ER", color: "#1B3A8C", logo: crest("eastside-rangers") };
const united: AssistantTeam = { name: "Valley United", mark: "VU", color: "#7A1F2B", logo: crest("valley-united") };
const halcones: AssistantTeam = { name: "Halcones FC", mark: "H", color: "#111827", logo: crest("halcones-fc") };
const norte: AssistantTeam = { name: "Deportivo Norte", mark: "DN", color: "#0E6E5C", logo: crest("deportivo-norte") };
const sur: AssistantTeam = { name: "Atlético Sur", mark: "AS", color: "#C2410C", logo: crest("atletico-sur") };
const lakeview: AssistantTeam = { name: "Lakeview SC", mark: "L", color: "#2563A8", logo: crest("lakeview-sc") };
const northgate: AssistantTeam = { name: "Northgate City", mark: "NC", color: "#3F3F46", logo: crest("northgate-city") };
const pinos: AssistantTeam = { name: "Unión Pinos", mark: "UP", color: "#166534", logo: crest("union-pinos") };

// DRAFT
export const assistantEs: AssistantDictionary = {
  heading: "Pregúntale a Onzio lo que sea sobre tu temporada.",
  title: "Asistente Onzio",
  switchLabel: "Mostrar preguntas para",
  audiences: { team: "Equipos", league: "Ligas" },
  chipsLabel: "Preguntas para probar",
  startOver: "Empezar de nuevo",
  greeting: "¿Qué quieres saber?",
  placeholder: "Pregúntale a Onzio…",
  thinking: "Pensando",
  scripts: {
    team: {
      name: "Rose City FC",
      questions: [
        {
          id: "team_next_game",
          asker: "Mamá o papá",
          question: "¿A qué hora es el partido del sábado y dónde?",
          steps: [{ doing: "Revisando el calendario", done: "Calendario revisado" }, { doing: "Buscando la cancha", done: "Cancha encontrada" }],
          answer: "El partido del sábado empieza a las 5:30 p. m. en el Championship Stadium, en Irvine.",
          card: { kind: "match", label: "Próximo partido", home: roseCity, away: tft, versus: "vs", when: "Sábado 13 de marzo, 5:30 p. m.", field: "Championship Stadium, Irvine, CA", mapLink: "Abrir en Mapas" },
        },
        {
          id: "team_last_result",
          asker: "Jugador",
          question: "¿Ganamos anoche?",
          steps: [{ doing: "Leyendo el resultado de anoche", done: "Resultado de anoche leído" }, { doing: "Buscando a los goleadores", done: "Goleadores encontrados" }],
          answer: "Sí. Rose City le ganó 5-3 a AYSD D1.",
          card: { kind: "result", label: "Final", home: roseCity, away: aysd, score: [5, 3], scorers: ["M. Ortega 12', 58'", "A. Reyes 31'", "L. Vargas 66', 84'"], recapLink: "Leer el resumen" },
        },
        {
          id: "team_waivers",
          asker: "Entrenador",
          question: "¿Quién no ha firmado su responsiva?",
          steps: [{ doing: "Revisando 18 responsivas", done: "18 responsivas revisadas" }, { doing: "Buscando las que faltan", done: "Faltan 3 jugadores" }],
          answer: "A tres jugadores les falta firmar su responsiva.",
          card: {
            kind: "checklist",
            title: "Responsivas",
            summary: "15 de 18 firmadas",
            people: [
              { name: "J. Castillo", status: "Sin abrir" },
              { name: "M. Nguyen", status: "Abierta, sin firmar" },
              { name: "T. Brooks", status: "Enviada ayer" },
            ],
            action: "Enviar recordatorio",
            actionDone: "Recordatorio enviado",
          },
        },
        {
          id: "team_registration",
          asker: "Mamá o papá",
          question: "¿Todavía puedo inscribir a mi hijo para la primavera?",
          steps: [{ doing: "Revisando las inscripciones de primavera", done: "Las inscripciones están abiertas" }, { doing: "Leyendo la fecha límite", done: "Cierran el 1 de marzo" }],
          answer: "Sí. Las inscripciones de primavera cierran el 1 de marzo.",
          card: {
            kind: "registration",
            title: "Inscripción a la temporada de primavera",
            rows: [
              { label: "Fecha límite", value: "1 de marzo" },
              { label: "Precio", value: "Lo define tu equipo" },
            ],
            action: "Inscribir",
          },
        },
      ],
    },
    league: {
      name: "Liga Dominical del Valle",
      questions: [
        {
          id: "league_standings",
          asker: "Aficionado",
          question: "¿Quién va primero en la tabla?",
          steps: [{ doing: "Leyendo la tabla", done: "Tabla leída" }, { doing: "Revisando la diferencia de goles", done: "Diferencia de goles revisada" }],
          answer: "Halcones FC va primero con 13 puntos. Eastside Rangers es segundo por diferencia de goles.",
          card: {
            kind: "standings",
            title: "Tabla",
            columns: ["PJ", "DG", "Pts"],
            rows: [
              { team: halcones, played: 6, goalDifference: "+7", points: 13 },
              { team: rangers, played: 6, goalDifference: "+5", points: 12 },
              { team: united, played: 6, goalDifference: "+4", points: 12 },
              { team: norte, played: 6, goalDifference: "+1", points: 10 },
              { team: sur, played: 6, goalDifference: "0", points: 8 },
            ],
          },
        },
        {
          id: "league_liguilla",
          asker: "Entrenador",
          question: "¿Cuándo empieza la liguilla?",
          steps: [{ doing: "Buscando el anuncio de la liguilla", done: "Anuncio encontrado" }, { doing: "Leyendo las llaves", done: "Llaves leídas" }],
          answer: "La liguilla empieza el domingo 3 de mayo. Clasifican los ocho equipos.",
          card: {
            kind: "bracket",
            title: "Liguilla: cuartos de final",
            when: "Domingo 3 de mayo",
            ties: [
              { home: halcones, homeSeed: 1, away: pinos, awaySeed: 8 },
              { home: rangers, homeSeed: 2, away: northgate, awaySeed: 7 },
              { home: united, homeSeed: 3, away: lakeview, awaySeed: 6 },
              { home: norte, homeSeed: 4, away: sur, awaySeed: 5 },
            ],
          },
        },
        {
          id: "league_eligibility",
          asker: "Árbitro",
          question: "¿D. Morales puede jugar el domingo?",
          steps: [{ doing: "Buscando la credencial de D. Morales", done: "Credencial LDV-0410 encontrada" }, { doing: "Revisando responsiva y suspensiones", done: "Responsiva firmada, sin suspensión" }],
          answer: "Sí. D. Morales está inscrito, firmó su responsiva y no tiene suspensión.",
          card: { kind: "playerId", league: "Liga Dominical del Valle", number: "#10", name: "D. Morales", team: rangers, status: "Habilitado", idLabel: "Credencial", id: "LDV-0410", photoLabel: "Foto del jugador" },
        },
        {
          id: "league_balances",
          asker: "Administrador de la liga",
          question: "¿Qué equipos todavía deben la inscripción?",
          steps: [{ doing: "Revisando las inscripciones de los equipos", done: "8 equipos revisados" }, { doing: "Buscando saldos pendientes", done: "2 saldos pendientes" }],
          answer: "Dos equipos tienen saldo pendiente.",
          card: {
            kind: "balances",
            title: "Inscripciones",
            teams: [
              { team: lakeview, status: "Saldo pendiente" },
              { team: pinos, status: "Saldo pendiente" },
            ],
            action: "Enviar recordatorio",
            actionDone: "Recordatorio enviado",
          },
        },
      ],
    },
  },
};
