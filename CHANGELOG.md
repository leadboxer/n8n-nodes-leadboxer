# Changelog

## 0.2.0 (2026-12-01)

- New **Person** resource with three operations: Email Lookup, Find People by Persona and Get Work Email.
- The node now calls the LeadBoxer API at `https://api.leadboxer.com/v1`, so keys from https://signup.leadboxer.com and the LeadBoxer app work, and lookups use LeadBoxer credits.
- The credential test calls the free credit balance endpoint instead of an IP lookup.
- Releases are published to npm from GitHub Actions with a provenance statement.
- The repository now contains the node icon shipped in 0.1.1.

## 0.1.1 (2025-11-19)

- Domain lookup and IP address lookup.
