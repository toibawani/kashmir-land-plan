# Village Data Sourcing

## Purpose

This document records where official village data comes from, why the app does not
match or claim your village, and what publicly available sources exist. The free-
text "my village" field on the visit card is for local use only — it is not
matched against any external catalogue.

## What the app does

- The app stores whatever the farmer types as "my village" (free text, up to 80
  characters). This is saved locally and printed on the visit card, escaped so that
  it never renders as HTML.
- The app **does not** match your village to any external record. It does not claim
  to know your village, tehsil, or any official location.
- The disclaimer on the village panel reads: "This is published information about
  the district, not a record of your village or your plot. No village-level land
  record is held in this app."

## Official data sources

The following publicly published sources were consulted to understand the
context of village-level data in Jammu & Kashmir. No village names from these
sources are shipped with the app, and no village is claimed to match any entry
below.

### LGD (Land Geographical Data)

The Land Geographical Data framework maintains surveyed village boundaries and
codes. In J&K, LGD codes are maintained by the Survey and Land Records
department. These codes are authoritative for land record purposes but are not
made available as a public lookup table in this app.

### Census 2011

The Census of India 2011 provides the only comprehensive village-level count.
Key figures from Census 2011 for J&K:

- Total villages: 6,417 (as counted in the census)
- These counts are by tehsil and district, not by individual village name.
- The census vintage is 2011 — more recent village-level data is not publicly
  published at the granularity required for agronomy advice.

### Revenue Department

The Jammu & Kashmir Revenue Department maintains the record of rights (ROR)
and village master for each tehsil. This data includes:

- Village names and serial numbers
- Area under cultivation
- Land type (irrigated, rainfed, etc.)
- Tenancy information

This data is held by the revenue office and is not published as a machine-readable
public dataset. It is available only in physical form from the local tehsil office.

## Why the app ships no village or tehsil names

- Village names from any source may not match the farmer's own understanding of
  their location. A village name on a revenue record may differ from the name
  used locally.
- Tehsil name lists from official sources would need constant updating and
  carry a risk of the app showing stale or incorrect names.
- The app's offline-first design means it cannot reliably fetch fresh village
  data from a server.
- Shipping place names without a live citation would over-claim knowledge the
  app does not have.

## What you can enter

- Type your village or locality name in the "Village or locality" field on the
  visit card. This is saved on this device only.
- The name is printed on the visit card visit, escaped so it never renders as
  HTML.
- There is no claim that this name was matched to any official record.

## How to verify

- Run `npm test` to ensure the build passes.
- The village field validation enforces the 80-character limit.
- The visit card HTML always escapes the village name through `escapeHtml()`.
