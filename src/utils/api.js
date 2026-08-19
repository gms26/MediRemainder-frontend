let API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001/api';

// Remove trailing slash if present
if (API_BASE_URL.endsWith('/')) {
  API_BASE_URL = API_BASE_URL.slice(0, -1);
}

/**
 * Smart fetch that automatically attempts alternative URL prefix if a 404 occurs.
 * e.g., handles both /api/auth/login and /auth/login seamlessly.
 */
export async function apiFetch(endpoint, options = {}) {
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  
  let primaryUrl = `${API_BASE_URL}${cleanEndpoint}`;
  let response = await fetch(primaryUrl, options);

  // If 404, attempt fallback
  if (response.status === 404) {
    let fallbackUrl;
    if (API_BASE_URL.endsWith('/api')) {
      const baseWithoutApi = API_BASE_URL.slice(0, -4);
      fallbackUrl = `${baseWithoutApi}${cleanEndpoint}`;
    } else {
      fallbackUrl = `${API_BASE_URL}/api${cleanEndpoint}`;
    }

    try {
      const fallbackResponse = await fetch(fallbackUrl, options);
      if (fallbackResponse.status !== 404) {
        return fallbackResponse;
      }
    } catch (_) {
      // Return original response if fallback fails network
    }
  }

  return response;
}

export { API_BASE_URL };

