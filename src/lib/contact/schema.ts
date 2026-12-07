/** Contact form fields, shared by the form (client) and the action (server). */

export const ENGAGEMENT_TYPES = [
  { value: "project", label: "A short-term project" },
  { value: "partner", label: "A long-term strategic partner" },
] as const;

export type ContactFields = {
  name: string;
  email: string;
  organization: string;
  services: string[];
  engagement: string;
  message: string;
};

export type ContactState = {
  status: "idle" | "error" | "success";
  message?: string;
  errors?: Partial<Record<keyof ContactFields, string>>;
  values?: Partial<ContactFields>;
  /** On success: the engagement type, for the analytics conversion event. */
  engagement?: string;
};

export const HONEYPOT_FIELD = "website";
export const STARTED_FIELD = "startedAt";
