const DEFAULT_API_ORIGIN = 'http://localhost:8080';

const configuredOrigin = (
  process.env.REACT_APP_API_URL ||
  process.env.REACT_APP_API_BASE_URL ||
  process.env.REACT_APP_BACKEND_URL ||
  DEFAULT_API_ORIGIN
).trim();

const trimmedOrigin = configuredOrigin.replace(/\/+$/, '');
const apiOrigin = trimmedOrigin.replace(/\/api$/i, '');

export const API_ORIGIN = apiOrigin;
export const API_BASE_URL = `${apiOrigin}/api`;
