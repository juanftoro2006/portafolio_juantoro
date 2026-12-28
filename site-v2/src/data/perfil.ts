// Datos de perfil en un solo lugar (fuente: CV 2026, versión ES V3.1).
// Por qué un archivo aparte: el correo, LinkedIn y el título aparecen en el
// hero, en contacto y en el pie. Si viven aquí, se cambian UNA vez.

export const perfil = {
  nombre: "Juan Toro",
  nombreCompleto: "Juan Fernando Toro Isaza",
  // Título orientado al cliente de NoA (la puerta de reclutadores irá en su propia página).
  titulo: "Automatización y mejora de procesos",
  marca: "NoA",
  ubicacion: "Medellín, Colombia",
  correo: "noa.neuraloperations@gmail.com",
  // WhatsApp: canal por defecto de un empresario en Colombia. El texto va prellenado
  // para que el cliente no tenga que pensar cómo empezar la conversación.
  whatsapp: "https://wa.me/573164806811?text=" +
    encodeURIComponent("Hola Juan, vi la página de NoA y quiero contarle sobre un proceso de mi negocio."),
  whatsappEn: "https://wa.me/573164806811?text=" +
    encodeURIComponent("Hi Juan, I saw your website and I want to tell you about a process in my business."),
  linkedin: "https://www.linkedin.com/in/juanfernandotoroisaza",
  github: "https://github.com/juanftoro2006",
};

// Stack que se muestra en el hero: lo que un reclutador busca en 15 segundos.
export const stackPrincipal = ["Python", "n8n", "FastAPI", "APIs REST", "LLMs (Claude, OpenAI)", "PostgreSQL"];

// Habilidades agrupadas, tal como están en el CV.
const habilidadesEs = [
  { grupo: "Lenguajes", items: ["Python", "JavaScript", "TypeScript", "SQL", "HTML", "CSS"] },
  {
    grupo: "Backend e integraciones",
    items: ["FastAPI", "Pydantic", "APIs REST", "Webhooks", "WhatsApp Business API", "Meta Graph API", "Telegram Bot API", "IMAP"],
  },
  {
    grupo: "Automatización e IA",
    items: ["n8n", "Agentes de IA", "Sistemas multi-agente", "Claude API", "OpenAI API", "Salidas estructuradas y validadas", "AssemblyAI"],
  },
  { grupo: "Datos", items: ["PostgreSQL", "Supabase", "pgvector", "Google Sheets API", "pandas", "XML / JSON"] },
  { grupo: "Despliegue", items: ["Git", "GitHub Actions", "Docker", "Railway"] },
];

// En inglés solo cambian los nombres de grupo y dos ítems: se derivan de la lista
// en español para no mantener las tecnologías dos veces.
const enIngles: Record<string, string> = {
  "Lenguajes": "Languages",
  "Backend e integraciones": "Backend and integrations",
  "Automatización e IA": "Automation and AI",
  "Datos": "Data",
  "Despliegue": "Deployment",
  "Agentes de IA": "AI agents",
  "Sistemas multi-agente": "Multi-agent systems",
  "Salidas estructuradas y validadas": "Structured, validated outputs",
};
const traducir = (s: string) => enIngles[s] ?? s;
export const habilidades = {
  es: habilidadesEs,
  en: habilidadesEs.map((h) => ({ grupo: traducir(h.grupo), items: h.items.map(traducir) })),
};

// Trayectoria previa: de aquí salen los "25 años operando negocios".
const trayectoriaEs = [
  { periodo: "2025 – hoy", rol: "Desarrollador de automatización", sector: "NoA, automatización de procesos" },
  { periodo: "2018 – 2025", rol: "Director de proyectos", sector: "Construcción en madera a la medida" },
  { periodo: "2014 – 2018", rol: "Coordinador general", sector: "Alimentos" },
  { periodo: "2006 – 2012", rol: "Asesor en seguros y riesgos", sector: "Servicios" },
  { periodo: "2002 – 2006", rol: "Gerente de exportaciones", sector: "Comercio internacional" },
  { periodo: "1997 – 2002", rol: "Socio y coordinador general", sector: "Industrial" },
];

const trayectoriaEn = [
  { periodo: "2025 – today", rol: "Automation developer", sector: "NoA, process automation" },
  { periodo: "2018 – 2025", rol: "Project manager", sector: "Custom wood construction" },
  { periodo: "2014 – 2018", rol: "General coordinator", sector: "Food industry" },
  { periodo: "2006 – 2012", rol: "Insurance and risk advisor", sector: "Services" },
  { periodo: "2002 – 2006", rol: "Export manager", sector: "International trade" },
  { periodo: "1997 – 2002", rol: "Partner and general coordinator", sector: "Industrial" },
];
export const trayectoria = { es: trayectoriaEs, en: trayectoriaEn };
