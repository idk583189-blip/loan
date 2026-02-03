## Security & Compliance Checklist (Local Dev -> Prod)

- Use HTTPS/TLS in production (HSTS) ✅
- Store secrets in a secret manager; do not commit `.env` ✅
- Enable DB encryption at rest (managed DB) ✅
- Hash admin passwords with bcrypt (seed script uses bcrypt) ✅
- Use CSP and secure headers (Helmet added) ✅
- Validate & sanitize inputs server-side (Joi) ✅
- Maintain Privacy Policy & ECOA disclosure pages on site ✅
- Add rate limiting and WAF in production ✅
- Daily backups and point-in-time restore for DB ✅
- Email provider with DKIM/SPF (MailHog only for dev) ✅

> For launch: get a lawyer-reviewed privacy policy and ECOA disclosure tailored to your product and state operations.
