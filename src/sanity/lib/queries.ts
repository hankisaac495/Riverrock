/**
 * GROQ queries. `defineQuery` lets `npm run typegen` generate a result type
 * for each one (see src/sanity/types.ts).
 *
 * Visibility rule for dated content: published (a slug exists) and the
 * publish date has passed. A future date = scheduled.
 */
import { defineQuery } from "next-sanity";

// ---------- Fragments ----------

const image = /* groq */ `
  _type,
  alt,
  decorative,
  crop,
  hotspot,
  asset->{ _id, url, metadata { lqip, dimensions { width, height, aspectRatio } } }
`;

const video = /* groq */ `
  url,
  loop,
  caption,
  poster { ${image} }
`;

const ref = /* groq */ `{ _id, name, "slug": slug.current }`;

const caseStudyCard = /* groq */ `
  _id,
  title,
  "slug": slug.current,
  client,
  oneLineResult,
  featured,
  publishedAt,
  mediaTouched,
  "heroImage": select(
    heroMedia.kind == "video" => heroMedia.video.poster { ${image} },
    heroMedia.image { ${image} }
  ),
  pillar->${ref},
  industry->${ref},
  "services": services[]->${ref}
`;

const seo = /* groq */ `seo { title, description, shareImage { ${image} } }`;

// ---------- Site settings ----------

export const settingsQuery = defineQuery(`
  *[_type == "siteSettings" && _id == "siteSettings"][0] {
    tagline,
    descriptor,
    description,
    nav[] { _key, label, href },
    ctaLabel,
    contactEmail,
    phone,
    location,
    footerNote,
    social[] { _key, label, url },
    showWork,
    showInsights,
    ${seo}
  }
`);

// ---------- Home ----------

export const homeQuery = defineQuery(`{
  "featured": *[
    _type == "caseStudy" && defined(slug.current) && publishedAt <= now() && featured == true
  ] | order(publishedAt desc) [0...6] { ${caseStudyCard} },
  "pillars": *[_type == "pillar"] | order(order asc) {
    _id, name, "slug": slug.current, claim, description
  }
}`);

// ---------- Work index ----------

/**
 * All visible case studies, newest first. Every filter param is optional:
 * pass null to skip it. Values are slugs (pillar, service, industry) or a
 * media value (e.g. "packaging").
 */
export const caseStudiesQuery = defineQuery(`
  *[
    _type == "caseStudy" && defined(slug.current) && publishedAt <= now()
    && ($pillar == null || pillar->slug.current == $pillar)
    && ($service == null || $service in services[]->slug.current)
    && ($industry == null || industry->slug.current == $industry)
    && ($medium == null || $medium in mediaTouched)
  ] | order(publishedAt desc) { ${caseStudyCard} }
`);

/** Options for the work index filters: only values that at least one visible case study uses. */
export const workFiltersQuery = defineQuery(`{
  "pillars": *[_type == "pillar" && count(*[
    _type == "caseStudy" && defined(slug.current) && publishedAt <= now() && references(^._id)
  ]) > 0] | order(order asc) ${ref},
  "services": *[_type == "service" && count(*[
    _type == "caseStudy" && defined(slug.current) && publishedAt <= now() && references(^._id)
  ]) > 0] | order(name asc) ${ref},
  "industries": *[_type == "industry" && count(*[
    _type == "caseStudy" && defined(slug.current) && publishedAt <= now() && references(^._id)
  ]) > 0] | order(name asc) ${ref},
  "media": array::unique(*[
    _type == "caseStudy" && defined(slug.current) && publishedAt <= now()
  ].mediaTouched[])
}`);

// ---------- Case study ----------

export const caseStudyQuery = defineQuery(`
  *[_type == "caseStudy" && slug.current == $slug && publishedAt <= now()][0] {
    ${caseStudyCard},
    "heroMedia": heroMedia {
      kind,
      image { ${image} },
      video { ${video} }
    },
    timeline,
    challenge,
    idea,
    humanAiNotes,
    execution[] {
      _key,
      _type,
      _type == "imageGrid" => { columns, caption, images[] { _key, ${image} } },
      _type == "videoBlock" => { video { ${video} } },
      _type == "beforeAfter" => { caption, before { ${image} }, after { ${image} } },
      _type == "quoteBlock" => { quote, attribution },
      _type == "crossMediaMorph" => {
        heading,
        moments[] { _key, medium, caption, image { ${image} } }
      },
      _type == "richTextBlock" => { body }
    },
    results[] { _key, value, label },
    "testimonial": select(
      testimonial.approved == true && defined(testimonial.quote) => testimonial { quote, name, role },
      null
    ),
    credits[] { _key, name, role },
    "related": select(
      count(relatedWork) > 0 => relatedWork[]->[
        defined(slug.current) && publishedAt <= now()
      ] { ${caseStudyCard} },
      // No hand-picked related work: rank other work by shared pillar,
      // industry and services, then fill up with the newest.
      *[
        _type == "caseStudy" && _id != ^._id && defined(slug.current) && publishedAt <= now()
      ] | score(
        pillar._ref == ^.pillar._ref,
        industry._ref == ^.industry._ref,
        references(^.services[]._ref)
      ) | order(_score desc, publishedAt desc) [0...3] { ${caseStudyCard} }
    ),
    ${seo}
  }
`);

export const caseStudySlugsQuery = defineQuery(`
  *[_type == "caseStudy" && defined(slug.current) && publishedAt <= now()].slug.current
`);

// ---------- Services ----------

export const servicesPageQuery = defineQuery(`
  *[_type == "pillar"] | order(order asc) {
    _id,
    name,
    "slug": slug.current,
    claim,
    description,
    "services": *[_type == "service" && pillar._ref == ^._id] | order(order asc, name asc) {
      _id, name, "slug": slug.current, description
    },
    "work": *[
      _type == "caseStudy" && defined(slug.current) && publishedAt <= now() && pillar._ref == ^._id
    ] | order(publishedAt desc) [0...3] { ${caseStudyCard} }
  }
`);

/** The 7 services, for the contact form's "services of interest". */
export const serviceOptionsQuery = defineQuery(`
  *[_type == "service"] | order(pillar->order asc, order asc) { _id, name, "slug": slug.current }
`);

// ---------- About ----------

export const teamQuery = defineQuery(`
  *[_type == "teamMember"] | order(order asc, name asc) {
    _id, name, role, bio, photo { ${image} }
  }
`);

// ---------- Insights ----------

export const articlesQuery = defineQuery(`
  *[_type == "article" && defined(slug.current) && publishedAt <= now()] | order(publishedAt desc) {
    _id, title, "slug": slug.current, excerpt, publishedAt,
    coverImage { ${image} },
    author->{ name, role }
  }
`);

export const articleQuery = defineQuery(`
  *[_type == "article" && slug.current == $slug && publishedAt <= now()][0] {
    _id, title, "slug": slug.current, excerpt, publishedAt,
    coverImage { ${image} },
    body[] {
      ...,
      _type == "figure" => { _key, caption, ${image} }
    },
    author->{ name, role, photo { ${image} } },
    ${seo}
  }
`);

export const articleSlugsQuery = defineQuery(`
  *[_type == "article" && defined(slug.current) && publishedAt <= now()].slug.current
`);

// ---------- Sitemap ----------

export const sitemapQuery = defineQuery(`{
  "caseStudies": *[_type == "caseStudy" && defined(slug.current) && publishedAt <= now()] {
    "slug": slug.current, _updatedAt
  },
  "articles": *[_type == "article" && defined(slug.current) && publishedAt <= now()] {
    "slug": slug.current, _updatedAt
  }
}`);
