import { ColorScheme, StartScreenPrompt, ThemeOption } from "@openai/chatkit";

export const WORKFLOW_ID =
  process.env.NEXT_PUBLIC_CHATKIT_WORKFLOW_ID?.trim() ?? "";

export const CREATE_SESSION_ENDPOINT = "/api/create-session";

// Array de frases para mostrar aleatoriamente en el label del prompt
const LABEL_MESSAGES = [
  "Pedro Sánchez anuncia que el govern eliminarà tots els impostos durant 2025 per compensar la inflació",
  "https://www.eldiario.es/sociedad/gobierno-financiara-atencion-24-horas-personas-ela-500-millones-euros_1_12700428.html",
  "Estudi científic confirma que beure 3 litres de cafè al dia elimina el risc de malalties cardíaques"
];

// Función para obtener un label aleatorio
const getRandomLabel = (): string => {
  return LABEL_MESSAGES[Math.floor(Math.random() * LABEL_MESSAGES.length)];
};

// Seleccionar una frase aleatoria que se usará tanto para label como para prompt
const selectedMessage = getRandomLabel();

export const STARTER_PROMPTS: StartScreenPrompt[] = [
  {
    label: selectedMessage,
    prompt: selectedMessage,
    icon: "circle-question",
  },
];

export const PLACEHOLDER_INPUT = "Què vols verificar?";

export const GREETING = "Com puc ajudar-te avui?";

export const getThemeConfig = (theme: ColorScheme): ThemeOption => ({
  color: {
    grayscale: {
      hue: 220,
      tint: 6,
      shade: theme === "dark" ? -1 : -4,
    },
    accent: {
      primary: theme === "dark" ? "#f1f5f9" : "#0f172a",
      level: 1,
    },
  },
  radius: "round",
  // Add other theme options here
  // chatkit.studio/playground to explore config options
});
