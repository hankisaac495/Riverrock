import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { CtaBand } from "@/components/CtaBand";
import { PageHeader } from "@/components/PageHeader";
import { PortableText } from "@/components/PortableText";
import { SanityImage } from "@/components/SanityImage";
import { getTeam } from "@/sanity/lib/data";

export const metadata: Metadata = {
  title: "About",
  description: "River Rock Creative is a cross-media branding and design firm in the Washington, DC area.",
};

export default async function AboutPage() {
  const team = await getTeam();

  return (
    <>
      <PageHeader
        eyebrow="About"
        title="A river rock is shaped by the current, and stays itself."
        intro="River Rock Creative is a cross-media branding and design firm in the Washington, DC area. We help brands move through every channel and every new tool without losing what makes them theirs."
      />

      <Container as="section" aria-labelledby="culture-heading" className="grid gap-10 md:grid-cols-2">
        <h2 id="culture-heading" className="text-step-4">
          How we work together
        </h2>
        <div className="space-y-4 text-step-1 text-muted">
          {/* TODO(client): culture copy in your own words */}
          <p>Small senior team. You work with the people doing the work.</p>
          <p>We say what we think, plainly, and we listen harder than we talk.</p>
          <p>We&apos;re curious about every new tool, and loyal to the standard, not the tool.</p>
        </div>
      </Container>

      {team.length > 0 && (
        <Container as="section" aria-labelledby="team-heading" className="mt-section">
          <h2 id="team-heading" className="text-step-4">
            The team
          </h2>
          <ul className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => (
              <li key={member._id}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-stone-200">
                  <SanityImage image={member.photo} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                </div>
                <h3 className="mt-4 text-step-2">{member.name}</h3>
                <p className="text-muted">{member.role}</p>
                <PortableText value={member.bio} className="mt-3" />
              </li>
            ))}
          </ul>
        </Container>
      )}

      <CtaBand />
    </>
  );
}
