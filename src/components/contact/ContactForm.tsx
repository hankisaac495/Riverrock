"use client";

import { useActionState, useEffect, useRef } from "react";
import { submitContact } from "@/app/(site)/contact/actions";
import { buttonClass } from "@/components/button";
import { track } from "@/lib/analytics";
import { ENGAGEMENT_TYPES, HONEYPOT_FIELD, OTHER, STARTED_FIELD, type ContactState } from "@/lib/contact/schema";

type ServiceOption = { _id: string; name: string | null; slug: string | null };

const initial: ContactState = { status: "idle" };

const input =
  "mt-1 block w-full min-h-11 border border-field bg-bg px-3 py-2 aria-[invalid=true]:border-error";
const checkbox = "size-5 accent-(--color-accent)";
const choice = "flex min-h-11 items-center gap-3";

/**
 * An "Other" checkbox whose text field shows while it is ticked. CSS does the
 * showing (`group-has-checked`), so it works before the page has hydrated.
 */
function OtherChoice({
  group,
  field,
  label,
  checked,
  value,
  error,
}: {
  group: string;
  field: string;
  label: string;
  checked?: boolean;
  value?: string;
  error?: string;
}) {
  return (
    <div className="group sm:col-span-2">
      <label className={choice}>
        <input type="checkbox" name={group} value={OTHER} defaultChecked={checked} aria-controls={field} className={checkbox} />
        Other
      </label>
      <div className="hidden pl-8 group-has-checked:block">
        <label htmlFor={field} className="sr-only">
          {label}
        </label>
        <input
          id={field}
          name={field}
          maxLength={200}
          placeholder="Tell us more"
          defaultValue={value}
          aria-invalid={!!error}
          aria-describedby={error ? `${field}-error` : undefined}
          className={input}
        />
        {error && <p id={`${field}-error`} className="mt-1 text-error">{error}</p>}
      </div>
    </div>
  );
}

export function ContactForm({ services }: { services: ServiceOption[] }) {
  const [state, action, pending] = useActionState(submitContact, initial);
  const statusRef = useRef<HTMLDivElement>(null);
  const startedRef = useRef<HTMLInputElement>(null);

  // Timestamp for the bot check, written once the form is on screen.
  useEffect(() => {
    if (startedRef.current && !startedRef.current.value) startedRef.current.value = String(Date.now());
  }, []);

  // Move focus to the result so screen reader and keyboard users hear it.
  useEffect(() => {
    if (state.status !== "idle") statusRef.current?.focus();
  }, [state]);

  // Conversion event: no personal details, just the kind of engagement.
  useEffect(() => {
    if (state.status === "success") track("Contact request", { engagement: state.engagement || "unspecified" });
  }, [state]);

  if (state.status === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="border-l-4 border-accent bg-bg-alt p-8 outline-none">
        <h2 className="text-title-3">Message received.</h2>
        <p className="mt-3 text-body-l">{state.message}</p>
      </div>
    );
  }

  const v = state.values ?? {};
  const err = state.errors ?? {};
  const describedBy = (field: string) => (err[field as keyof typeof err] ? `${field}-error` : undefined);

  return (
    <form action={action} noValidate className="space-y-8">
      {state.status === "error" && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="border-l-4 border-error bg-bg-alt p-4 text-heading outline-none">
          {state.message}
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="font-medium">
            Name <span className="text-body">(required)</span>
          </label>
          <input id="name" name="name" autoComplete="name" required defaultValue={v.name} aria-invalid={!!err.name} aria-describedby={describedBy("name")} className={input} />
          {err.name && <p id="name-error" className="mt-1 text-error">{err.name}</p>}
        </div>
        <div>
          <label htmlFor="email" className="font-medium">
            Email <span className="text-body">(required)</span>
          </label>
          <input id="email" name="email" type="email" autoComplete="email" required defaultValue={v.email} aria-invalid={!!err.email} aria-describedby={describedBy("email")} className={input} />
          {err.email && <p id="email-error" className="mt-1 text-error">{err.email}</p>}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="organization" className="font-medium">
            Organization <span className="text-body">(optional)</span>
          </label>
          <input id="organization" name="organization" autoComplete="organization" defaultValue={v.organization} className={input} />
        </div>
      </div>

      <fieldset>
        <legend className="font-medium">Which services interest you?</legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {services.map((s) => (
            <label key={s._id} className={choice}>
              <input type="checkbox" name="services" value={s.name ?? ""} defaultChecked={v.services?.includes(s.name ?? "")} className={checkbox} />
              {s.name}
            </label>
          ))}
          <OtherChoice
            group="services"
            field="servicesOther"
            label="Other service"
            checked={v.services?.includes(OTHER)}
            value={v.servicesOther}
            error={err.servicesOther}
          />
        </div>
      </fieldset>

      <fieldset>
        <legend className="font-medium">What are you looking for?</legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {ENGAGEMENT_TYPES.map((t) => (
            <label key={t.value} className={choice}>
              <input type="checkbox" name="engagement" value={t.value} defaultChecked={v.engagement?.includes(t.value)} className={checkbox} />
              {t.label}
            </label>
          ))}
          <OtherChoice
            group="engagement"
            field="engagementOther"
            label="Other: what are you looking for?"
            checked={v.engagement?.includes(OTHER)}
            value={v.engagementOther}
            error={err.engagementOther}
          />
        </div>
      </fieldset>

      <div>
        <label htmlFor="message" className="font-medium">
          What do you need? <span className="text-body">(required)</span>
        </label>
        <p id="message-hint" className="text-body-s text-body">
          Where does your brand live today, and what&apos;s getting in the way?
        </p>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          defaultValue={v.message}
          aria-invalid={!!err.message}
          aria-describedby={["message-hint", describedBy("message")].filter(Boolean).join(" ")}
          className={input}
        />
        {err.message && <p id="message-error" className="mt-1 text-error">{err.message}</p>}
      </div>

      {/* Spam traps: hidden from people, tempting to bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={HONEYPOT_FIELD}>Leave this empty</label>
        <input id={HONEYPOT_FIELD} name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
      </div>
      <input ref={startedRef} type="hidden" name={STARTED_FIELD} defaultValue="" />

      <button
        type="submit"
        disabled={pending}
        className={buttonClass("primary", "lg")}
      >
        {pending ? "Sending…" : "Send"}
      </button>
    </form>
  );
}
