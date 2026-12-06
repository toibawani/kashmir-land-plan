# Real-Phone Checklist for My Land, My Plan

## Before the field visit

- [ ] **Sunlight**: Phone screen visibility in bright Kashmiri sunlight. Clean the screen, adjust brightness, consider a screen filter.
- [ ] **Battery**: Phone at least 50% charged. Bring a power bank for extended use.
- [ ] **Storage**: Enough free space for photo exports and localStorage data. Check Settings → Storage.
- [ ] **Offline mode**: App must work without internet. Test by turning off cellular/data before starting.

## On the field

- [ ] **Photo capture**: Use the app's photo section to capture field images. Check:
  - Focus is sharp
  - lighting is adequate (not too dark or washed out)
  - file size is within limits (app reports if too small)
- [ ] **TalkBack**: If using screen reader, navigate:
  - District selection
  - Plan form fields
  - Export/import buttons
  - Make sure all interactive elements have accessible labels.
- [ ] **Data entry**: Fill in the land plan form:
  - District
  - Village/locality (free-text "my village")
  - Land use, size, current use
  - Water, terrain, soil constraints
- [ ] **Print**: After saving, open the visit card and verify:
  - All data prints correctly
  - Village name appears as entered (no automatic matching claims)
  - Layout is clean and readable

## After the visit

- [ ] **Backup**: Export plans via the data screen. Verify the export file contains all plans.
- [ ] **Share**: Use wa.me share of a plan summary (client-side only, no backend).
- [ ] **Lighthouse**: Re-run with Moto G4 throttling and record the numbers below.

## Lighthouse audit (to be run with Moto G4)

Run Lighthouse in Chrome DevTools:
- Device: Moto G4
- Throttling: Regular 3G
- Categories: Performance, Accessibility, Best Practices

Record the median scores here:

| Score | Value |
|-------|-------|
| Performance | /100 |
| Accessibility | /100 |
| Best Practices | /100 |
| SEO | /100 |

### Notes on Lighthouse results:

- _Add observations about any failures, warnings, or improvements needed._
- _Note any items that improved or worsened compared to the previous audit._

## Checklist sign-off

Completed by: ________________________
Date: ________________________
Phone model: ________________________