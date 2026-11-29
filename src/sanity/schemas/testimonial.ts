import { defineArrayMember, defineField, defineType } from "sanity";

export const testimonial = defineType({
  name: "testimonial",
  title: "Patient experience",
  type: "document",
  description: "Only publish experiences shared with the person's permission. Remove names, diagnoses, medicines and anything else that could identify them.",
  fields: [
    defineField({
      name: "quote",
      title: "Short quote",
      description: "One to three sentences, shown on cards. Keep the person's own words.",
      type: "text",
      rows: 3,
      validation: (r) => r.required().max(320),
    }),
    defineField({ name: "attribution", title: "Who is speaking", description: "Anonymous, e.g. \"Patient\", \"Parent of a patient\", \"Family member\".", type: "string", validation: (r) => r.required() }),
    defineField({ name: "context", title: "Area of care (optional)", description: "e.g. \"Addiction recovery\", \"Adult psychiatry\".", type: "string" }),
    defineField({
      name: "full",
      title: "Full account (optional)",
      description: "The longer version for the Patient experiences page. One box per paragraph.",
      type: "array",
      of: [defineArrayMember({ type: "text", rows: 4 })],
    }),
    defineField({ name: "showOnHome", title: "Show on the homepage", description: "Up to four are shown on the homepage.", type: "boolean", initialValue: false }),
    defineField({ name: "order", title: "Position", description: "1 appears first.", type: "number" }),
  ],
  orderings: [{ title: "Position", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "quote", subtitle: "attribution" } },
});
