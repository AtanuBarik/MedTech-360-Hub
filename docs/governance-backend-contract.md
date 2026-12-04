# Shared governance service contract (not deployed)

The GitHub Pages frontend uses a browser-local model for workflow demonstration. It cannot securely enforce access control or synchronize revisions across users. Do not expose an owner API token, GitHub write token, service-account key or shared credential in frontend assets.

## Required deployment architecture

1. An identity provider (enterprise SSO/OIDC) issues verified sessions. The service derives user ID, tenant, Hub Owner/Contributor/Viewer access role, allowed teams and domains from verified claims and administrator assignments. Do not trust a browser-selected role or display name.
2. A private shared datastore stores stable content IDs, content revisions, scope policies, requests, ownership and append-only audit events. Store the actual content outside the public static bundle if it needs confidentiality. Any tenant identifier and role assignment is checked server-side.
3. Host an authenticated API and frontend. Every list/detail/search/chart/export endpoint resolves the user's effective policy and omits disallowed components and their underlying data before transmission. Keep role/team allocations as an intersection with owner visibility rules. Signed URLs for protected attachments are issued only after authorization.

## Suggested API endpoints

- GET /me — verified user identity, team/domain allocations and access mode.
- GET /domains/{domain}/pages/{pageId} — effective content tree with stable component IDs, version, field IDs, data sources and access-aware chart/table records.
- GET /governance/changes — owner-only published revisions and audit.
- POST /governance/changes — owner-only {targetId, expectedVersion, patch, audience: self|all|contributor|viewer}; validate audience and scope using the verified actor, not submitted user ID. Persist atomically with audit.
- POST /governance/changes/{id}/revoke — owner-only, audited undo; recompute effective revisions.
- POST /governance/requests — contributor-only {targetId, expectedVersion, proposedPatch, reason}; validate access to target; status Pending.
- GET /governance/requests — owner: tenant queue; contributor: own requests only; viewer: deny.
- POST /governance/requests/{id}/review — owner-only {decision, audience, reviewedPatch, comment, expectedVersion}. Approval writes the revision and changes request status in one transaction. Rejection requires a reason. Conflicts return 409; do not silently overwrite a newer source version.
- GET /search and POST /export — authorization is enforced by the API for every underlying data record and component, including related and drill-down records. Never rely on CSS hiding or client filters.

## Policy semantics

Audience self means the authenticated approving owner's immutable ID; all means all assigned users in the tenant; contributor/viewer mean that access type within the tenant. It does not expand team/domain entitlement. Changes are merged by revision, field by field; a child cannot override a restricted parent. Source evidence classification and underlying data lineage remain immutable; editorial changes are versioned. All mutations require a verified role and audit event. Configure retention, encryption, tenant isolation, backups, concurrency controls, CSRF protections, CSP, and access review before production rollout.

The existing local model and UI provide a functional browser-only workflow. Implementing this contract and deploying an identity provider plus persistent datastore are prerequisites for shared cross-device behavior and genuine authorization; neither is provisioned by this repository.
