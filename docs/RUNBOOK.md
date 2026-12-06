# Runbook: My Land, My Plan - Short

## Bad deploy

**Symptoms**: Service worker v3 (or older) still serving, new forms not reflected, visit card shows stale data.

**Fix**:

1. **Force refresh**: Open DevTools → Application → Service Workers → "Update on reload".
2. **Hard refresh**: `Ctrl+F5` (or `Cmd+Shift+R`) to bypass service worker and load fresh index.html.
3. **Clear site data**: Settings → Clear site data (removes localStorage, DB, caches).
4. **Re-deploy**: Push a new commit that bumps `CACHE_VERSION` in `sw.js`. The service worker install phase will replace the old cache.

**Prevention**: Always bump `CACHE_VERSION` (currently mlmp-v45) when any `js/` or `index.html` file changes. The `sw.js activate` event auto-cleans old caches.

## Stale printed sheets

**Symptoms**: Farmers have printed visit cards or plan summaries that don't match the current app version.

**Fix**:

1. **Check CACHE_VERSION** in `sw.js`. If the version changed, printed sheets are stale.
2. **Re-print**: Use the app's "Print visit card" function with the current version.
3. **Record the version**: Printed sheets should include the CACHE_VERSION or date so farmers know when they were printed.

**Prevention**: When bumping CACHE_VERSION, add a "printed on: YYYY-MM-DD" note to new sheets. Old sheets remain valid for record-keeping but are superseded by new ones.

## Stuck service worker

**Symptoms**: App appears offline even when connected, or new changes don't take effect.

**Fix**:

1. **Check service worker status**: DevTools → Application → Service Workers.
2. **Kill the SW**: If `navigator.serviceWorker.controller` exists, call `navigator.serviceWorker.controller.unregister()` in the console.
3. **Reload**: After unregister, reload the page. The app will re-register the new SW.
4. **Or**: Use DevTools → Application → Service Workers → "Unregister".

**Prevention**: The `sw.js` `activate` event already deletes old caches (`caches.delete(name)` for names !== CORE_CACHE + FONT_CACHE). Always bump CACHE_VERSION on deploy.

## Endpoint abuse

**Symptom**: Unusual traffic patterns, or the weather API (Open-Meteo) returning errors due to excessive requests.

**Fix**:

1. **AbortController timeout**: Already in `weather.js` fetchJson (12s timeout per request).
2. **Circuit breaker**: In `loadWeather()`, 3 retries with exponential backoff + jitter, then 5s cool-down.
3. **Stale-while-revalidate**: Cache weather results; re-fetch only when cache is stale.
4. **Offline degrade**: If offline, show "Weather needs a connection" error; land plan data still works.

**Prevention**: The weather module only fetches when the farmer selects a district. No auto-refresh loops. The app is read-only for most data; no write endpoint to abuse.

## Dead source link

**Symptom**: Links to external data sources (LGD, Census, revenue dept.) return 404 or are unreachable.

**Fix**:

1. **Check the sourcing note**: `docs/village-sourcing-note.md` lists the original sources and explains why counts don't reconcile.
2. **Update the link**: If a source URL changed, update `docs/village-sourcing-note.md` with the new URL.
3. **Add a note**: If the source is no longer available, add a "last checked: YYYY-MM-DD" note and mark the data as "unverified" in the app.

**Prevention**: The `docs/village-sourcing-note.md` is the authoritative source for all village data links. Keep it updated.

## Quick reference

| Issue | Check | Fix |
|-------|-------|-----|
| Bad deploy | CACHE_VERSION in sw.js | Push new commit; force reload |
| Stale sheets | Printed date vs CACHE_VERSION | Re-print from app |
| Stuck SW | DevTools → Service Workers | Unregister + reload |
| Endpoint abuse | Weather fetch count | Circuit breaker + offline degrade |
| Dead source | village-sourcing-note.md | Update URL or mark unverified |