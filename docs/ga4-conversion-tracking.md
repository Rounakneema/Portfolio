# GA4 conversion tracking

- `generate_lead`: confirmed freelance inquiry via the contact form only; existing key event. Form provider acceptance does not prove inbox placement.
- `project_interest_submit`: confirmed project-interest signup, not an inquiry or key event.
- `hiring_email_click`, `freelance_contact_click`, `contact_click`, `whatsapp_click`, and `consultation_click`: intent only, not confirmed leads or bookings.
- `resume_download`, `open_source_pr_click`, `github_click`, `linkedin_click`, and `case_study_view`: engagement signals. A click does not prove file download.

The custom click tracker does not send destination URLs, arbitrary element labels, IDs or text. No GA4 Admin settings are modified by this change. Register `service` and `lead_type` as event-scoped custom dimensions in GA4 to report on them. Audit GA4 enhanced measurement separately, since automatic tracking is configured independently from this code.
