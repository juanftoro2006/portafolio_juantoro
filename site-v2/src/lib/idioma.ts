// Dos idiomas, un solo diseño: cada texto se escribe como t("español", "english").
// Por qué así: el texto y su traducción quedan juntos; si cambias uno, ves el otro.
// Si algún día hay un tercer idioma, ahí sí conviene pasar a diccionarios.
export type Idioma = "es" | "en";

export const traductor = (idioma: Idioma) => <T>(es: T, en: T): T => (idioma === "en" ? en : es);

// Inicio de cada idioma, sin el 'base' (eso lo pone ruta()).
export const prefijo = (idioma: Idioma) => (idioma === "en" ? "en/" : "");
