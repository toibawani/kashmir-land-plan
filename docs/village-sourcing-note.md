# Village Sourcing Note

**What the app stores:** The farmer can enter a village or locality name (up to 80 characters). This text is saved locally on the device, exported as part of a backup, and printed on the office visit card. The app makes **no claim** that this name has been matched to any official record.

**Official village data sources (checked 8 November 2026):**

| Source | What it publishes | How it relates to the app |
| --- | --- | --- |
| **Census 2011 village directory** (`PC11_TV_DIR.xlsx`) | One XLSX for all India: state, district, sub-district and village codes with names. Tehsils appear as codes, not names; no block and no halqa. | 6,553 villages for J&K. **Cannot be reconciled** to the app's revenue-village column (different series, different years, different definitions). |
| **State "total villages, Census 2011"** | 6,314 villages for the UT. | Different count from the revenue table. |
| **Revenue villages, UT at a Glance 2024-25** (the table in `js/land.js`) | 6,832 revenue villages for the UT, with per-district counts (e.g. Kupwara: 380). | This is the series the app displays. Counts are pinned by the test suite. |
| **Local Government Directory** (`lgdirectory.gov.in`) | Current villages with village, sub-district and district names, exported one entity at a time behind a CAPTCHA. Report gives J&K **6,857** villages. | Current (newer) count. Differs from the 2024-25 revenue table. |
| **data.gov.in** | Mirrors LGD village fields but requires a login to download and an API key for the API. | Same data as LGD, accesscontrolled. |
| **District NIC pages** | Some districts publish village directories with Tehsil, Niabat, GQ Circle, Patwar Halqa, Village and area in kanals (e.g. Anantnag, Srinagar). Others have only tehsil lists or scanned images. | The only public source with tehsil **and** patwar halqa together, but coverage is partial and layouts vary. |
| **J&K Revenue Department SRO notifications** (PDF) | List Sub Division → Tehsil → Niabat → Patwar Halqa → villages, one notification per district. | Per-district, series-specific. Requires manual extraction. |

**Why the counts do not reconcile:**

| Series | J&K total |
| --- | --- |
| Census 2011 villages in the directory | 6,553 |
| State "total villages, Census 2011" | 6,314 |
| Revenue villages, UT at a Glance 2024-25 | 6,832 |
| LGD, current | 6,857 |
| District administration pages (Kupwara/Anantnag example) | 363 / 395 |

**These are different series with different years and definitions.** A Census list cannot be reconciled to the revenue-village column this app shows. The app's counts come from the official 2024-25 table and are pinned by tests.

**What shipping it requires:**

- One district at a time, keyed on Census or LGD **codes**, never on names
- The series named on screen (`"Census 2011 villages"` or `"revenue villages, 2024-25"`)
- A list whose row count matches the series it claims is a build failure
- Districts without a list show `"list not held here"`
- No crop, soil or irrigation attribute may be attached to a village row

**Who could close it:**

- The Revenue Department, by publishing the SRO annexures as data rather than PDFs
- The district NIC pages, which already hold the halqa-level table for at least two districts (Anantnag, Srinagar)

**In the app:** The village field is free-text. No village names are shipped. The visit card prints exactly what the farmer entered, with no match claim. The `coverage()` function in `js/land.js` tells the farmer where to find the official record (patwari, jamabandi, khasra number).
