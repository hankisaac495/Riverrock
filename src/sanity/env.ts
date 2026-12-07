// Sanity connection settings, read from env vars (see .env.example).
// Values are public: they ship to the browser for the embedded Studio.

export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-12-01";

export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

// Until a Sanity project is connected, the site still builds; the Studio
// shows a "missing project" message instead of loading.
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "missing-project-id";

export const isSanityConfigured = Boolean(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID);

export const studioBasePath = "/studio";
