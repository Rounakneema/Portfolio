# GA4 conversion tracking

Property: rounak (547512068); measurement ID G-9VE98GTMDY.

## Event semantics

- generate_lead: confirmed freelance contact form or project intake response only; existing GA4 key event.
- recruiter_contact_click, freelance_contact_click: explicit email CTA intent, not confirmed leads.
- contact_click, whatsapp_click, consultation_click: contact or booking intent, not confirmed inquiries or bookings.
- resume_download: resume PDF link click, not proof of a completed download.
- github_click, linkedin_click: profile or repository navigation.
- qualify_lead, close_convert_lead: existing GA4 key events, not emitted by this change; record only when actual qualification or close is verified.
- purchase: existing GA4 key event, unchanged.

## GA4 Admin

Register event-scoped custom dimensions with event parameters lead_type, service, project_slug and contact_method. Keep generate_lead as a key event. Consider recruiter_contact_click and resume_download as separate micro-conversions; do not combine their counts with confirmed leads. Review the existing default generate_lead value of 1 USD before using monetary reporting. No GA4 admin changes are performed by this PR.

## Verification after deployment

Use Tag Assistant / DebugView and Realtime on the canonical production domain. Preview hosts are intentionally excluded from the new custom tracking. Check that each annotated CTA emits one intended event; use an authorized test inquiry to verify success and failure responses. Verify failed intake does not show success or emit generate_lead. Verify email bodies, addresses, query strings and WhatsApp numbers are absent from custom click-event parameters. Audit enhanced-measurement outbound clicks and automatic page location separately for possible sensitive URLs; disable or sanitize as appropriate. Confirm event reports and registered dimensions after processing. Do not send actual customer personal details into Analytics.

No build or live GA4 validation was executed when preparing this branch.
