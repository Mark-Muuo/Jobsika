// Centralized app configuration

// Comma-separated list of emails allowed to use Auth (sign up / sign in)
// Example in .env: VITE_AUTH_ALLOWED_EMAILS="admin1@example.com, admin2@example.com"
export const ALLOWED_AUTH_EMAILS = (import.meta.env.VITE_AUTH_ALLOWED_EMAILS || '')
  .split(',')
  .map(e => e.trim().toLowerCase())
  .filter(Boolean);

export function isEmailAllowed(email) {
  if (!email) return false;
  const normalized = email.trim().toLowerCase();
  return ALLOWED_AUTH_EMAILS.includes(normalized);
}


