const env =
  (typeof import.meta !== 'undefined' &&
    (import.meta as { env?: Record<string, string | undefined> }).env) ||
  {};

const trimSlash = (url: string): string => url.replace(/\/+$/, '');

export const BACKEND_URL = trimSlash(env.VITE_BACKEND_URL || 'http://localhost:8000');
export const ATTACK_ENGINE_URL = trimSlash(env.VITE_ATTACK_ENGINE_URL || 'http://localhost:7002');
export const CHATBOT_URL = trimSlash(env.VITE_CHATBOT_URL || 'http://localhost:7003');
export const DIGITAL_TWIN_URL = trimSlash(env.VITE_DIGITAL_TWIN_URL || 'http://localhost:7001');
export const NEO4J_URI = env.VITE_NEO4J_URI || 'bolt://localhost:7687';
export const CHATBOT_CHAT_URL = `${CHATBOT_URL}/chat`;
