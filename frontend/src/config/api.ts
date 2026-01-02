export const API_BASE_URL = import.meta.env.VITE_BACKEND_API_URL;
export const API_TOKEN = import.meta.env.VITE_BACKEND_TOKEN;

export function getApiUrl(endpoint: string): string {
    return `${API_BASE_URL}/api/${endpoint}`;
}