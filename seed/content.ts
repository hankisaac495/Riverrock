/**
 * Seed content for the River Rock Creative dataset.
 *
 * Loads with `npm run seed` (see scripts/seed.ts). Everything here is
 * placeholder copy in the brand voice so each template can be reviewed.
 * The three case studies use fictional clients and are safe to delete once
 * real work is entered. TODO(client): replace with approved case studies.
 *
 * Images are written as { _sanityAsset: "<file in seed/images>" } and are
 * uploaded and swapped for real asset references by the seed script.
 */

export type SeedDoc = { _id: string; _type: string; [key: string]: unknown };

// ---------- Helpers ----------

let keyCounter = 0;
const key = () => `k${(keyCounter++).toString(36).padStart(4, "0")}`;

/** Paragraphs → portable text blocks. */
const text = (...paragraphs: string[]) =>
  paragraphs.map((p) => ({
    _type: "block",
    _key: key(),
    style: "normal",
    markDefs: [],
    children: [{ _type: "span", _key: key(), text: p, marks: [] }],
  }));

const heading = (style: "h2" | "h3", t: string) => ({
  _type: "block",
  _key: key(),
  style,
  markDefs: [],
  children: [{ _type: "span", _key: key(), text: t, marks: [] }],
});

const img = (file: string, alt: string) => ({
  _type: "altImage",
  alt,
  asset: { _sanityAsset: `${file}.jpg` },
});

const ref = (id: string) => ({ _type: "reference", _ref: id });
const keyedRef = (id: string) => ({ ...ref(id), _key: key() });
const slug = (current: string) => ({ _type: "slug", current });

// ---------- Pillars ----------

export const pillars: SeedDoc[] = [
  {
    _id: "pillar-coherence",
    _type: "pillar",
    name: "Coherence",
    slug: slug("coherence"),
    claim: "One brand, every medium.",
    description:
      "Your brand shows up in more places every month. We make sure it sounds and looks like itself in all of them, from a business card to a chatbot.",
    order: 1,
  },
  {
    _id: "pillar-craft",
    _type: "pillar",
    name: "Craft",
    slug: slug("craft"),
    claim: "AI speeds the work. Humans set the standard.",
    description:
      "We use AI to move faster and explore further. People with taste decide what's good enough to carry your name.",
    order: 2,
  },
  {
    _id: "pillar-systems",
    _type: "pillar",
    name: "Systems",
    slug: slug("systems"),
    claim: "Brand systems your team and your AI tools can actually use.",
    description:
      "Guidelines nobody opens don't protect a brand. We build systems that people and AI tools can follow on a busy Tuesday.",
    order: 3,
  },
  {
    _id: "pillar-momentum",
    _type: "pillar",
    name: "Momentum",
    slug: slug("momentum"),
    claim: "Faster cycles, without losing quality.",
    description:
      "Launch, learn, refine. We stay with you after launch so the brand keeps its shape as it grows.",
    order: 4,
  },
];

// ---------- Services (7, mapped to pillars per the brief) ----------

export const services: SeedDoc[] = [
  {
    _id: "service-brand-strategy",
    _type: "service",
    name: "Brand Strategy & Positioning",
    slug: slug("brand-strategy-positioning"),
    pillar: ref("pillar-coherence"),
    description: "Find the one idea your brand stands on, and the words that carry it everywhere.",
    order: 1,
  },
  {
    _id: "service-omni-channel",
    _type: "service",
    name: "Omni-Channel Campaigns",
    slug: slug("omni-channel-campaigns"),
    pillar: ref("pillar-coherence"),
    description: "One campaign idea, shaped for every channel your audience actually uses.",
    order: 2,
  },
  {
    _id: "service-identity",
    _type: "service",
    name: "Branding & Identity Design",
    slug: slug("branding-identity-design"),
    pillar: ref("pillar-craft"),
    description: "Logos, type, color and the rules that hold them together.",
    order: 1,
  },
  {
    _id: "service-video",
    _type: "service",
    name: "Video Design and Production",
    slug: slug("video-design-production"),
    pillar: ref("pillar-craft"),
    description: "From fifteen-second social cuts to brand films, made to move people.",
    order: 2,
  },
  {
    _id: "service-ai-strategy",
    _type: "service",
    name: "AI Strategy",
    slug: slug("ai-strategy"),
    pillar: ref("pillar-systems"),
    description: "Where AI helps your brand, where it hurts, and how to set it up to stay on-brand.",
    order: 1,
  },
  {
    _id: "service-automation",
    _type: "service",
    name: "Marketing Automation",
    slug: slug("marketing-automation"),
    pillar: ref("pillar-systems"),
    description: "Journeys and workflows that run on their own and still sound like you.",
    order: 2,
  },
  {
    _id: "service-web",
    _type: "service",
    name: "Website Design & Development",
    slug: slug("website-design-development"),
    pillar: ref("pillar-momentum"),
    description: "Fast, accessible sites that your team can update without calling a developer.",
    order: 1,
  },
];

// ---------- Industries ----------
// TODO(client): confirm industries, and whether to lean into the DC market
// (government, associations, nonprofits).

export const industries: SeedDoc[] = [
  { _id: "industry-associations", _type: "industry", name: "Associations & Nonprofits", slug: slug("associations-nonprofits") },
  { _id: "industry-food", _type: "industry", name: "Food & Beverage", slug: slug("food-beverage") },
  { _id: "industry-technology", _type: "industry", name: "Technology", slug: slug("technology") },
  { _id: "industry-professional", _type: "industry", name: "Professional Services", slug: slug("professional-services") },
];

// ---------- Team ----------
// TODO(client): which team members to feature, with photos and bios.

export const team: SeedDoc[] = [
  {
    _id: "team-placeholder-1",
    _type: "teamMember",
    name: "Team Member Name",
    role: "Founder & Creative Director",
    photo: img("team-1", "Placeholder portrait"),
    bio: text("TODO(client): two or three sentences about this person, in their own voice."),
    order: 1,
  },
  {
    _id: "team-placeholder-2",
    _type: "teamMember",
    name: "Team Member Name",
    role: "Strategy Director",
    photo: img("team-2", "Placeholder portrait"),
    bio: text("TODO(client): two or three sentences about this person, in their own voice."),
    order: 2,
  },
];

// ---------- Case studies (fictional placeholders) ----------

const harborLane: SeedDoc = {
  _id: "placeholder-harbor-lane",
  _type: "caseStudy",
  title: "Harbor Lane: one pantry brand, every shelf and screen",
  slug: slug("harbor-lane"),
  client: "Harbor Lane Foods (placeholder)",
  oneLineResult: "A family recipe brand rebuilt to work on 40 products and 6 channels.",
  heroMedia: { kind: "image", image: img("harbor-hero", "Abstract orange flow lines, placeholder for the Harbor Lane hero") },
  pillar: ref("pillar-craft"),
  services: [keyedRef("service-identity"), keyedRef("service-video"), keyedRef("service-omni-channel")],
  industry: ref("industry-food"),
  mediaTouched: ["packaging", "print", "social", "web", "motion"],
  timeline: "14 weeks",
  challenge: text(
    "Harbor Lane had grown from one sauce to forty products. Every new line got a new look. On the shelf, the brand had stopped looking like a family.",
  ),
  idea: text(
    "The kitchen table. Every piece of the system starts from the warm, hand-set label on the first jar, then flexes for each medium without losing that hand.",
  ),
  humanAiNotes: text(
    "AI generated hundreds of label layout variations overnight, so we could test the system against all forty products in a week.",
    "People chose the type, set the color rules, and rejected every layout that felt mass-produced.",
  ),
  execution: [
    {
      _type: "imageGrid",
      _key: key(),
      columns: 2,
      caption: "The label system across the range.",
      images: [
        { ...img("harbor-packaging", "Placeholder packaging image"), _key: key() },
        { ...img("harbor-print", "Placeholder print image"), _key: key() },
      ],
    },
    {
      _type: "richTextBlock",
      _key: key(),
      body: [
        heading("h3", "A system, not a style"),
        ...text(
          "We wrote the rules down so the in-house team could design new products themselves. The first new line shipped without us.",
        ),
      ],
    },
    {
      _type: "crossMediaMorph",
      _key: key(),
      heading: "One idea, every medium",
      moments: [
        { _key: key(), medium: "packaging", caption: "The jar", image: img("harbor-packaging", "Placeholder: the idea on packaging") },
        { _key: key(), medium: "print", caption: "The recipe card", image: img("harbor-print", "Placeholder: the idea in print") },
        { _key: key(), medium: "social", caption: "The feed", image: img("harbor-social", "Placeholder: the idea on social") },
        { _key: key(), medium: "web", caption: "The site", image: img("harbor-web", "Placeholder: the idea on the web") },
        { _key: key(), medium: "motion", caption: "The spot", image: img("harbor-motion", "Placeholder: the idea in motion") },
      ],
    },
    {
      _type: "quoteBlock",
      _key: key(),
      quote: "If it doesn't look like it came off grandma's table, it doesn't ship.",
      attribution: "The rule we designed by",
    },
  ],
  results: [
    { _key: key(), value: "40", label: "products on one system" },
    { _key: key(), value: "6", label: "channels launched together" },
    { _key: key(), value: "2 wks", label: "to design a new product line, down from 8" },
  ],
  testimonial: {
    quote: "[Placeholder quote. Replace with a real, approved client quote.]",
    name: "Client Name",
    role: "Title, Harbor Lane Foods",
    approved: true,
  },
  credits: [
    { _key: key(), name: "River Rock Creative", role: "Strategy, identity, packaging, video" },
  ],
  featured: true,
  publishedAt: "2026-11-20T15:00:00.000Z",
  seo: { description: "How River Rock rebuilt a growing food brand to work on 40 products and every channel." },
};

const meridian: SeedDoc = {
  _id: "placeholder-meridian",
  _type: "caseStudy",
  title: "A national association finds one voice",
  slug: slug("national-association-one-voice"),
  // No client name: this one tests the NDA layout.
  oneLineResult: "Twelve chapters, one campaign, and the highest member renewal in a decade.",
  heroMedia: { kind: "image", image: img("meridian-hero", "Abstract blue flow lines, placeholder for the association hero") },
  pillar: ref("pillar-coherence"),
  services: [keyedRef("service-brand-strategy"), keyedRef("service-omni-channel")],
  industry: ref("industry-associations"),
  mediaTouched: ["print", "email", "social", "events"],
  timeline: "10 weeks",
  challenge: text(
    "Twelve regional chapters had each built their own look and message. Members got mixed signals, and renewal letters read like they came from twelve different groups.",
  ),
  idea: text("Stronger together. Every chapter keeps its local story, told inside one shared frame."),
  execution: [
    {
      _type: "imageGrid",
      _key: key(),
      columns: 2,
      images: [
        { ...img("meridian-campaign-1", "Placeholder campaign image"), _key: key() },
        { ...img("meridian-campaign-2", "Placeholder campaign image"), _key: key() },
      ],
    },
    {
      _type: "richTextBlock",
      _key: key(),
      body: text(
        "We gave each chapter a toolkit, not a rulebook: templates for email, events and social, with room for local photos and local voices.",
      ),
    },
  ],
  results: [
    { _key: key(), value: "12", label: "chapters on one campaign" },
    { _key: key(), value: "+18%", label: "member renewals year over year" },
  ],
  credits: [{ _key: key(), name: "River Rock Creative", role: "Strategy and campaign" }],
  featured: false,
  publishedAt: "2026-10-02T15:00:00.000Z",
};

const northfield: SeedDoc = {
  _id: "placeholder-northfield",
  _type: "caseStudy",
  title: "Northfield Analytics: a brand that its AI tools can follow",
  slug: slug("northfield-analytics"),
  client: "Northfield Analytics (placeholder)",
  oneLineResult: "A brand system written for people and AI, cutting content review time in half.",
  heroMedia: { kind: "image", image: img("northfield-hero", "Abstract light lines on dark, placeholder for the Northfield hero") },
  pillar: ref("pillar-systems"),
  services: [keyedRef("service-ai-strategy"), keyedRef("service-automation"), keyedRef("service-web")],
  industry: ref("industry-technology"),
  mediaTouched: ["web", "email", "conversational"],
  timeline: "8 weeks",
  challenge: text(
    "Northfield's marketing team was using AI to write emails, help articles and chatbot replies. Output was fast, and off-brand. Every piece needed heavy edits.",
  ),
  idea: text(
    "Write the brand down for machines too. Voice rules, examples and banned phrases, in a form that both new hires and AI tools can follow.",
  ),
  humanAiNotes: text(
    "AI drafted the first pass of the voice guide from three years of Northfield's best-performing content.",
    "Our writers rewrote it, tested it against real prompts, and decided which rules mattered.",
  ),
  execution: [
    {
      _type: "beforeAfter",
      _key: key(),
      caption: "The help center, before and after.",
      before: img("northfield-before", "Placeholder: the old help center"),
      after: img("northfield-after", "Placeholder: the new help center"),
    },
    {
      _type: "quoteBlock",
      _key: key(),
      quote: "The brand guide finally gets used, because the tools use it too.",
      attribution: "Placeholder attribution",
    },
  ],
  results: [
    { _key: key(), value: "50%", label: "less time reviewing AI drafts" },
    { _key: key(), value: "3", label: "channels on one voice system" },
  ],
  // Testimonial present but not approved: proves unapproved quotes stay hidden.
  testimonial: {
    quote: "[Placeholder quote awaiting approval. Must not appear on the site.]",
    name: "Client Name",
    role: "Title, Northfield Analytics",
    approved: false,
  },
  featured: true,
  publishedAt: "2026-11-05T15:00:00.000Z",
};

export const caseStudies: SeedDoc[] = [harborLane, meridian, northfield];

// ---------- Article ----------

export const articles: SeedDoc[] = [
  {
    _id: "placeholder-article-1",
    _type: "article",
    title: "Your brand guide has a new reader",
    slug: slug("your-brand-guide-has-a-new-reader"),
    excerpt: "AI tools now write a growing share of your content. Here is how to brief them like a new hire.",
    coverImage: img("article-cover", "Abstract orange lines, placeholder article cover"),
    body: [
      ...text("TODO(client): placeholder article. Replace or delete before turning on Insights."),
      heading("h2", "Write for two readers"),
      ...text("Your guidelines were written for designers. Now they need to work for a language model too."),
    ],
    author: ref("team-placeholder-1"),
    publishedAt: "2026-11-25T15:00:00.000Z",
  },
];

// ---------- Site settings ----------

export const siteSettings: SeedDoc = {
  _id: "siteSettings",
  _type: "siteSettings",
  tagline: "Shaped by the current. Positioned to endure.",
  descriptor: "Building brand ecosystems.",
  description:
    "Cross-media branding and design for the AI era. River Rock Creative keeps every expression of your brand coherent, in every channel.",
  nav: [
    { _key: key(), label: "Work", href: "/work" },
    { _key: key(), label: "Services", href: "/services" },
    { _key: key(), label: "Approach", href: "/approach" },
    { _key: key(), label: "About", href: "/about" },
  ],
  ctaLabel: "Start a project",
  // TODO(client): contact email and phone for the footer and contact page.
  location: "Washington, DC area",
  footerNote: "Cross-media branding and design for the AI era.",
  showWork: false,
  showInsights: false,
};

export const allDocuments: SeedDoc[] = [
  siteSettings,
  ...pillars,
  ...services,
  ...industries,
  ...team,
  ...caseStudies,
  ...articles,
];
