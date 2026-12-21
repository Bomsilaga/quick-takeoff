// This is the policy for the preview, which validates uploads in memory only.
// Replace these statements only when reviewed, private intake is actually enabled.
export const previewRetention = {
  heading: "File retention",
  notice: "Your details and drawings are emailed straight to our inbox and only used to prepare your quote.",
  faq: "Your form details and drawings are emailed to our business inbox and used only to prepare your quote. We don’t share them or use them for marketing.",
  confirmation: "Preview check passed. No enquiry was sent and your plans were not saved.",
} as const;
