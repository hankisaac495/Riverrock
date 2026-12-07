/**
 * After-launch features. Each is off until built and switched on with its env
 * var ("true"). Their routes exist so the URLs are reserved; while a feature
 * is off they return 404 and nothing links to them.
 *
 * TODO(client): scope each one before it's built.
 */
export const FEATURES = {
  /** Ask River Rock: a question box answering from the site's own content (route: /api/ask). */
  askRiverRock: process.env.FEATURE_ASK_RIVER_ROCK === "true",
  /** Brand Pulse: a self-check of how coherent a brand is across channels (page: /brand-pulse). */
  brandPulse: process.env.FEATURE_BRAND_PULSE === "true",
  /** Living style: the design system as a browsable page, read from tokens.css (page: /style). */
  livingStyle: process.env.FEATURE_LIVING_STYLE === "true",
} as const;

export type Feature = keyof typeof FEATURES;
