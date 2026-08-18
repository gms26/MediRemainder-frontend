let API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001/api';

// Remove trailing slash if present
if (API_BASE_URL.endsWith('/')) {
  API_BASE_URL = API_BASE_URL.slice(0, -1);
}

// Auto-append /api if the user forgot to include it in Netlify/Render
if (!API_BASE_URL.endsWith('/api')) {
  API_BASE_URL += '/api';
}

export { API_BASE_URL };
