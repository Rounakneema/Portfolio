# Freelance inquiry delivery
The website treats a positive FormSubmit response as successful submission, not proof that Gmail delivered it to the inbox. Keep the direct email link visible even when the service is healthy.

## Check current delivery
1. In the receiving Gmail account, open the already received QA message from Spam. Check its exact sender and authentication details under **Show original**. Do not forward headers containing addresses or message IDs.
2. Mark the verified message **Not spam**. If needed, create a filter for that exact authenticated sender and the `Freelance inquiry:` subject prefix; enable **Never send it to Spam** only for the narrow match. Do not allowlist the provider's entire domain.
3. For an authorized follow-up check, use a unique QA subject and record whether it reached Inbox, Spam, or neither. Test inquiries do not count as sales leads.

## Before switching providers
Use a server-side endpoint that validates and limits submissions, stores the inquiry in a private lead store, and sends notifications through a provider from a verified sending subdomain. Use the visitor address only as Reply-To, never as From. Keep the existing recipient and fallback unless the site owner approves a change. Configure the provider's SPF/DKIM records and verify DMARC alignment without replacing unrelated mail DNS records. Test failures as well as inbox placement before removing the current provider. Never put provider credentials in client code or Git.

- [Gmail: Manage spam](https://support.google.com/mail/answer/16457426)
- [Gmail: Sender guidelines](https://support.google.com/mail/answer/81126)
