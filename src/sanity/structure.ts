import type { StructureResolver } from "sanity/structure";
import { CaseIcon } from "@sanity/icons/Case";
import { CogIcon } from "@sanity/icons/Cog";
import { DocumentTextIcon } from "@sanity/icons/DocumentText";
import { TagsIcon } from "@sanity/icons/Tags";
import { UserIcon } from "@sanity/icons/User";

/**
 * Studio sidebar: Case studies first (the heart of the site), then the
 * taxonomy grouped together, then people, articles and the settings singleton.
 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("River Rock Creative")
    .items([
      S.documentTypeListItem("caseStudy").title("Case studies").icon(CaseIcon),
      S.divider(),
      S.listItem()
        .title("Pillars, services & industries")
        .icon(TagsIcon)
        .child(
          S.list()
            .title("Taxonomy")
            .items([
              S.documentTypeListItem("pillar").title("Pillars"),
              S.documentTypeListItem("service").title("Services"),
              S.documentTypeListItem("industry").title("Industries"),
            ]),
        ),
      S.documentTypeListItem("teamMember").title("Team").icon(UserIcon),
      S.documentTypeListItem("article").title("Insights articles").icon(DocumentTextIcon),
      S.divider(),
      S.listItem()
        .title("Site settings")
        .id("siteSettings")
        .icon(CogIcon)
        .child(S.document().schemaType("siteSettings").documentId("siteSettings").title("Site settings")),
    ]);
