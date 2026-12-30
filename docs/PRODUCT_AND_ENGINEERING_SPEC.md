# Iran Urban Atlas — Product & Engineering Specification

## Product identity
Iran Urban Atlas (اطلس شهری ایران) is an independent, evidence-led spatial knowledge platform operated by Iran Future Lab. It connects city profiles, urban projects, challenges, indicators, research, datasets and source documents. It is not a property listing service, generic social network, discussion forum or replacement for ARCH.WORLD.

## Product principles
1. Every published fact must have a traceable source, publication/access date, spatial scale, unit and methodology where relevant.
2. Distinguish editorially checked, scientifically peer-reviewed and unreviewed content. Never collapse these into one generic verified badge.
3. Preserve provenance and revision history. A correction creates a new audit/review event; it does not silently overwrite published research.
4. Keep public discovery open. Require authenticated roles for submissions, editorial work and scientific review.
5. Label fixture/demo records and synthetic indicator values prominently; never present them as Iranian urban statistics.
6. Use city and province IDs as canonical entities. Names/slugs are labels, not database keys.

## Information architecture
- Explore: national map, city search, thematic filters, map legend and result list.
- City dossier: overview, geography, profile status, indicators, projects, issues, research, datasets and source register.
- Indicators: definitions, units, spatial scale, periods, sources, methodology and downloadable observations.
- Compare: select 2+ cities; compare only indicators with compatible definitions, units, periods and spatial scale. Show missingness and source quality.
- Projects: location, topic, lifecycle status, timeline, implementing/partner organizations, images, before/after evidence and source documents.
- Urban issues: city, topic, geography, evidence, severity, date and status; avoid unsupported claims.
- Research library: reports, papers, maps, datasets and media with authorship, abstract, license, DOI/URL and city/topic links.
- Contribute: researcher and organization profiles, submission wizard, attachments and submission tracking.
- Secretariat: queue, completeness checks, assignment, conflict-of-interest declaration, review decisions, revision requests and publication.
- Admin: users/roles, topics, controlled vocabularies, source registry, audit trail and system health.

## Editorial and scientific workflow
submitted -> editorial_review -> scientific_review (when required) -> approved -> published
Alternative transitions: revision_requested, rejected, archived.
- Editorial screening checks completeness, source rights, metadata, duplication, geographic scope and sensitive data.
- Scientific review checks method, evidence, reproducibility, interpretation and limitations.
- A content item must display its actual review state and date.
- Store reviewer, stage, decision, comments, criteria and timestamps as immutable review events.
- Editors cannot silently change reviewer decisions. Admin actions are audited.

## Core entities and relationships
- Province 1:N City
- City 1:N Project, Issue, IndicatorObservation and optional ResearchItem
- Topic 1:N child topics; topic N:M content
- IndicatorDefinition 1:N IndicatorObservation
- Source 1:N observations/content provenance
- User N:M Organization via OrganizationMember
- Submission 1:N ReviewEvent
- Asset N:M content through ContentAsset
- AuditEvent records privileged state changes

## Data contract for every indicator
code, name, definition, unit, calculation_method, spatial_scale, period_start/end, value, source, status, limitations.
Comparisons must refuse incompatible units/scales/periods rather than manufacture a score. A missing value is not zero.

## Technical architecture
- Current web service: Node.js HTTP server, static frontend and Leaflet map.
- Target backend: Node.js API with PostgreSQL; parameterized SQL only.
- Target geospatial phase: PostGIS for geometry, spatial indexing and boundary overlays after data licensing and DB plan are settled.
- File storage: object storage with checksum, MIME validation, size limits and license metadata; do not store large files as database blobs.
- Auth: managed OIDC provider; never store raw passwords. Role-based authorization on every write route.
- Security: server-side validation, upload scanning, rate limiting, CSRF protection where cookie sessions are used, security headers, backups and audit events.
- Observability: health endpoint, structured logs, deployment checks, error tracking and database migration version table.

## Release boundaries
### Current interactive prototype
Search, map markers, city cards, synthetic comparison fixtures, sample catalogue filtering/CSV export, sample project filters and a local contribution draft/copy action. These client-side interactions do not persist shared data.
### Next production increment
Configure secure DB connectivity, apply SQL migration, build authenticated APIs, replace fixtures with database queries, add admin/review screens and automated tests. Only then call submissions persistent or the platform production-ready.
### Data rollout
All 31 provinces and the national city index can be represented from launch; rich city dossiers should be published in staged, source-verified cohorts. The current six-city sample is not a complete national dataset.

## Reference patterns studied
- UN-Habitat Urban Observatory: stakeholder network, data, dissemination platform, support system and decision-support interface.
- Urban Analyst: city summary, compare, map and transformation views.
- Atlas of Urban Expansion: city data, maps, metrics, historical data, GIS downloads and methodology.
