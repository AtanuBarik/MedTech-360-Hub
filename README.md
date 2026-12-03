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
