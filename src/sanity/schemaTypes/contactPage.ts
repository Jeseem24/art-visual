import { defineField, defineType } from "sanity";
import { seoFieldset, definePageSeoFields } from "./seoFields";

export const contactPage = defineType({
  name: "contactPage",
  title: "Contact Page",
  type: "document",
  fieldsets: [
    seoFieldset,
    { name: "hero", title: "Hero Section", options: { collapsible: true, collapsed: false } },
    { name: "inquiry", title: "Inquiry & Form Settings", options: { collapsible: true, collapsed: true } },
  ],
  fields: [
    ...definePageSeoFields("Contact Page"),

    // --- HERO SECTION ---
    defineField({
      name: "heroHeadlineLine1Prefix",
      title: "Hero Headline Line 1 Prefix",
      type: "string",
      fieldset: "hero",
      initialValue: "Let's Create",
    }),
    defineField({
      name: "heroHeadlineLine1Highlight",
      title: "Hero Headline Line 1 Highlight",
      type: "string",
      fieldset: "hero",
      initialValue: "Something",
    }),
    defineField({
      name: "heroHeadlineLine2",
      title: "Hero Headline Line 2",
      type: "string",
      fieldset: "hero",
      initialValue: "Extraordinary.",
    }),
    defineField({
      name: "heroSubtitle",
      title: "Hero Subtitle",
      type: "text",
      rows: 2,
      fieldset: "hero",
      initialValue:
        "Have a creative idea or a project in mind? We'd love to hear from you. Let's connect and bring your vision to life through powerful visual storytelling.",
    }),

    // --- INQUIRY SECTION ---
    defineField({
      name: "inquiryBadge",
      title: "Inquiry Badge Text",
      type: "string",
      fieldset: "inquiry",
      initialValue: "Get in Touch",
    }),
    defineField({
      name: "inquiryHeadline",
      title: "Inquiry Headline",
      type: "string",
      fieldset: "inquiry",
      initialValue: "we’re always excited to collaborate.",
    }),
    defineField({
      name: "formTitle",
      title: "Form Title",
      type: "string",
      fieldset: "inquiry",
      initialValue: "Send us a message",
    }),
    defineField({
      name: "submitButtonLabel",
      title: "Submit Button Label",
      type: "string",
      fieldset: "inquiry",
      initialValue: "send your inquiry",
    }),
    defineField({
      name: "serviceOptions",
      title: "Service Inquiry Dropdown Options",
      type: "array",
      fieldset: "inquiry",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "value", title: "Option Value (ID)", type: "string" }),
            defineField({ name: "label", title: "Display Label", type: "string" }),
          ],
        },
      ],
      initialValue: [
        { value: "commercial-ads", label: "Commercial & Brand Films" },
        { value: "corporate-video", label: "Corporate Video Production" },
        { value: "social-media-reels", label: "Social Media & Reels" },
        { value: "event-coverage", label: "Event Coverage & Aftermovies" },
        { value: "post-production", label: "Post-Production & Color Grading" },
        { value: "other", label: "Other" },
      ],
    }),

  ],
  preview: {
    prepare() {
      return {
        title: "Contact Page",
        subtitle: "Hero, Inquiry Form, Service Options & Contact Info",
      };
    },
  },
});
