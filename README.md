# PastureFrame Coop Build Companion

A local-first React + Node app for managing the **PastureFrame 10 ft x 10 ft mobile chicken coop** build plan package.

This app tracks build steps, materials, cut list items, proof assets, pre-publish blockers, plan consistency warnings, cost estimates, the PDF manuscript, and the Etsy listing image storyboard.

## Locked Product Specs

- Footprint: 10 ft x 10 ft
- Lower run height: 48 in
- Upper coop: 4 ft x 10 ft elevated house
- Mobility: 4x6 skids + axle-mounted pneumatic wheels + tow tongue
- Post count: nine 4x4 posts
- Hardware cloth: 1/2 in 19-ga galvanized hardware cloth
- Layer capacity claim: about 10-12 hens
- Broiler capacity claim: about 30-45 broilers
- Product type: digital DIY plans only; no physical coop shipped
- Status: CAD/plans-first until real prototype photos exist

## Run Locally

```bash
npm install
npm run dev
```

## Consistency Scan

```bash
npm run scan
```

The scan writes:

```text
reports/coop_consistency_report.md
```

## Launch Rule

The app should remain **Not Ready to Publish** until all proof assets are final, blockers are cleared, consistency warnings are resolved, digital-plan disclosure is present, and Ashton gives final approval.

## Notes

No Etsy API, login, database, or customer data is required for this MVP.
