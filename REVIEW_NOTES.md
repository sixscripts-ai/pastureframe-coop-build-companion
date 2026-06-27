# Review Notes

This package was reviewed against the PastureFrame chicken coop build-spec package.

## Fixes applied

- Renamed package to `pastureframe-coop-build-companion`.
- Replaced generic AI Studio README with a project-specific README.
- Replaced abbreviated materials data with the full strict v2 materials list.
- Replaced abbreviated cut-list data with the full strict v2 cut list.
- Updated proof assets from the proof asset tracker.
- Updated blockers from the pre-publish blocker list.
- Fixed the consistency scanner so negative disclaimers such as “not engineered” are not treated as false claims.
- Regenerated the consistency report.

## Current status

The app should still show **Not Ready to Publish** because final proof assets, file testing, and Ashton approval are still required.

## Known limitation

Dependencies were not installed in this sandbox because `npm install` timed out. Run `npm install` locally, then `npm run typecheck`, `npm run build`, and `npm run scan`.
