/**
 * Client-side authentication utilities
 * Handle token storage and retrieval in localStorage
 */

const TOKEN_KEY = "chat_token";

/**
 * Get the authentication token from localStorage
 * @returns Token string or null if not found
 */
export function getToken(): string | null {
  if (typeof window === "undefined") {
    return null;
  }
  return localStorage.getItem(TOKEN_KEY);
}

/**
 * Save the authentication token to localStorage
 * @param token - JWT token string
 */
export function setToken(token: string): void {
  if (typeof window === "undefined") {
    return;
  }
  localStorage.setItem(TOKEN_KEY, token);
}

/**
 * Remove the authentication token from localStorage
 */
export function removeToken(): void {
  if (typeof window === "undefined") {
    return;
  }
  localStorage.removeItem(TOKEN_KEY);
}

/**
 * Check if user is authenticated (has a token)
 * @returns True if token exists, false otherwise
 */
export function isAuthenticated(): boolean {
  return getToken() !== null;
}

/**
 * Get authorization headers for API requests
 * @returns Headers object with Authorization header
 */
export function getAuthHeaders(): HeadersInit {
  const token = getToken();
  if (!token) {
    return {};
  }

  return {
    Authorization: `Bearer ${token}`,
  };
}

/**
 * Decode JWT token (client-side, no verification)
 * Used to extract username for display purposes
 * @param token - JWT token string
 * @returns Decoded payload or null if invalid
 */
export function decodeToken(token: string): { userId: string; username: string } | null {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );

    return JSON.parse(jsonPayload);
  } catch (error) {
    console.error("Error decoding token:", error);
    return null;
  }
}

/**
 * Get the current username from the stored token
 * @returns Username or null if not authenticated
 */
export function getCurrentUsername(): string | null {
  const token = getToken();
  if (!token) {
    return null;
  }

  const decoded = decodeToken(token);
  return decoded?.username || null;
}
