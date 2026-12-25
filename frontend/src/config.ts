const trimSlash = (url: string): string => url.replace(/\/+$/, '');

// Vite statically replaces literal `import.meta.env.VITE_*` expressions at build time.
// Do NOT alias `import.meta.env` into a variable, or Vite will skip replacing them.
const viteBackendUrl = import.meta.env.VITE_BACKEND_URL;
const viteAttackEngineUrl = import.meta.env.VITE_ATTACK_ENGINE_URL;
const viteChatbotUrl = import.meta.env.VITE_CHATBOT_URL;
const viteDigitalTwinUrl = import.meta.env.VITE_DIGITAL_TWIN_URL;
const viteNeo4jUri = import.meta.env.VITE_NEO4J_URI;

export const BACKEND_URL = trimSlash(viteBackendUrl || 'http://localhost:8000');
export const ATTACK_ENGINE_URL = trimSlash(viteAttackEngineUrl || 'http://localhost:7002');
export const CHATBOT_URL = trimSlash(viteChatbotUrl || 'http://localhost:7003');
export const DIGITAL_TWIN_URL = trimSlash(viteDigitalTwinUrl || 'http://localhost:7001');
export const NEO4J_URI = viteNeo4jUri || 'bolt://localhost:7687';
export const CHATBOT_CHAT_URL = `${CHATBOT_URL}/chat`;
