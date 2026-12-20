export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://controledois.com.br").replace(/\/+$/, "");
export const APP_URL = (process.env.NEXT_PUBLIC_APP_URL ?? "https://app.controledois.com.br").replace(/\/+$/, "");
export const BLOG_URL = (process.env.NEXT_PUBLIC_BLOG_URL ?? "https://blog.controledois.com.br").replace(/\/+$/, "");
export const TRIAL_DAYS = 7;
export const SIGNUP_URL = `${APP_URL}/?cadastro=1`;

// Em produção, sem API_URL configurada, usa a API oficial: antes o blog ficava vazio e todo artigo dava 404 em silêncio.
const DEFAULT_API_URL = process.env.NODE_ENV === "production" ? "https://api.controledois.com.br" : "http://localhost:3333";
// A API mudou para api.controledois.com.br; se o build ainda vier com o endereço antigo
// (variável do painel do Cloudflare), usa o novo mesmo assim.
export const API_URL = (process.env.API_URL ?? DEFAULT_API_URL).replace(/\/+$/, "").replace("api.grupoamsfacilita.com.br", "api.controledois.com.br");
