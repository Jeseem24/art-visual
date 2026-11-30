import { defineField, defineType } from "sanity";

export const legalPage = defineType({
  name: "legalPage",
  title: "Legal Page",
  type: "document",
  fieldsets: [
    {
      name: "header",
      title: "1. Page Header & Date",
      options: { collapsible: true, collapsed: false },
    },
    {
      name: "content",
      title: "2. Legal Document Body",
      options: { collapsible: true, collapsed: false },
    },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Page Title",
      type: "string",
      description:
        "Display title for the legal page (e.g. 'Privacy Policy' or 'Terms & Conditions').",
      fieldset: "header",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug (URL Path)",
      type: "slug",
      description:
        "Use 'privacy' for /privacy or 'terms' for /terms. Click 'Generate' or enter the exact slug.",
      fieldset: "header",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "badgeText",
      title: "Header Badge Text",
      type: "string",
      description: "Optional pill label shown above the page title (leave empty to hide).",
      fieldset: "header",
    }),
    defineField({
      name: "subtitle",
      title: "Header Subtitle",
      type: "text",
      rows: 2,
      description: "Short introductory summary displayed below the page title.",
      fieldset: "header",
    }),
    defineField({
      name: "lastUpdated",
      title: "Last Updated Date",
      type: "date",
      description: "Date when this legal document was last revised.",
      fieldset: "header",
    }),
    defineField({
      name: "body",
      title: "Legal Content (Portable Text)",
      type: "array",
      fieldset: "content",
      description:
        "Structured rich-text body supporting headings, paragraphs, lists, quotes, and links.",
      of: [
        {
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "Section Heading (H2)", value: "h2" },
            { title: "Subsection Heading (H3)", value: "h3" },
            { title: "Minor Heading (H4)", value: "h4" },
            { title: "Callout / Quote", value: "blockquote" },
          ],
          lists: [
            { title: "Bullet List", value: "bullet" },
            { title: "Numbered List", value: "number" },
          ],
          marks: {
            decorators: [
              { title: "Bold", value: "strong" },
              { title: "Italic", value: "em" },
              { title: "Underline", value: "underline" },
            ],
            annotations: [
              {
                name: "link",
                type: "object",
                title: "Link",
                fields: [
                  defineField({
                    name: "href",
                    type: "url",
                    title: "URL",
                    description:
                      "Supports https://, http://, mailto:, tel:, or relative paths (/contact).",
                    validation: (Rule) =>
                      Rule.uri({
                        allowRelative: true,
                        scheme: ["http", "https", "mailto", "tel"],
                      }),
                  }),
                ],
              },
            ],
          },
        },
      ],
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: "title",
      slug: "slug.current",
      lastUpdated: "lastUpdated",
    },
    prepare({ title, slug, lastUpdated }) {
      const pathLabel = slug ? `/${slug}` : "No slug";
      const dateLabel = lastUpdated ? ` • Updated ${lastUpdated}` : "";
      return {
        title: title || "Untitled Legal Page",
        subtitle: `${pathLabel}${dateLabel}`,
      };
    },
  },
});
