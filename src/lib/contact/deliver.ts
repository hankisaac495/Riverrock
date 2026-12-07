import "server-only";
import type { ContactFields } from "./schema";

/**
 * Sends a consultation request on to the team.
 *
 * TODO(phase 5): email notification (CONTACT_NOTIFY_EMAIL via EMAIL_API_KEY),
 * CRM webhook (CRM_WEBHOOK_URL), analytics conversion event.
 * TODO(client): CRM and email destination.
 */
export async function deliverContactRequest(fields: ContactFields): Promise<void> {
  // Never log the person's details; just that a request arrived.
  console.info("[contact] consultation request received", {
    services: fields.services.length,
    engagement: fields.engagement,
  });
}
