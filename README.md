# MedTech 360 Hub

A public, static MedTech intelligence prototype. The research content is imported from [MedTech-360](https://github.com/AtanuBarik/MedTech-360/tree/68c0870f28d35daaf12ceff0b545763d8779115e); the role-aware workspace design is adapted from [Quest Intelligence 360](https://github.com/AtanuBarik/quest-intelligence-360/tree/00a187dd1aa3cc8563a4686a44a5ac9b008bdfa1).

## Experience
- Demo login → five MedTech business roles → six therapy domains → Hub Owner, Contributor, Viewer.
- MY HUB, role-priority shortcuts, Insights Engine, Decisions & Opportunities, Control Center, Industry Overview, complete Competitive Intelligence and Primary Market Research modules, Project Tracker, Reports & Deliverables, Knowledge Repository, Methodology & Audit.
- Navy/teal visual system with 14–16px minimum normal-text styles, responsive navigation, focus states, reduced-motion transitions, session context, search, filtered evidence and CSV downloads.
- Original 23 data files are imported unchanged, including public-source refresh cutoff 2026-12-03 and its original timestamp. Historical metrics retain their reference periods. This is a snapshot import, not a new internet research refresh.
- Original CI/PMR renderers are retained. The Insights Engine is local deterministic keyword retrieval, not a live LLM or RAG backend. Public records are separated from analyst synthesis and synthetic PMR. The demo PMR reports, project counts, quotes and samples are not actual client research.

## Run
Open the published [Hub](https://atanubarik.github.io/MedTech-360-Hub/) or serve locally using `python -m http.server 8000`. Demo login is displayed on the login page; SSO is simulated. Do not enter real credentials, confidential files, or client information. Viewer controls are browser-side only; real authentication, authorization, secure ingestion, integrations, collaboration, notifications and audit require a governed backend. Quest client data and its credentials are not copied.

## Deployment
The existing GitHub Pages workflow publishes main. Research data and UI assets are self-contained in this repository, not fetched from the reference repositories at runtime. See Methodology & Audit for source lineage. The Hub uses the original source research timestamp rather than falsely reporting the import as an independent data refresh.

## Workspace layout update
- Drag the desktop splitter or focus it and use arrow keys to resize both panes; double-click resets width. Collapse to an icon rail or widen navigation. Full/Comfortable content width is independently selectable. Preferences persist locally.
- Overall content is a session toggle. Executive Leadership retains the full module set; specialist roles receive curated module menus. Overall mode exposes every module and all five decision lenses within the selected domain. This is relevance, not authorization.
- Primary navigation, role cards and therapy cards use inline SVG icons; domain selection is direct. Market, CI and PMR charts share the navy/teal/blue visual system. Core data files remain unchanged.
- Dedicated sections own their information: MY HUB links to modules, Insights Engine owns retrieval, News & Alerts owns the feed, Control Center owns follow-up actions, Project Tracker owns status, Reports owns completed output metadata, Knowledge Repository owns source discovery. Evidence references may recur where needed for traceability.
- User-facing wording uses illustrative/synthetic data and simulated access labels; the public site's authentication and backend limitations remain explicit. The sample login email is workspace@evalueserve.com; password is MedTech360.

## Public-source research supplement — 4 December 2026

The additive data-public-research-20261204.js layer contains six domain reviews, 30 business-function decision lenses, 60 CI/PMR module analyses, 12 reported financial series (58 observations), six interim disclosures and 18 contextual facts. Eleven series span FY2021–25; one immunodiagnostics business series spans FY2023–25 where comparable earlier observations were not verified. The source-linked historical benchmark view, CSV export, evidence search, role lenses, proposed study designs and source register use the same data. Company financials are not industry market shares; no 2026 full-year value is inferred. Original inherited data files are retained; selected public sources were reviewed, not every legacy claim. Primary research proposals are not actual interviews or survey results.

## Quest-inspired interaction update — 4 December 2026
- Uses the green/lime/blue palette and Arial typeface from the Quest Intelligence 360 reference design.
- Left-side onboarding steps, direct context editing, named-user loading sequence, overall scope selection during role setup only. Access is browser-side, not production authentication.
- Responsive/aspect-oriented content widths, draggable table columns and sampled row handles; charts have size controls where data can be extracted, source-aware detail and nested panels. No artificial padding of missing information.
- 36 clearly synthetic qualitative scenarios across six domains; 10 organizer-linked conference updates and milestone timelines. Synthetic PMR and social metrics are not real fieldwork or actual listening results.
- Select visible tiles for browser Save as PDF, native editable XLSX/PPTX, or CSV. PPTX is a summary with editable text and simple bar graphics, not a pixel-perfect tile screenshot. PDF uses print preview; original evidence links and chart data are retained where available.
- Weekly refresh is scheduled Monday 00:00 UTC through the existing MedTech 360 research task, expanded to cover the Hub. The timestamp in data-hub-refresh-meta.js must reflect actual material research updates, not a UI render or deployment.

## Content governance — browser-local workflow

- Hub Owners use **Manage content** to select the current page, section, tile, chart, table or narrative text field. Change visibility, text, width and minimum height, save dragged table dimensions or chart size, and attach an approved note. A separate audience step is required: **Myself only**, **All access types**, **Contributors only**, **Viewers only**. Each revision is reversible. The original research files are not edited.
- Contributors use **Request change** for a proposed text, layout, visibility or note modification. Requests remain pending until a Hub Owner reviews them, rejects them with a reason, or approves them and selects an audience. Viewers have no content editor, request, table resizing or chart sizing controls; personal reading layout and filters remain available. Owners can hide pages (including CI/PMR child workstreams) or individual components. Existing role relevance still applies. Hidden DOM content is excluded from tile/export clones; matching indexed titles and restricted-route records are suppressed where tagged.
- Revisions, requests and audit events persist in browser localStorage under a versioned key. Named profiles use the entered display name, not verified identities. Same-origin tabs share this store. **No changes or requests synchronize across devices or browser profiles. Access-mode selection and DOM hiding are not real authorization. Anyone can retrieve the published static data. Do not enter confidential material.**
- Content IDs derive from domain, route, selected company, original component heading, ancestor and occurrence; text edits require the original text to match. Changes that no longer match after a data refresh stay in the audit register, rather than being applied to unrelated content. A layout height is a minimum to preserve readability. Table dimensions are reapplied only to matching headers/rows.
- Production implementation requires authenticated named accounts, server-controlled role and team assignments, stable server-side content IDs and field-level versioning, a shared database for content policies and requests, server-enforced authorization before retrieval/export, and a durable audit log. See `docs/governance-backend-contract.md` for the deployment boundary and API contract.

## Specialized primary market research (December 4, 2026)
Eight new research modules supplement the three existing workstreams, giving 11 PMR pages. The six domains each have three unique fictional case profiles for every specialized study (144 cases, 72 generated CSAT/NPS ratings). CSAT is top-two-box; NPS is promoter share minus detractor share. Qualitative maps represent scenarios, not measured conversion, preference utilities, willingness to pay or validated use errors. Method sources are separate from fictional evidence. The directory and role-specific navigation respect the existing team allocation and local governance. Component IDs for specialized PMR are stable across filters. Indexed synthetic evidence is searchable only in appropriate evidence layers. Visual design references the Quest PMR portfolio and survey analytics components, not Quest's project data.
