# Security Policy

## Supported content

Security reports are accepted for the current `main` branch and for active
release-candidate branches.

## Reporting

Do not disclose secrets, credentials, private endpoints, customer data, or
unpublished vulnerabilities in a public issue.

Use GitHub private vulnerability reporting when available. If the concern is a
governance or document-integrity issue that contains no sensitive information,
use the governance-decision issue form.

## Repository controls

- Secrets and live operational databases are prohibited.
- GitHub Actions receive read-only repository contents unless a workflow
  explicitly documents and justifies a narrower write permission.
- Third-party Actions must be reviewed before adoption.
- Binary document changes require provenance and validation evidence.

