import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { CtaBand } from "@/components/CtaBand";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Approach",
  description: "How River Rock pairs human taste with AI-native systems, from first conversation to long-term partnership.",
};

// TODO(client): decide how openly to discuss AI in the process; this copy
// assumes "openly, as a tool we've mastered". Copy lives here, not in the
// CMS, until the approach settles.
const steps = [
  {
    name: "Listen",
    body: "We start with your people, your customers and every place your brand shows up today. Nothing gets designed until we know what it has to carry.",
    human: "Interviews, workshops, judgment about what matters.",
    ai: "Audits of every channel and touchpoint, in days instead of weeks.",
  },
  {
    name: "Find the idea",
    body: "One idea that can hold the whole brand together, written plainly enough to survive every channel.",
    human: "The idea itself. Always.",
    ai: "Wide exploration, so we test more directions before choosing one.",
  },
  {
    name: "Shape the system",
    body: "Identity, voice and rules, built to flex across print, screens, spaces and conversations.",
    human: "Craft, taste, and every final call.",
    ai: "Stress-testing the system across hundreds of real applications.",
  },
  {
    name: "Set it moving",
    body: "Campaigns, sites, video and automation that launch together and sound like one brand.",
    human: "Direction, review and the details that make it feel made.",
    ai: "Production speed, versioning and channel-specific variations.",
  },
  {
    name: "Keep the shape",
    body: "We stay close after launch. New channels and new tools start on-brand instead of drifting.",
    human: "Stewardship and the long view.",
    ai: "Brand systems your team and its AI tools can follow day to day.",
  },
];

export default function ApproachPage() {
  return (
    <>
      <PageHeader
        eyebrow="Approach"
        title="Human taste, AI-native systems."
        intro="AI speeds the work. People set the standard. Here's how the two share a project, step by step."
      />

      <Container as="section" aria-label="Our process">
        <ol className="space-y-px overflow-hidden rounded-lg border border-line bg-line">
          {steps.map((step, i) => (
            <li key={step.name} className="grid gap-6 bg-bg p-8 md:grid-cols-[auto_2fr_3fr] md:gap-10">
              <span aria-hidden="true" className="text-step-5 leading-none font-bold text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h2 className="text-step-3">{step.name}</h2>
                <p className="mt-3 text-muted">{step.body}</p>
              </div>
              <dl className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-md bg-surface p-4">
                  <dt className="text-step--1 font-semibold uppercase">People</dt>
                  <dd className="mt-1">{step.human}</dd>
                </div>
                <div className="rounded-md bg-stone-100 p-4">
                  <dt className="text-step--1 font-semibold uppercase">AI</dt>
                  <dd className="mt-1">{step.ai}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ol>
      </Container>

      <Container as="section" aria-labelledby="principles-heading" className="mt-section">
        <h2 id="principles-heading" className="text-step-4">
          What doesn&apos;t change
        </h2>
        <ul className="mt-8 grid gap-8 md:grid-cols-3">
          <li>
            <h3 className="text-step-2">People decide</h3>
            <p className="mt-2 text-muted">No AI output ships without a person who would sign their name to it.</p>
          </li>
          <li>
            <h3 className="text-step-2">Your data stays yours</h3>
            <p className="mt-2 text-muted">
              We choose tools that keep your material private. {/* TODO(client): confirm data-handling policy */}
            </p>
          </li>
          <li>
            <h3 className="text-step-2">Speed serves quality</h3>
            <p className="mt-2 text-muted">Faster cycles mean more chances to get it right, never a lower bar.</p>
          </li>
        </ul>
      </Container>

      <CtaBand />
    </>
  );
}
