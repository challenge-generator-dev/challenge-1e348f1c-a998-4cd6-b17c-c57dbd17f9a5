const DEFAULT_API_BASE_URL = 'http://localhost:3000';
const SUPPORTED_PROTOCOLS = new Set(['http:', 'https:']);

export interface ClientEnvironment {
  readonly apiBaseUrl: string;
  readonly mode: string;
  readonly isDevelopment: boolean;
}

function normalizeApiBaseUrl(rawValue: string | undefined): string {
  const candidate = rawValue?.trim() || DEFAULT_API_BASE_URL;
  let parsedUrl: URL;

  try {
    parsedUrl = new URL(candidate);
  } catch {
    throw new Error(`VITE_API_BASE_URL no es una URL válida: "${candidate}".`);
  }

  if (!SUPPORTED_PROTOCOLS.has(parsedUrl.protocol)) {
    throw new Error('VITE_API_BASE_URL debe usar el protocolo HTTP o HTTPS.');
  }

  if (parsedUrl.username || parsedUrl.password) {
    throw new Error('VITE_API_BASE_URL no puede contener credenciales.');
  }

  if (parsedUrl.search || parsedUrl.hash) {
    throw new Error('VITE_API_BASE_URL no puede contener query strings ni fragmentos.');
  }

  const normalizedPath = parsedUrl.pathname.replace(/\/+$/, '');
  return `${parsedUrl.origin}${normalizedPath}`;
}

const configuredBaseUrl: string | undefined = import.meta.env.VITE_API_BASE_URL;
const configuredMode: string = import.meta.env.MODE || 'development';

export const env: ClientEnvironment = Object.freeze({
  apiBaseUrl: normalizeApiBaseUrl(configuredBaseUrl),
  mode: configuredMode,
  isDevelopment: Boolean(import.meta.env.DEV),
});