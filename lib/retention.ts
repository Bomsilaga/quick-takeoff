import { site } from "./site";

// This is the policy for the preview, which validates uploads in memory only.
// Replace these statements only when reviewed, private intake is actually enabled.
export const previewRetention = {
  heading: "File retention",
  notice: "Use sample plans only. The preview checks your plans and form details without saving them or sending an enquiry.",
  faq: `${site.name} (${site.abnLabel}) processes sample plans and form details only to check the preview. The quote form does not retain or email them, and does not create an enquiry. Please don’t upload customer drawings or private rate cards. A separate policy will explain how live enquiries are handled before they open.`,
  confirmation: "Preview check passed. No enquiry was sent and your plans were not saved.",
};
