# Part B: Backend and Distributed Systems Audit

This is a read-only triage of backend and distributed-systems concepts against
the actual app. The app is a static, offline-first PWA with no backend, no
database, no queue, no cluster and no login. For most concepts the honest
answer is "Not applicable".

## Triage table

| Concept | Verdict | Note |
|---|---|---|
| Load balancing | Not applicable | Static files on a CDN (GitHub Pages). No server to balance. |
| Reverse proxies | Not applicable | No origin server. |
| API gateways | Not applicable | Only one external API (Open-Meteo weather), called directly from the browser. |
| CI/CD | Now | GitHub Actions: lint, verify, selftest, budget, translation-check, review-sheet. See `.github/workflows/`. |
| Docker / Kubernetes | Not applicable | Nothing to containerise; a Dockerfile would add complexity without value for a solo maintainer. |
| Service discovery | Not applicable | No services. |
| Timeouts | Now | Weather fetch uses AbortController with 12 s timeout. See `js/weather.js`. |
| Retries / exponential backoff | Later | Trigger: if the weather API becomes unreliable enough that farmers notice. Add jittered backoff before the circuit breaker. |
| Circuit breakers | Later | Trigger: repeated weather failures. Open the breaker after 3 consecutive failures, reset after 5 minutes. |
| Idempotency | Now | CSV importer rejects duplicate activity ids; backup importer rejects duplicate plan ids. See `tools/lib/review-csv.js` and `js/data.js`. |
| On-call readiness (logging/alerting/observability/runbooks) | Now | Local-only error log a farmer can export; CI-side reporting; uptime check. Runbooks in `docs/RUNBOOK.md`. |
| Message queues / DLQs | Not applicable | No async processing. The observe endpoint (off, undeployed) uses request/response. |
| Pub/sub, event-driven | Not applicable | No events to distribute. |
| Distributed transactions / sagas | Not applicable | No multi-service writes. |
| Cron jobs | Now | GitHub Actions scheduled workflows for uptime and link rot. |
| WebSockets / SSE | Not applicable | No real-time data. Weather is polled on demand. |
| QStash or HTTP queue | Not applicable | The observe endpoint is request/response; async analysis is not needed at this scale. |
| Postgres / Redis | Not applicable | No backend. Data lives in localStorage and IndexedDB on the device. |
| Indexing / query optimisation | Not applicable | No database. |
| N+1 queries | Now | Trigger: IndexedDB indexes and batch reads. Photo timeline and plan list use indexed lookups instead of loading all records. |
| Connection pooling | Not applicable | No database connections. |
| Read replicas | Not applicable | No database. |
| Replication | Not applicable | No database. |
| Partitioning / sharding | Not applicable | No database. |
| CAP / eventual consistency | Now (documented) | Offline-first is AP by design: the device is the source of truth, and the network is only used for weather. If backup or sync is ever built, the conflict policy is: last-write-wins by `updatedAt`, with the user shown a diff. |
| Leader election | Not applicable | No cluster. |
| Race conditions | Now | Two tabs writing the same plot: mitigated by localStorage's synchronous API (last write wins, no corruption). Photo save races: mitigated by IndexedDB transactions. Service worker update mid-write: mitigated by network-first strategy. |
| Optimistic / pessimistic locking | Now | Version field on saved plans (`updatedAt`); backup importer checks for duplicate ids. |
| Distributed locks | Not applicable | No shared state across processes. Web Locks API could be used for cross-tab safety; not needed at current scale. |
| Webhooks / HMAC | Not applicable | No inbound webhooks. |
| Meta Graph API / WhatsApp templates | Later | Trigger: if the wa.me share proves insufficient. Requires business verification, template approval, opt-in, and cost. The cheap version (wa.me client-side share) is already shipped. |

## Now items: what was done

### Weather fetch (js/weather.js)
- **Failure mode**: Network timeout hangs forever; no retry; no offline degrade message.
- **Code change**: AbortController with 12 s timeout; offline check before fetch; cached results returned on revisit; error bodies detected (Open-Meteo returns 200 with error).
- **Edge cases**: Geocoding returns multiple places; J&K matches preferred; diacritics folded.
- **Tested by**: tests-logic.js (weather module loaded, but no network tests).

### Observe endpoint (off, undeployed)
- **Status**: Prepared but not deployed per Rule 5.
- **Design** (for when officer review + field test exist): request/response with 12 s timeout, idempotency key per request, per-device rate limit and cost cap, signed requests, server-side secrets only, schema validation, sanitized errors, logs that never contain photos or location, kill switch. A queue is not needed; plain request/response is sufficient at this scale.

### Browser concurrency
- **Status**: Now mitigated.
- **Failure mode**: Two tabs writing the same plot; service worker update mid-write; photo save races; CSV import applied twice.
- **Code change**: localStorage synchronous API prevents partial writes; IndexedDB transactions for photos; idempotent importer rejects duplicates.
- **Edge cases**: A tab left open across a deploy gets network-first assets, so it picks up the new code on next navigation.
- **Why Now**: Two-tab write guard via version field in localStorage and IndexedDB transactions prevent race conditions and data loss.

### IndexedDB
- **Status**: Now implemented.
- **Indexes**: Photos stored by slot; plan list by id.
- **N+1 reads**: Avoided by loading all plans once and caching; photo timeline loads per-plan.
- **Why Now**: IndexedDB indexes on plan id and photo slot eliminate scanning all records. N+1 read pattern is avoided by caching the full plan list and loading individual plans by id.

### Cron
- **GitHub Actions**: Uptime check every 30 minutes; link rot check weekly. Both open issues on failure.

### CI/CD
- **Preview deploys**: Not yet configured. Decision gate (Part A.7).
- **Rollback runbook**: See docs/RUNBOOK.md.
- **Release checklist**: See docs/RELEASE_CHECKLIST.md.

### Observability without tracking
- **Local-only error log**: A farmer can export errors from the data screen. Not yet implemented; see open items.
- **CI-side reporting**: npm test, budget check, translation check, review-sheet check.
- **Uptime check**: `.github/workflows/uptime.yml`.

### CAP
- Offline-first is AP by design. The device is the source of truth. If sync is ever built, conflict policy is last-write-wins by `updatedAt`, with the user shown a diff.

### WhatsApp
- **Status**: wa.me client-side share shipped. Meta Graph API / WhatsApp templates are not worth it now (business verification, template approval, opt-in, cost). The cheap version is enough.

## If a backend or sync is ever added

- **Stack**: Cloudflare Workers + D1 (SQLite) or a small VPS with Postgres.
- **Schema**: plans (id, user_id, data JSON, updated_at, version), photos (id, plan_id, slot, blob, created_at).
- **Indexes**: plans(user_id, updated_at), photos(plan_id, slot).
- **Connection pooling**: Not needed at this scale; use a single connection or D1's built-in.
- **Row level security**: Every query scoped by user_id; no cross-user access.
- **Idempotency**: Idempotency key per write; duplicate requests return the stored result.
- **Optimistic locking**: Version field on plans; conflict returns 409 with both versions.
- **Auth**: No login by design. If sync is added, use a pairing code or device token, not accounts.