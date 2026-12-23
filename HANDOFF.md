# Handoff log

Newest entry first. Each agent adds one entry per completed task (format in AGENTS.md); older entries are never rewritten.

## 2026-12-23: Codex — December SHF and Shopify update

- Test Site version 9 (192ce6c) deployed for review. Production publication awaits owner approval.
- Existing ISV layouts retained. Filled 6,511 empty values and revised 812 populated values across 425 catalog records. Preserved prior values for blank SHF cells and matched around the inserted HR200 column.
- Added ISV records for SF-E326015GY, SF-T724043 and new elliptical SF-E326040. Updated SF-B125071 and SF-E326040 manuals and SF-A026020 image. Confirmed SF-PM20 already uses the official V3.1 manual.
- Verified embedded snapshots, unchanged templates, data preservation and test catalog response, including one sample per category. Practice data was not exported.

## 2026-12-23: Codex — Published retirement update live

- Private Site version 126 published successfully from GitHub commit 2532fedf3ce13c9fdfea72db18d440f5dc2bf10c, following owner approval “push”. Test version 8 retained for review.
- Verified signed-in live Accounts, Catalog Usage Analysis and Spec Usage Analysis; their existing records loaded, and the live dropdown has no Model Practice or Progress entry.
- Claude Artifact version 39 remains pending Claude Code sync. Practice data: not exported (owner decision).

## 2026-12-23: Codex — Retire Model Practice and Progress

- Changes: removed the learner-facing practice and progress pages, quiz and study logic, and automatic personal practice loading. The admin-only historical Accounts view, Catalog Usage Analysis, Spec Usage Analysis and existing database records are retained. Updated both runtime builds, test review admin session, screenshots and maintenance guidance to retire photo masking for new products.
- Verification: retired routes, historical Accounts, Artifact runtime retirement, Spec Search/Compare/export, Catalog Usage Analysis, Spec Usage Analysis and Artifact admin link tests passed; desktop and phone catalog screenshots rendered. The owner reviewed private Test version 8 (3d4a027) with all three admin tabs visible and approved production publication by saying “push”.
- Practice data: not exported (owner decision). Claude Artifact: awaiting Claude Code sync.
- Private Site: production publication approved; deployment result will be recorded in follow-up.

## 2026-12-22: Claude Code — Publish Claude Artifact version 39

- The owner reviewed the candidate and said "Publish". PUBLISHED version 39 (id 1797984481-3169) from dist/artifact/index.html built at 45af21c (app code identical to 16f6e4f, 299,744 characters).
- Data: 885 items updated with version-pinned writes after confirming none had changed since version 38. Includes the 11-category specDetails, 28 product links, 6 resourceLinks, SKU SF-E326015GY, photo masks for SF-T7718 and SF-T726025, and the SF-T726025 price and owner photo (asset ea1a7504c6bad630b35dcdbd0ab7585a). All 27 reference documents replaced (version 1cfc61be9553ef60).
- The four treadmillSpecs differences noted below were not lost edits: the same values are in productSpecs. Left as they are.
- Verification: all 889 items and 27 reference documents read back equal to the approved data, and the live page hash matches the approved build. The page with the live data passed desktop and phone checks locally, one random product per category. Not checked in a signed-in claude.ai session.
- Page size is 256 characters under the 300,000 limit in tests/artifact-build.spec.cjs. The next app change needs trimming or an owner decision on the limit.
- Private Site: not changed. Practice data: not exported (owner decision).

## 2026-12-22: Claude Code — git pull: review through 16f6e4f

- Reviewed the 13 commits after 7fc298f in detail, and the earlier Codex commits since 5dae080 through their HANDOFF entries, test changes and server route changes. No code problems found. Both runtime paths are intact, and the new usage history, Spec Search usage and screenshot-viewing routes are admin-only.
- Tests at 16f6e4f: 49 of 50 suites passed. The remaining suite, off-sunny-isv, passed as a sample of one random product per category instead of the full sweep. Screenshots rendered.
- Private Site: the live page is stamped 16f6e4f (2026-12-21), and its product links, manuals, prices and Product Specs match the repo. No HANDOFF entry records the releases after Site 119 (SF-RB420032, SF-T1407SMART, SF-B224027, SF-B126029, SF-PM20). Codex: please add the Site version and the owner approval for them.
- Claude Artifact: still version 38 (1794946529-d808), read only, nothing written. Behind the repo on 885 specDetails, 28 product links, 6 resource links, the SF-E326015GY SKU, and the SF-T726025 price and photo. SF-T722076, SF-T725067, SF-T724011 and SF-T722021 hold different treadmillSpecs in the Artifact; check them before a sync. Awaiting the owner's "publish".
- Correction: the 7fc298f entry gave the Artifact as version 37. It was already version 38.
- Practice data: not exported (owner decision).

## 2026-12-14: Compact Compare toolbar

- The owner approved Test version 4 (9ff1ff2) for production. Compare and Confirm comparison share one toolbar with Default columns order at the right edge.
- Published and verified live as Site 119 (ae3b0f1). The owner requested focused checks for small UI changes to speed future releases.

## 2026-12-14: Center Compare controls

- Removed the tier legend and centered the Compare controls, as reviewed in Test Site version 3 (902353e).
- The owner approved live release and defined “push” as future shorthand for that approval.
- Published Site version 118 (012e778). Verified the live toolbar and all 50 regression suites, including the updated column-reset placement assertion.

## SF-S026037 manual

- Added the owner-supplied User manual link. The owner requested direct production publication and waived review and checks for this change.
- Published to the live Site as version 117 (407d73d).

## 2026-12-11: Claude Code — CLAUDE.md follows the Test Site approval workflow
- Changes: CLAUDE.md no longer says to republish the Claude Artifact after every tested change. Changes are staged on the private Test app first (Codex stages them; Claude Code cannot deploy it), and the live Site and Artifact are published only after the owner says "publish" for the reviewed build. Pushing to main is not publishing.
- Files: CLAUDE.md, HANDOFF.md
- Tests: not run (instructions only)
- Local preview: not checked
- Claude Artifact: not published (still version 37)
- Private Site: not published
- Practice data: not exported (owner decision)
- Remaining issues: 72 Codex commits since 5dae080 not yet reviewed by Claude Code.

## Private Test Site

- Published the initial private review Site at https://sunny-product-finder-test.steven-peace.chatgpt.site/ (Site version 1, source b763a24). Production remains on version 116.
- Verified anonymous access is gated, the Test Site has a separate database, and the packaged worker reads the live catalog and blocks catalog writes. Refer to TEST-SITE.md for the owner approval workflow.

## Search input and theme menu

- Placed a compact Light/Dark theme toggle at the right of the search box on desktop and mobile. The toggle retains the saved browser preference.
- Published Site 116 (8db0252). Verified search, icon placement, and preference persistence on the live Site.

## Appearance preference

- Added a header theme selector with System, Light and Dark options and browser-local persistence.
- Published Site 114 (d5acdc5). Verified light and dark persistence live and passed 50 suites across the main run and targeted follow-ups.

## Daily clicks sort order

- Sort the Daily clicks breakdown rows by their newest click while retaining newest-first times inside each row.
- Published Site version 112 (51d8926). Verified the live build, desktop and phone screenshots, and all 50 regression suites across the full run and two targeted follow-ups.

## SF-T726025 product link and assembly guide

- Linked the existing SF-T726025 catalog SKU to its official Sunny product page and tested the targeted migration.
- Added the direct assembly video embedded on the official Sunny guide page.
- Applied the supplied treadmill photo and the verified Sunny price of $549.99.
- Published in Site 110 (0e252a0). Verified the live SKU link, assembly video, image bytes, and price.

## 2026-12-11: Codex — Publish California Daily clicks

- Site version 107 uses commit `80bbe1ebf692392f5df4368d70f561955702488d` and deployment `appgdep_6b1c40b12b488191bb8c06bc4b724891`.
- All 50 regression suites passed. Verified the Pacific date popup, PST/PDT midnight boundaries, timestamp cleanup fallback, screenshots, and the live release.

## 2026-12-11: Codex — Align Daily clicks to California dates

- Daily clicks uses California calendar dates for timestamped activity. Each date opens a popup with the same day, count, and local click times, including activity recorded after UTC midnight.
- Date-only counts remain visible in a separately labeled UTC section. The existing UTC export totals and cleanup ranges keep their original scope.

## 2026-12-10: Codex — Publish the SF-X7140 product link

- Site version 105 uses commit `2f1414e02771b34e67bff0931c87e1dcd3036c3b` and deployment `appgdep_6b1b2dee63dc819180b7ff6d9aac737b`.
- All 50 regression suites passed. Verified the SF-X7140 model link in the live catalog and confirmed the Sunny destination returned HTTP 200.

## 2026-12-10: Codex — Link the SF-X7140 treadmill to Sunny

- Added the verified official product URL to the existing SF-X7140 catalog item. The migration fills the blank live URL for the exact item and SKU while preserving existing edits.
- The existing price, image, manual, Product Spec and ISV data stay attached to the same catalog item.

## 2026-12-09: Codex — Publish clicks breakdown header update

- Site version 104 uses commit `3ba20ca632f30bb75a1728a5359c081745d23d11` and deployment `appgdep_6b19ec48945481918802d619604156d3`.
- All 50 regression suites passed. Verified the popup timezone header, local date rollover, desktop and phone screenshots, and the live build.

## 2026-12-09: Codex — Put the timezone in the clicks breakdown header

- Click rows show local clock times without repeated timezone abbreviations. The column header shows PST or PDT according to the visible records, and both on a transition day when needed.
- The popup title identifies the UTC date used to group the counts. Rows still show the local date when it differs.

## 2026-12-09: Codex — Publish California timestamp display

- Site version 103 uses commit `574b920a2bd15ce5d200ce6da9c7ef41aca4021c` and deployment `appgdep_6b19e3a72fa48191972b46e0ff531488`.
- All 50 regression suites passed. Verified PST, PDT, midnight rollover, the repeated fall-back hour, Excel output, and the live build.

## 2026-12-09: Codex — Show recorded analytics times in California time

- Catalog click details, per-product activity, feedback, and the Individual clicks Excel sheet use America/Los_Angeles and display PST or PDT as applicable. The popup includes the California date when it differs from the UTC report date.
- Existing daily totals and history cleanup ranges use their original UTC dates. The click details explain the difference and still identify records with daily counts only.

## 2026-12-08: Codex — Publish Spec Usage Analysis

- Site version 102 uses commit `364e7f8bec81c3db598fc6c118a9ea46d10911be` and deployment `appgdep_6b186d4d32e48191ae39b6d73fcd65bb`.
- Completed 50 regression suites across the main run and focused follow-up checks. Verified the new dashboard at desktop and phone sizes. Confirmed the live build, the D1 migration, and the 403 response for anonymous analytics reads.

## 2026-12-08: Codex — Add Spec Usage Analysis

- Renamed the existing dashboard to Catalog Usage Analysis and added Spec Usage Analysis to the admin section picker. Both dashboards share the period and category settings.
- Added a daily chart and keyword breakdown for typed field searches, suggestion selections, applied filters, and zero-result filters. Spec Search analytics redact email addresses and phone-like strings before delivery and apply an additional server-side check. Admin actions are excluded.
- The Spec Search dashboard starts collecting on deployment and uses a 90-day window.
- The section picker wraps longer analytics labels to fit narrow screens.

## 2026-12-07: Codex — Publish combined click breakdown

- Site version 101 uses commit `927a72bc6ef227dd5a0fa065b035121d9ac9361d` and deployment `appgdep_6b171c07393881919787dfcc6315ef00`.
- All 49 regression suites passed. The admin browser test verified one table alongside the resource chart, with UTC times and the missing-timestamp fallback. Verified the published build.

## 2026-12-07: Codex — Combine daily click details

- Daily usage now groups clicks and recorded UTC times in one Clicks breakdown table, with one row per product and resource. The existing resource chart stays above the table.

## 2026-12-07: Codex — Publish vibration plate product links

- Site version 100 uses commit `9fce6eeaa8a6f1aadb8a9fa678689c275cfe994f` and deployment `appgdep_6b16e51a7bb48191b465bd2f193477da`.
- Verified the two requested links in the live app. The owner narrowed the release check to these two links.

## 2026-12-07: Codex — Link two Sunny vibration plate pages

- Added official store links for existing SF-VP826016 and SF-VP826018 records. The guarded migration fills blank links for those exact records.
- Practice data: not exported (owner decision).

## 2026-12-03: Codex — Publish usage storage and click history

- Site version 99 uses commit `495016777bf58a8f030c4f622872ffba813a656c` and deployment `appgdep_6b12192c498481918313c8026e7f5477`.
- All 49 regression suites passed. Verified the public build, admin endpoint protection and migrated history table on the live Site. Tested the 95% warning, cancellation, deletion, drill-down and Excel download with a local admin fixture. No live records were deleted.
- Practice data: not exported (owner decision).

## 2026-12-03: Codex — Add usage history and storage cleanup

- Centered the Clicks header and made each daily total open a resource chart, SKU breakdown and individual click times in UTC. Added an Excel export for the current filters.
- Added a separate retained timestamp history and backfilled available timestamps. Added a capacity meter and a 95% warning, with an admin-only UTC calendar cleanup preview and confirmation. Cleanup keeps daily click totals.
- Practice data: not exported (owner decision).

## 2026-12-03: Codex — Publish the default usage period

- Site version 98 uses commit `1ffe425ea4192e2f248084fd7b1baea8343db95c` and deployment `appgdep_6b11f71db0548191bace86f886ea4c6a`.
- All 48 regression suites passed. Verified the default on fresh admin dashboard load in the browser test and confirmed the published build uses that default.
- Practice data: not exported (owner decision).

## 2026-12-03: Codex — Default usage to all available history

- Public Usage Analysis opens with All available history selected. The 7-, 30-, and 90-day options remain available.
- Practice data: not exported (owner decision).

## 2026-12-03: Codex — Publish Public Usage Analysis updates

- Site version 97 uses commit `b002c8bcb9ddf25dbe83469dec350a3553c3409f` and deployment `appgdep_6b11d328d8c881918af7e35b40802f34`.
- All 48 regression suites passed, and desktop and mobile screenshots rendered. Verified the deployed app build and admin-only endpoint protection. Interactive dashboard checks used a local admin fixture.
- Practice data: not exported (owner decision).

## 2026-12-03: Codex — Improve Public Usage Analysis controls

- Kept the Period, Category and Resource Type filters visible below the header during scrolling. Resource colors match the chart. The legend can isolate a series and Show all clears the chart-only selection.
- Added All available history for anonymous daily resource totals. Stop pruning those totals and retain the rolling 90-day limit for detailed telemetry and feedback. Previously deleted totals cannot be recovered by this change.
- Practice data: not exported (owner decision).

## 2026-12-01: Codex — Publish revised Racks templates

- Site version 96 uses commit `eb53a1c4c6e391517e3b04a53ebe730264591173` and deployment `appgdep_6b0f23e313e08191aa1dd5c05d34b1aa`.
- All 48 suites passed after updating the Bluetooth search expectation. The live Racks dialog shows 33 fields, and Rack Product Spec search omits Battery and Bluetooth while still finding pull-up bar limits.
- Claude Artifact: awaiting Claude Code sync. Practice data: not exported (owner decision).

## 2026-12-01: Codex — Remove electronics fields from the Racks template

- Removed Battery and Bluetooth Compatible: App from the Racks Product Spec and its Product Spec search fields, leaving 33 fields. The master workbook importer retains these exclusions.
- Updated the standalone Excel workbook first and verified that the other ten worksheets stayed the same.
- Practice data: not exported (owner decision).

## 2026-12-01: Codex — Publish direct assembly video links

- Site version 95 uses commit `1636a43464c795e67ce1e9e53920bbb690a9d3f3` and deployment `appgdep_6b0f1d3b5924819198e6867f5416d890`.
- All 48 regression suites passed, desktop and phone screenshots rendered, and all 12 updated destinations were verified in the live catalog. Metadata for all 193 distinct configured video URLs was available and attributed to Sunny Health & Fitness.
- Claude Artifact: awaiting Claude Code sync. Practice data: not exported (owner decision).

## 2026-12-01: Codex — Open assembly videos directly

- Audited every configured assembly destination pointing to a Sunny article. Updated all 12 to the exact official video, including SF-BH6629, four steppers, five other benches, and two archived recumbent bikes.
- Site and Artifact guide definitions use the same direct destinations. The guarded Site migration updates only archived records that still have their previous support article links. Source pages and user manual URLs are retained.
- Practice data: not exported (owner decision).

## 2026-12-01: Codex — Publish cleaned Product Spec templates

- Site version 94 uses commit `94654cced5a66dd61e7d54b0061ff268e45cf7d8` and deployment `appgdep_6b0f166c71848191b06a0c35c11b79df`.
- All 47 regression suites passed. Desktop and phone screenshots rendered. Chrome confirmed the live Racks dialog and Product Spec search, and all 11 published definitions match the rebuilt Excel workbook. Reimport of the source workbook retained the cleanup.
- Claude Artifact: awaiting Claude Code sync. Practice data: not exported (owner decision).

## 2026-12-01: Codex — Remove unrelated Product Spec fields

- Reviewed all 11 categories and removed 86 out-of-category or duplicate header fields from eight templates, including 67 from Racks. Racks keeps dimensions, load and compatibility details, features and packaging. Exercise resistance and powered accessory fields with relevant examples remain.
- Product Spec dialogs and Product Spec search use the cleaned category fields. Original imported values, provenance, and the ISV source are preserved. The workbook importer reapplies the exclusions when publishing templates.
- Practice data: not exported (owner decision).

## 2026-11-30: Codex — Publish the clear quiz photos

- Site version 93 uses commit `7494580a52d5a302121dc0c2bee003b2642dca2f` and deployment `appgdep_6b0dffa4d6d0819182ba73f076c102e7`.
- All 47 test suites passed, desktop and phone screenshots rendered, and the published app and catalog data were checked in Chrome for the SF-T7718 quiz photo and answer reveal.
- Claude Artifact: awaiting Claude Code sync. Practice data: not exported (owner decision).

## 2026-11-30: Codex — Keep quiz photos visible

- Model Practice now shows the product photo even if it has not been reviewed. It covers marked answer areas until the question is answered.
- Visually checked the SF-T7718 image and masked the model number on the lower-left base. The guarded Site migration leaves replacement photos and existing model-number masks intact.
- Practice data: not exported (owner decision).

## 2026-11-24: Codex — Publish the verified Sunny product links

- Site version 92 uses commit `a485b0ad8fd0ecf562911140c75852662e533e38` and deployment `appgdep_6b05c3272d8881919e8d1ace8db5ea3f`.
- All 47 suites passed and desktop and phone screenshots rendered. The live catalog returned all 23 URLs, and live Chrome verified the gray SKU anchor goes to the requested variant. All 23 exact Sunny URLs returned HTTP 200.
- Claude Artifact: awaiting Claude Code sync. Practice data: not exported (owner decision).

## 2026-11-24: Codex — Backfill verified Sunny product links

- Added 23 exact official variant links to blank SKU links, including gray SF-E326015GY and white SF-E326015WT. The guarded D1 migration preserves existing links, SKU spellings, and other product data.
- Recorded the exact variant IDs and URLs in data/off-sunny-web/verified-product-links-20261124.json. Sunny rate-limited the audit, so the other 414 blank entries still need verification.
- Practice data: not exported (owner decision).

## 2026-11-23: Codex — Publish the Sunny gray elliptical SKU correction

- Site version 91 uses commit `b711ab3cf554142c45c6df40e5188daee4f18115` and deployment `appgdep_6b04c7b57be88191bd4f0132d9b7ad24`.
- All 46 suites passed. Live Chrome verified that the gray model displays and copies `SF-E326015GY`, both spellings still find it in the app, and the white variant is separate.
- Practice data: not exported (owner decision).

## 2026-11-23: Codex — Align the gray elliptical SKU with Sunny search

- Reviewed 212 app SKUs with final suffix hyphens. The gray elliptical was the one confirmed Sunny search miss resolved by removing that hyphen. Sunny returned zero results for `SF-E326015-GY` and the correct gray product for `SF-E326015GY`.
- Sunny's product variant data identifies `SF-E326015GY` as Gray and `SF-E326015WT` as White. The migration updates only the gray model's SKU on the existing record. The previous spelling remains in historical workbook and import evidence.
- Practice data: not exported (owner decision).

## 2026-11-23: Codex — Publish the catalog search Enter-key fix

- Site version 90 uses commit `edbb5b6d7606b8aac129aa18d8dee1992bbfb73f` and deployment `appgdep_6b04c479762881919004cc08c07e43a8`.
- All 46 suites passed. Live Chrome verified that typing `rack` and pressing Enter preserves all 39 matches, and an arrow-key selection still opens one product.

## 2026-11-23: Codex — Keep all keyword matches when pressing Enter

- Enter closes the catalog search suggestions and keeps the typed query and matching rows. Enter with an arrow-key selection and clicking a suggestion still open a single product.
- The browser regression test checks that entering `rack` preserves multiple rows, the query, and the closed suggestion state.
- Practice data: not exported (owner decision).

## 2026-11-19: Codex — Publish feedback screenshot previews

- Site version 89 uses commit `723874495c5e17a29bb87a26bcaaf6b397695bed` and deployment `appgdep_6aff7705959c8191ae5f7265d385b72e`.
- All 46 suites passed. Live Chrome verified desktop hover and phone tap show the original 1600 px image, with scrolling and dismissal.
- Practice data: not exported (owner decision).

## 2026-11-19: Codex — Preview screenshots before submitting feedback

- Attached screenshots show a thumbnail at the lower left of the feedback form. Hover to preview at original dimensions, or activate the thumbnail by touch or keyboard. Large images scroll in the preview.
- Replacing, removing, or submitting the attachment clears the old preview. Previewing an image keeps it local to the browser until Submit.
- Practice data: not exported (owner decision).

## 2026-11-19: Codex — Publish the larger feedback panel

- Site version 88 uses commit `b4b4aba781d93bbf645f5e60dd6fe40f585433aa` and deployment `appgdep_6aff6e7864a8819188ee3e4b2042c11d`.
- All 46 suites passed. Live Chrome verified the 25% width and 50% height on desktop, the larger comment field, and usable phone and short-window layouts.
- Practice data: not exported (owner decision).

## 2026-11-19: Codex — Enlarge the feedback panel

- The desktop feedback panel uses 25% of viewport width and 50% of viewport height. The comment box grows to fill the available space. Narrow screens get a wider panel within the viewport, with internal scrolling if needed.
- Practice data: not exported (owner decision).

## 2026-11-19: Codex — Publish feedback paste and drag-and-drop

- Site version 87 uses commit `db39663ae7971d1678b7c1f03802292a90da8389` and deployment `appgdep_6aff55633b548191aa7341f0c4424618`.
- All 46 suites passed. Live Chrome verified Ctrl+V and dropped images attach to the comment and enter the request only on Submit.
- Practice data: not exported (owner decision).

## 2026-11-19: Codex — Paste or drop a screenshot into feedback

- Site version 86 failed to deploy because its archive captured an empty Worker during the regression builds. Build and validate deployment packages after the suites finish.
- The comment box accepts clipboard images and dropped files. The feedback form shows the selected filename and lets visitors remove it. The file picker accepts the same formats.
- The screenshot goes with the comment on Submit. Failed submissions retain both. Existing size limits, retention, and admin-only access apply.
- Practice data: not exported (owner decision).

## 2026-11-19: Codex — Publish feedback screenshot uploads

- Site version 85 uses commit `c2417de9d0ccbcb6a5fae331ad290d8da0782148` and deployment `appgdep_6aff502116108191af935c1f33392036`.
- All 46 suites passed. The feedback integration test submitted a screenshot and verified both admin retrieval and guest denial. A live mobile check verified file selection, retry retention, and guest denial.
- Practice data: not exported (owner decision).

## 2026-11-19: Codex — Add optional screenshots to feedback

- Public feedback accepts one optional PNG, JPEG, or WebP screenshot up to 1 MB with a comment. A failed submission preserves both fields for retry.
- Admins can open the attachment from recent feedback or View all comments. The screenshot shares the comment's 90-day retention. Migration 0007 adds a nullable screenshot column for existing feedback.
- Practice data: not exported (owner decision).

## 2026-11-17: Codex — Publish the Product Spec and ISV dialog update

- Site: version 84 from commit `4f973ef2dd8ce703ea4a15521082e8b4a59d4e3a`, deployment `appgdep_6afcff3234748191835739747a26ece7`.
- Verification: all 46 suites passed and desktop and phone screenshots rendered. Live Chrome confirmed both single-product and both comparison dialogs dismiss from the backdrop and via Escape, with focus restored.
- Claude Artifact: version 38 awaits Claude Code sync. Practice data: not exported (owner decision).

## 2026-11-17: Codex — Dismiss Product Spec and ISV from the backdrop

- Removed the header Close buttons from the single-product and comparison dialogs. Backdrop clicks and Escape dismiss both dialogs and restore focus to the original product link. Opening a dialog puts keyboard focus on its scrollable content.
- Practice data: not exported (owner decision).

## 2026-11-17: Codex — Publish the catalog header scrollbar

- Site: version 83 from GitHub commit `d640c87ada72dcd2da0f0bf7316fdc4078756e68`, deployment `appgdep_6afcf4febed88191b43a825dd6754265`.
- Verification: all 46 suites passed after making the missing Product Spec test fixture explicit. Desktop and phone screenshots rendered. Chrome confirmed live keyboard scrolling, synchronization in both directions, and sticky placement in Spec Search.
- Claude Artifact: version 38 awaits Claude Code sync. Practice data: not exported (owner decision).

## 2026-11-17: Codex — Add a scrollbar below the catalog headers

- Catalog and Spec Search share a desktop horizontal scrollbar just below the sticky column headers. It tracks the original table scrollbar in both directions, stays in view during vertical scrolling, and appears when the chart has horizontal overflow.
- Browser coverage checks both scroll directions, sticky placement, far-right access, and the phone layout.
- Practice data: not exported (owner decision).

## 2026-11-17: Codex — Publish the 11-category Product Spec update

- Site: version 81 from GitHub commit `0f179d1343e837aad9042b155fbb00cda3d18a98`, deployment `appgdep_6afced972cdc8191a158d2d46a6907b4`. Existing access settings retained.
- Verification: all 46 suites passed and 14 desktop and phone screenshots rendered. The live API matched all 885 imported Product Specs and retained all 886 catalog models. Chrome confirmed field order and From ISV notes in Essentials, Weights, Racks, and Weight Benches.
- Claude Artifact: version 38 awaits Claude Code sync. Practice data: not exported (owner decision).

## 2026-11-17: Codex — Apply the 11-category Product Spec workbook

- Workbook: verified the original seven tabs are identical to the earlier workbook. Added Essentials (171 models), Weights (138), Racks (36), and Weight Benches (34). The Product Spec dialog and Spec Search read the workbook templates and values.
- Audit: 885 records, 23,054 workbook values, 590 labeled ISV fills, and 28,942 fields left Unavailable. Every imported value has a workbook or SHF cell reference. Three double-listed models stay under Ellipticals. SF-T7603-CB keeps its original specs. The workbook SF-DB01-55 row maps to the existing live SF-DB01 55-pound model by exact product title.
- Site: one-time guarded replacement of specDetails after previous catalog fills. The migration keeps existing catalog identities, photos, prices, and resource links.
- Claude Artifact: version 38 awaits Claude Code sync. Apply only the imported specDetails to matching item IDs, preserving other fields and mapping SF-DB01-55 if the Artifact uses the live alias. Use the generated Artifact build.
- Practice data: not exported (owner decision).

## 2026-11-17: Claude Code — git pull: elliptical master template; Artifact version 38
- Received: 58c2dc0, db1531c, 54b8d60, 935488a (Codex: ellipticals rebuilt on the 68-field SF-E326015WT template, checkbox corrections, Site versions 79–80), all with Agent trailers and HANDOFF entries. Data changes are limited to the 87 elliptical specDetails; no other category or field changed.
- Claude Artifact: the 87 elliptical items read first (all equal to the repo at 5dae080, so no app edits were lost), specDetails replaced with pinned writes, all 87 read back equal to the repo. PUBLISHED version 38 (id 1794946529-d808) from dist/artifact/index.html built at 935488a (266,681 characters); reference documents unchanged.
- Tests: tests/artifact-build.spec.cjs passed on the new build. The full suite was not rerun here; Codex reported all 45 suites passing at 54b8d60.
- Owner workbook (not committed): exports/Master Spec Template - Treadmills & Ellipticals.xlsx, one tab per category with SKU, name and every template field as columns (Unavailable where empty).
- Private Site: PUBLIC version 80 from 54b8d60 (Codex); nothing to publish.
- Practice data: not exported (owner decision).
## 2026-11-17: Codex — Publish the elliptical checkbox corrections

- Site: version 80 from `54b8d60ca0d7a9f778f6fb3412ba2a82e336845d`, deployment `appgdep_6afcab0954848191bc65f678d3fcc82b`. Existing public access retained.
- Verification: All 45 suites passed and the desktop and phone screenshots rendered. The live API matched all 87 elliptical spec blocks. Chrome confirmed Bluetooth Yes for SF-E3919SMART, Unavailable for SF-E3919, the recovered battery and motorized values, and Unavailable for the two conflicting checkbox answers.
- Claude Artifact: awaiting Claude Code sync. Practice data: not exported (owner decision).

## 2026-11-17: Codex — Correct missed elliptical checkbox answers

- The workbook in the screenshot explicitly names SF-E3919 SMART. That exact model already records Yes for Bluetooth, from Sheet1 B31. SF-E3919 is a separate record with no matching sheet and a blank SHF Bluetooth field.
- Audited the checked rows in the newest spec sheets for all 87 ellipticals. Filled SF-E3919SMART Meter battery with Yes (B25) and SF-RBE420035 Motorized with No (B63). Pointed four pedal-direction answers to the actual forward/backward checkbox instead of the separate Dual Action row. Both-ticked answers stay Unavailable.
- The rebuild retains a readable checkbox answer when its detail must be excluded and handles the recumbent checkbox section for an explicitly recumbent model. Final audit totals are 1,929 sheet values, 666 ISV, 3,321 Unavailable. The one-time Worker patch updates only the six affected fields and preserves later edits.
- Claude Artifact: awaiting Claude Code sync. Practice data: not exported (owner decision).

## 2026-11-17: Codex — Publish the elliptical master rebuild

- Site: version 79 from GitHub commit `58c2dc0f3ccd6cdca564dffa939d736b05dac1f8`, deployment `appgdep_6afca5005c6c8191b14789ebf5ab3c9b`. Existing public access retained. This release also delivers the previously pending treadmill and version-stamp changes.
- Verification: All 45 suites passed, including the revised legacy heading expectation, all 68 elliptical answer partitions, checkbox evidence and the one-time Worker migration. Screenshots rendered on desktop and phone. Live verification matched all 87 Product Spec blocks byte-for-value and confirmed that other fields on those records stayed intact.
- Packaging: The Sites helper included two pre-existing local exports in a Sites-only commit. Restored the mirror to the approved commit, kept the local copies, and published the clean version. Version 78 was never deployed. The exports were outside the deployment archive and GitHub main.
- Claude Artifact: version 37 remains the previous release. Claude Code is responsible for synchronizing the 87 rebuilt elliptical spec blocks and republishing.
- Practice data: not exported (owner decision).

## 2026-11-17: Codex — Rebuild all elliptical Product Specs on the SF-E326015WT template

- Pulled and verified `5dae080` (Claude Artifact version 37) before reading the treadmill rebuild and audit.
- Rebuilt 87 ellipticals on the 68-field master. 55 have a matching spec sheet. The final audit records 1,927 sheet values, 666 SHF fallbacks, 3,323 Unavailable, 105 replacements, 2 clears, no Yes/No flips, 2 ambiguous checkbox rows, 36 old values for fields retired by the template and 145 unmapped row occurrences. Three certification placeholders were excluded after the preview. Steps with no identified minimum or maximum remain Unavailable.
- The Worker replaces matching elliptical blocks once after all prior fills, retaining non-spec fields. Product Spec and Spec Search use the audited values, and all 68 fields partition the category across their answer counts. The Artifact build minifies local script identifiers to stay within its page limit.
- Verification: The fresh workbook extraction reproduced the committed audit. Focused tests and app screenshots passed. Full test and Site results follow.
- Claude Artifact: awaiting Claude Code sync after version 37.
- Practice data: not exported (owner decision).

## 2026-11-17: Claude Code — treadmill checkbox answers; Artifact version 37
- Owner found SF-T7945 Bluetooth shown as Unavailable although its newest sheet has NO ticked (row 25). Cause: older spec-sheet forms answer YES/NO rows with Excel checkbox controls stored in the sheet's VML drawing, not in cells, so the rebuild never read them; "BLUETOOTH COMPATIBLE" and "HEART RATE SENSORS" labels were also unmapped.
- Changes: new scripts/sheet_checkboxes.py; scripts/rebuild-treadmill-specs.py takes the ticked box (plus detail text, e.g. "Yes (SUNNY APP)", "Yes, Front") as the sheet answer, ignores rows with both YES and NO ticked, drops "If YES, ..." text on a No, keeps only the app name for Bluetooth type. Rebuilt from the pre-rebuild data so the audit keeps the full history (3,746 values from sheets, 898 from ISV, 3,313 Unavailable; 207 replaced, 24 cleared vs the original data). Versus 8a3fb5e's parent: 382 values in 42 treadmills changed, 278 newly filled. Six Yes/No answers flipped to the sheet's tick (checked by hand): SF-T7945 SMART and SF-T7909 shock absorption → No, SF-T7945 soft drop → Yes, 20740 foldable/soft drop → No, SF-T7705 transport wheels → No. .xls and .docx sheets have no checkbox controls read (none needed so far).
- Site: worker one-time key renamed to treadmill-master-template-20261117, so the Site replaces treadmill specDetails once with these values whether or not the 20261116 replace already ran.
- Tests: tests/treadmill-master.spec.cjs checks the checkbox answers. All 44 tests/*.spec.cjs passed with installed Chrome through a local preload (off-sunny-isv takes about 16 minutes on this PC); screenshots regenerated.
- Claude Artifact: 42 treadmill items rewritten (pinned writes), all 109 read back equal to the repo; PUBLISHED version 37 (id 1794938395-c82a) built at 8a3fb5e; reference documents unchanged.
- Private Site: not published. Codex to publish from 8a3fb5e or later.
- Practice data: not exported (owner decision).
## 2026-11-17: Claude Code — treadmills on the SF-T725095 master template; Spec Search answers add up; Artifact version 36
- Received first: nothing new from Codex since b08a73f.
- Owner request: (1) every treadmill's Product Spec follows "SF-T725095 Treadmill draft Spec dated 9.28.2026.xlsx" (73 fields, master order); each value from the model's newest-modified spec sheet, else ISV 4.0, else left empty (shown as Unavailable). (2) Spec Search answers must add up to the category total (Wi-Fi showed Yes 21 + No 3 of 109).
- Changes: scripts/rebuild-treadmill-specs.py rebuilds the 109 treadmills (82 have a sheet; 3,262 values from sheets, 1,104 from ISV, 3,591 field slots Unavailable; 185 values replaced, 31 cleared — all listed in data/specifications/treadmill-master-audit.json). Template in data/specifications/templates.json and the app constant. Spec Search: a product with no value lands in an "Unavailable" answer and every answer shows its count (treadmill Wi-Fi: Yes 23 + No 3 + Unavailable 83 = 109); this applies to every field and category. 8730/8730G and 25 other models have no spec sheet, so only ISV values remain.
- Site: server/worker.js rebuildTreadmillSpecs replaces stored treadmill specDetails once (catalog_meta key treadmill-master-template-20261116), after fillAuditedSpecGaps. Other categories untouched.
- Tests: new tests/treadmill-master.spec.cjs and tests/spec-search-totals.spec.cjs; spec-search, treadmill-specifications, v2-spec-details and master-spec-fill updated for the rebuilt treadmills. All 44 tests/*.spec.cjs passed with installed Chrome through a local preload; screenshots checked at desktop and phone width.
- Claude Artifact: 109 treadmill items rewritten (pinned writes) and read back equal to the repo; PUBLISHED version 36 (id 1794934752-f941) from dist/artifact/index.html built at de748e2; reference documents unchanged.
- Private Site: not published. Codex to publish from de748e2 (the one-time treadmill replace runs on first load).
- Practice data: not exported (owner decision).
## 2026-11-16: Claude Code — version stamp in the sidebar and feedback; Artifact version 35
- Received first: b08a73f and d0f049f (Codex: expanded Spec Search fields and separate dimension inputs; Site version 77), with trailers and HANDOFF entries.
- Changes (owner decision, brief agreed with the owner): the sidebar bottom shows "v<commit date> · <short commit> · Site|Artifact", e.g. "v2026.11.16 · 4ff3ce5 · Artifact". scripts/version.mjs reads `git log -1` at build time; scripts/build.mjs and scripts/build-artifact.mjs stamp the APP_VERSION constant in app/index.html (empty in the source, shown as "v dev" in previews). Tooltip shows the commit time in the viewer's local time; clicking copies the stamp ("Version copied"). New feedback sends the stamp; migration 0006 adds public_feedback.version (nullable, max 80 characters checked in the Worker); the admin feedback lists show it under the time. On phones the stamp sits below the Categories button.
- Builds need git on PATH to stamp; without it they show "v dev".
- Tests: new tests/version-stamp.spec.cjs; two feedback tests now name their insert columns because the table has a fourth column. All 42 tests/*.spec.cjs passed with installed Chrome through a local preload; header-stacking first failed by 1px at 480px height, fixed by tightening the stamp's spacing. Screenshots checked at 1440px and 390px.
- Claude Artifact: PUBLISHED version 35 (id 1794876477-69b2) from dist/artifact/index.html built at 4ff3ce5; no data changes.
- Private Site: not published; PUBLIC version 77 from b08a73f. Codex to publish with migration 0006 (the Site stamp will show the commit Codex builds from).
- Practice data: not exported (owner decision).
## 2026-11-16: Codex — Publish expanded Spec Search

- Public Site: version 77 from `b08a73fec978f90cf5624b8fb3f379d26b54e68e`, deployment `appgdep_6afb98c7b0f48191a4e0bffefe105bde`.
- Verification: All 41 test suites passed. Chrome verified shipping suggestions in both sources, stable table rows while typing, and 38 treadmill matches at 26 in width ±10%.
- Claude Artifact: awaiting Claude Code publication.
- Practice data: not exported (owner decision).

## 2026-11-16: Codex — Expand Spec Search titles and dimensions

- Changes: Find a field searches the displayed Product Spec and ISV headings and shows all matches. Mapped ISV fields use reconciled values, and ISV-only fields remain labeled ISV when switching sources. Dimensional fields accept optional Length, Width and Height values with shared units and tolerance.
- Files: `app/index.html`, `tests/spec-search.spec.cjs`, `scripts/build-artifact.mjs`. Artifact CSS whitespace is minified to retain the existing page size limit.
- Verification: Focused title, dimension, comparison and Artifact build checks passed. Full suite and publication results follow.
- Claude Artifact: awaiting Claude Code publication.
- Practice data: not exported (owner decision).

## 2026-11-16: Claude Code — git pull: Codex Site versions 64–75; Artifact version 34
- Received: 24 Codex commits (c2e32e3..3647eb4), all with Agent trailers and HANDOFF entries: catalog search across all products, live Spec Search with Excel export and per-filter sources, ISV values reconciled to Product Spec values (shown with "(From Product Spec)"), Compare and sidebar style updates. build-artifact.mjs now minifies the page script with esbuild (devDependency). No catalog data changed. Test changes match the documented behavior (ISV/Product Spec reconciliation, deep-link source filter); new tests/spec-search.spec.cjs. Both runtime paths intact.
- Tests: all 41 tests/*.spec.cjs passed with installed Chrome through a local preload; npm run screenshots passed.
- Claude Artifact: PUBLISHED version 34 (id 1794871503-b293) from dist/artifact/index.html built at 3647eb4. No catalog data changed since version 33, so no item writes; reference data unchanged (27 documents identical). Not checked in the signed-in viewer.
- Private Site: PUBLIC version 75 from f23bee7 (Codex); nothing to publish.
- Practice data: not exported (owner decision).
## 2026-11-16: Codex — Publish Find a field performance fix

- Public Site: version 76 from `11961cf2663492814e8e9e13d22b168ed2f78de5`, deployment `appgdep_6afb90a15948819185ca21f1fa68acb7`.
- Verification: All 41 suites passed. The archive suite used a free port after port 4187 was occupied. Live Chrome verified suggestions without rebuilding the 886 product rows and measured median input handler time of 0.3 ms for Product Spec and 0.2 ms for ISV.
- Claude Artifact: awaiting Claude Code publication.
- Practice data: not exported (owner decision).

## 2026-11-16: Codex — Make Find a field typing responsive

- Changes: Refresh suggestions independently of the results table, and reuse the category's ISV field lookup. Canceling a numeric preview still restores the committed results.
- Files: `app/index.html`, `tests/spec-search.spec.cjs`.
- Verification: Chrome with 889 products measured median synchronous input processing of 0.3 ms for Product Spec and 0.4 ms for ISV, down from 1,233.9 ms and 1,172.7 ms. The Spec Search regression and screenshots passed. Full suite and publication results follow.
- Claude Artifact: awaiting Claude Code publication.
- Practice data: not exported (owner decision).

## 2026-11-16: Codex — Publish reversed sidebar colors

- Public Site: version 75 from `f23bee70d0b5eef83278e008d4c020c559eebc80`, deployment `appgdep_6afb8af200508191abee0c6957011015`.
- Verification: All 41 test suites passed. Live Chrome verified matching primary colors and view switching on desktop and phone.
- Claude Artifact: awaiting Claude Code publication.
- Practice data: not exported (owner decision).

## 2026-11-16: Codex — Match the active sidebar selector to Update comparison

- Changes: The active sidebar view uses the same foreground, background and border colors as Update comparison.
- Files: `app/index.html`.
- Verification: Full test and publication results follow.
- Claude Artifact: awaiting Claude Code publication.
- Practice data: not exported (owner decision).

## 2026-11-16: Codex — Publish the active sidebar highlight

- Public Site: version 74 from `1faddaaf42486666e1452c4dac5b47c45b0178dc`, deployment `appgdep_6afb864d69b481918c0021d8af0a18e4`. Public access retained.
- Verification: All 41 test suites passed. Live Chrome verified view selection and deep links on desktop in both color schemes and on phone.
- Claude Artifact: awaiting Claude Code publication.
- Practice data: not exported (owner decision).

## 2026-11-16: Codex — Highlight the active sidebar view

- Changes: The section selector or Spec Search gets the accent tint only when it represents the current view. The catalog source button retains the neutral selector style and displays the chosen source.
- Files: `app/index.html`.
- Verification: Chrome passed desktop light, desktop dark and phone checks for switching views and opening direct links. Desktop and phone previews rendered successfully. Full test and publication results follow.
- Claude Artifact: awaiting Claude Code publication.
- Practice data: not exported (owner decision).

## 2026-11-16: Codex — Publish the Compare controls update

- Public Site: version 73 from `a196236a77d7d1ea2fd9802f2689cee446ab27d5`, deployment `appgdep_6afb7fcb54e081919710c666464044f4`. Public access retained.
- Verification: All 41 test suites passed. Chrome verified the live selector, keyboard behavior and confirmation states in both desktop color schemes.
- Claude Artifact: awaiting Claude Code publication.
- Practice data: not exported (owner decision).

## 2026-11-16: Codex — Update the Compare selector and confirmation styles

- Changes: The full Compare box is interactive and shows the app's accent tint when selected. Confirm comparison uses a subdued surface, then Update comparison uses the existing primary button style.
- Files: `app/index.html`.
- Verification: Checked both desktop color schemes in Chrome, including keyboard focus, selection and confirmation. Desktop and phone previews rendered successfully. Full test and publication results follow.
- Claude Artifact: awaiting Claude Code publication.
- Practice data: not exported (owner decision).

## 2026-11-16: Codex — Publish the Spec Search sidebar update

- Public Site: version 72 from `340c5563a718d7a64a4cd41a85c1ce6af92562cd`, deployment `appgdep_6afb6ba07e448191b2ee5f9d8a4ef185`. Public access retained.
- Verification: All 41 suites passed. Desktop and phone screenshots rendered, and Chrome confirmed the updated button opens Spec Search on the public Site.
- Claude Artifact: awaiting Claude Code publication.
- Practice data: not exported (owner decision).

## 2026-11-16: Codex — Distinguish the Spec Search button from sidebar menus

- Changes: Gave the Spec Search button a distinct background with a lighter shade in dark mode and removed its arrow. It still opens Spec Search directly.
- Files: `app/index.html`.
- Verification: Chrome verified the button's appearance and keyboard and pointer behavior in both color schemes. Desktop and phone screenshots rendered successfully. Full suite and Site publication results follow.
- Claude Artifact: awaiting Claude Code publication.
- Practice data: not exported (owner decision).

## 2026-11-16: Codex — Publish Product Spec precedence and immediate source switching

- Public Site: version 71 from `0bfbee6350ae0ed82541ce05827897d00fbf3676`, deployment `appgdep_6afb65f3c92c81918e518efd520cee88`. Public access retained.
- Verification: All 41 suites and desktop and phone previews passed. Live Chrome returned the same 23 Wi-Fi Yes products after switching to ISV and starting a fresh ISV search. Rowers Device holder offers No in ISV mode. The Excel workbook confirms the ISV selection and actual value provenance.
- Claude Artifact: awaiting Claude Code publication.
- Practice data: not exported (owner decision).

## 2026-11-16: Codex — Reconcile mapped ISV values with Product Spec

- Changes: Changing the Spec Search source immediately reruns active filters with the selected source label and preserves choices, units and tolerances. Both modes use the reconciled value: Product Spec wins for available mapped values, with valid ISV values filling Product Spec gaps. Match notes and Excel identify the actual value source.
- ISV: Single and comparison views use Product Spec to fill blanks and correct discrepancies, with provenance and the original discrepancy highlight. The workbook snapshots were preserved. Unknown data remains unknown.
- Audit: Checked 27,378 mapped fields across all 11 categories. Rowers Device holder offers No through explicit Product Spec data. Wi-Fi Yes produces consistent results across source switches.
- Verification: Focused Chrome checks passed for source switching, Excel provenance and corrected measurement displays. Public Site publication verification follows. Claude Artifact is awaiting Claude Code publication.
- Practice data: not exported (owner decision).

## 2026-11-16: Codex — Publish Spec Search choice and match-section fixes

- Public Site: version 70 from `c79787d305f9709f8ee3999b1e274a0d48f68ddd`, deployment `appgdep_6afb5e1462e481918470aecb297f3d2a`. Public access retained.
- Verification: All 41 suites passed after correcting the focused test for alphabetical ordering and CSS capitalization. Desktop and phone previews passed. Live Chrome confirmed unique Device holder options, Bottle holder No only in Product Spec, and the shaded match section in single Product Spec, single ISV and comparison.
- Claude Artifact: awaiting Claude Code publication.
- Practice data: not exported (owner decision).

## 2026-11-16: Codex — Deduplicate Spec Search values and highlight match evidence

- Changes: Spec Search groups equivalent answer labels and canonicalizes Yes/No casing. Both sources show only answers present in the selected category. The lightly shaded Spec Search matches section now also appears on single-item Product Spec and ISV dialogs.
- Audit: Checked 528 category, source and field combinations and collapsed 231 duplicate labels. In Product Spec, Ellipticals Device holder has iPad Holder, No and Yes; Bottle holder has only No. The matching ISV fields retain their own observed values.
- Public Site: publication verification follows. Claude Artifact: awaiting Claude Code publication.
- Practice data: not exported (owner decision).

## 2026-11-16: Codex — Publish source-specific Spec Search

- Public Site: version 69 from `ee2ffd191fc4276970f4ea35c7d3b6c60279cdff`, deployment `appgdep_6afb503473f481919311dabcaec909d0`. Public access retained.
- Verification: All 41 suites and desktop and phone preview flows passed. Live Chrome combined Product Spec deck width at ±15% and ISV Bluetooth Yes, verified Yes/No choices for Bluetooth and Wi-Fi, and confirmed source and tolerance in the downloaded Excel workbook.
- Claude Artifact: awaiting Claude Code publication.
- Practice data: not exported (owner decision).

## 2026-11-16: Codex — Add source-specific, field-first Spec Search

- Changes: Category, source and field search appear together on desktop. Each confirmed filter keeps its own Product Spec or ISV source. Field suggestions match titles, Bluetooth and Wi-Fi offer only Yes and No, and detail dialogs keep source wording.
- Measurements preview as typed and support unit conversion with a default ±10% tolerance, adjustable to 5%, 10%, 15% or 20%. Search phrases can prefill measurements. Excel records the source and tolerance for confirmed filters and exports only their matches.
- Verification: Focused Chrome regression passed for combined sources, source-only eligibility, connectivity normalization, units, tolerance, comparison, category persistence, mobile layout and Excel. The Artifact compacts syntax at build time to keep the existing size limit.
- Public Site: publication verification follows. Claude Artifact: awaiting Claude Code publication.
- Practice data: not exported (owner decision).

## 2026-11-16: Codex — Publish retained filters and muted source notes

- Public Site: version 68 from `ffaede27ac03029ba6fdc0decd77fbcdcaf6e667`, deployment `appgdep_6afb3d108f008191a62e8b5eb7327a36`. Public access retained.
- Verification: All 41 suites and desktop and phone previews passed. Live Chrome confirmed repeated category changes retain the Bluetooth filter, Clear all appears first and clears it, and the ISV note is parenthetical and borderless.
- Claude Artifact: awaiting Claude Code publication.
- Practice data: not exported (owner decision).

## 2026-11-16: Codex — Keep Spec Search filters across categories and soften source notes

- Confirmed filters persist across category changes. Clear all appears at the start of the filter row and clears every filter and the search input.
- ISV and Product Spec show their source notes in muted parentheses without outlines, including comparisons and filter-match evidence.
- Verification: Focused Chrome checks passed for repeated category changes, Clear all and source labels. The Artifact build stayed below its size limit.
- Public Site: publication verification follows. Claude Artifact: awaiting Claude Code publication.
- Practice data: not exported (owner decision).

## 2026-11-16: Codex — Publish ISV and Spec Search consistency fix

- Public Site: version 67 from `26ccf61d6f1e01e2f7233b4b20a9fe8778bada80`, deployment `appgdep_6afb367db30c8191a752093b3d9aa9e2`. Public access retained.
- Verification: All 41 suites passed. Desktop and phone previews passed. Live Chrome reproduced the four-model Bluetooth search and confirmed both missing entries now show Yes with From Product Spec; the two populated workbook values were preserved.
- Claude Artifact: awaiting Claude Code publication.
- Practice data: not exported (owner decision).

## 2026-11-16: Codex — Align Spec Search with Product Spec and ISV comparisons

- Changes: Unified Product Spec value resolution across search and detail views, including blank placeholders and incline fallbacks. Single and compared ISV views display mapped Product Spec values in blank ISV cells with a source badge. Existing ISV values and discrepancy highlights are retained. Both comparison views show active Spec Search match evidence.
- Audit: Checked 27,378 mapped product fields across all 11 categories. Found 2,686 eligible blank ISV cells across 424 products and 77 fields. Catalog and workbook data were not edited.
- Verification: Chrome regression covers the reported Bluetooth models in single-item ISV and in both comparisons. The smaller Claude Artifact build remains within its size limit.
- Public Site: publication verification follows. Claude Artifact: awaiting Claude Code publication.
- Practice data: not exported (owner decision).

## 2026-11-13: Codex — Publish the unified Spec Search layout

- Public Site: version 66 from `8dca4dd373c2367930b8dab24903bb38ce6104ac`, deployment `appgdep_6af7bd9c16f0819198b085c7d20b8064`. Public access retained.
- Verification: All 41 suites and desktop and phone preview flows passed. Production Chrome confirmed matching Catalog headers, the 6 px sidebar gap, side-by-side Category and search on both widths, three live Wi-Fi and 20-inch-deck matches, and an Excel download.
- Claude Artifact: awaiting Claude Code publication.
- Practice data: not exported (owner decision).

## 2026-11-13: Codex — Align Spec Search with the Catalog layout

- Changes: Catalog and Spec Search controls now have a consistent gap. Category and the spec input sit on one row. Spec Search covers all product sources with no separate source dropdown.
- Results: Spec Search uses the existing catalog table, column order, image viewer, resource links, sorting and comparison. Matching values are shown inside Product info. Excel follows the shared row and column order and retains confirmed search criteria.
- Verification: Focused Chrome test passed for both widths, shared table, combined filters, Compare and Excel export. Standard desktop and phone previews passed.
- Public Site: publication verification follows. Claude Artifact: awaiting Claude Code publication.
- Practice data: not exported (owner decision).

## 2026-11-13: Codex — Publish Spec Search and Excel export

- Public Site: version 65 from `5532ffd2f8bb10a056420c39d54e68ff72cfa070`, deployment `appgdep_6af7b834ab108191b747c6d495daae99`. Public access retained.
- Verification: All 41 suites passed after fixes for Artifact build size and Catalog header scoping. Desktop and phone previews passed. Live Chrome narrowed 78 treadmills to two using deck width at least 14 in plus manual incline. The live Excel file read back with both matching rows and both confirmed filters.
- Claude Artifact: awaiting Claude Code publication. Reference data version unchanged.
- Practice data: not exported (owner decision).

## 2026-11-13: Codex — Add live Spec Search and Excel export

- Changes: Added the third sidebar control, Spec Search. Search is live across all 11 category templates with optional catalog-source scope, keyboard suggestions, AND filters, matching values, labeled ISV fallbacks and side-by-side Product Spec comparison. Category changes clear the active filters.
- Excel: The browser exports confirmed matches in the displayed sort order, with Results and Filters tabs. Image and resource URLs are included as text. Verified an exported workbook with openpyxl.
- Build: Artifact JavaScript whitespace is compacted with the esbuild version already present in the lockfile to stay under the existing 300,000-character test limit. The reference document version is unchanged.
- Verification: Added focused Chrome coverage for deck width, manual incline, Wi-Fi, unit equivalence, source switching, comparison, phone layout and confirmed-only export. Desktop and phone preview flows passed.
- Public Site: publication verification follows. Claude Artifact: awaiting Claude Code publication.
- Practice data: not exported (owner decision).

## 2026-11-13: Codex — Publish global catalog search

- Public Site: version 64 from `c2e32e37f6368b329bbedb72f9607d7f1d68030e`, deployment `appgdep_6af7a98710e481918bc423d7b06ed5a6`. Public access retained.
- Verification: all 40 suites passed, with desktop and phone previews. Production Chrome confirmed All products by default, SF-A026006 in suggestions and results from Current website / Treadmills, and restoration of the 23 treadmill rows on clear.
- Claude Artifact: awaiting Claude Code sync.
- Practice data: not exported (owner decision).

## 2026-11-13: Codex — Default to All products and search across the catalog

- All products is the default for the base URL. Explicit source URLs still work. Search suggestions and results use every loaded product across sources and categories. Clearing search restores the browsing filters; confirming Compare still shows all selected products.
- Regression coverage finds SF-A026006 from Current website / Treadmills and restores that view on clear. The Current website ISV test now explicitly selects its intended source. Both Site and Claude runtime paths are retained.
- Public Site: publication verification follows. Claude Artifact: awaiting Claude Code sync.
- Practice data: not exported (owner decision).

## 2026-11-13: Claude Code — git pull: Codex spec gap fill (Site 63); Artifact version 33
- Received: b4f0af1 and 07925d7 (Codex, trailers and HANDOFF entries present): 894 blank Product Spec fields filled on 178 products from the Master SPEC SHEET folder with cell evidence (audit data/specifications/master-spec-gaps-20261113.json); catalog table reads the source-backed max user weight when the numeric column is blank; Site Worker blank-only backfill. Test change in v2-spec-details only accounts for the backfilled fields. Both runtime paths intact.
- Tests: all 40 tests/*.spec.cjs passed with installed Chrome through a local preload; npm run screenshots passed.
- Claude Artifact: PUBLISHED version 33 (id 1794613969-b47f) from dist/artifact/index.html built at 07925d7. Read all 889 items first; the 178 changed records' specDetails in the Artifact equalled the previous repository version, so they were updated with pinned writes (only specDetails changed; no keys removed). Reference data unchanged (27 documents identical). Read back: 889 items equal the repository apart from the four known owner edits, the Artifact's /_blob picture links and the Site-only priceSource label. Not checked in the signed-in viewer.
- Private Site: PUBLIC version 63 from b4f0af1 (Codex); nothing to publish.
- Practice data: not exported (owner decision).
## 2026-11-13: Codex — Publish catalog specification gap fill

- Public Site: version 63 from `b4f0af175660780791c76cde2ebe06ff9883cf53`, deployment `appgdep_6af79ea083ac8191b4547f5ce4d0fa51`. Public access retained.
- Verified: all 40 suites passed after correcting category template order. Desktop and phone screenshot flows and the production build passed. Live API verified 894 fields on 178 products and exact preservation of all other values across 886 records. SF-A026006 shows 300 lb in the catalog and Product Spec.
- Claude Artifact: catalog sync and publication pending with Claude Code.
- Practice data: not exported (owner decision).

## 2026-11-13: Codex — Fill catalog gaps from the Master SPEC SHEET folder

- Changes: Audited 1,032 source files against the 886 live catalog records. Found exact model-cell matches for 614 matching live and canonical records and filled 894 blank Product Spec fields on 178 products, including 32 maximum-user-weight values. SF-A026006 uses 300 lb from the final sheet (Specs!B15). The catalog table reads the source-backed weight when its numeric column is blank.
- Files: Catalog JSON and `data/specifications/master-spec-gaps-20261113.json` record accepted values and cell evidence. The Site Worker applies an idempotent, blank-only update to existing matching items. It preserves live edits and never inserts an item.
- Verification: Built the Site Worker, checked all accepted fields against the repository and live snapshot, verified the backfill preserves owner edits, and confirmed SF-A026006 in the catalog table and Product Spec dialog locally.
- Remaining: Draft-only, nonmatching and ambiguous values were left alone. The Claude Artifact needs a catalog sync and publication by Claude Code.
- Public Site: Publication verification follows.
- Practice data: not exported (owner decision).

## 2026-11-11: Claude Code — git pull: review Codex Site versions 51–62; Artifact version 32 with 889 products
- Received: 26 Codex commits (f253933..2205c4d), all with Agent trailers and HANDOFF entries: uploaded-image path fix, 15 owner photos, header stacking, spec unit wording simplified (estimated-unit labels removed; tests updated to match), comparison row highlighting and click-to-compare, desktop fit, usage analytics (resources, categories, click popups, migration 0005), and the ISV gap import (263 Off Sunny web models, 66 images). Both runtime paths (/api and window.claude) intact. No weakened assertions beyond the documented wording change.
- Tests: all 40 tests/*.spec.cjs passed with installed Chrome through a local preload; npm run screenshots passed (desktop and phone).
- Claude Artifact: PUBLISHED version 32 (id 1794438226-99ea) from dist/artifact/index.html built at 2205c4d. Read all 626 items first: the only app-only differences are the four known owner edits (sf-t722021, sf-t722076, sf-t724011, sf-t725067), kept. Uploaded 81 pictures (66 ISV-gap images, 15 owner photos) to the Artifact assets; created 263 item documents; updated the 15 owner-photo items' picture fields (pinned). Replaced all 27 reference documents (data version 2452b4a66ad1bd8d, pinned). Read back: 889 items equal the repository apart from those four edits, the Artifact's own /_blob picture links and the Site-only priceSource label; 27 of 27 reference documents identical. Not checked in the signed-in viewer.
- Private Site: PUBLIC version 62 from 78881a5 (Codex); main is 2205c4d plus this entry, no app changes since.
- Practice data: not exported (owner decision).
- Next steps: owner checks the Artifact while signed in; new images await practice-mode text review.
## 2026-11-11: Codex — Publish the ISV catalog reconciliation

- Public Site: version 62 deployed from `78881a5bdd018e470e095686ff0bcccf3395610c`, deployment `appgdep_6af4a6f6d7b88191ba781f950d83263c`. Public access retained.
- Verification: All 40 suites passed. Desktop and phone preview screenshots, both model searches and the production build passed. The live API returned all 263 new records, for 889 total, and all 626 existing records matched the prepublication snapshot. The live SF-B1001 image matched its verified asset hash.
- Workbook scope: 881 model entries on the Sunny Health & Fitness tab, representing 880 model identities after merging the confirmed same-ASIN spelling duplicate. Exact model aliases and unavailable resources are recorded in the import audit.
- Claude Artifact: awaiting Claude Code publication and catalog sync.
- Practice data: not exported (owner decision).

## 2026-11-11: Codex — Import Sunny models missing from the ISV catalog comparison

- Changes: Compared 881 model entries in ISV 4.0.xlsx SHF against the 626-model live Site. Added 263 missing models as Off Sunny web references, including SF-B1001 and SF-E1405. Two verified punctuation variants were already present. Other workbook tabs cover ZooVaa, Efitment and Aurora.
- Resources: 45 exact-model official images and 21 exact specification-sheet photos, 46 manual links including 15 official directory links, two standalone official assembly guides, and six exact product listings. Audit records source evidence, hashes, missing resources and rate-limited lookups. Public ISV fields are limited to identification and consumer specs. New images await practice-mode text review.
- Catalog safety: Checked the live catalog before import. It contains the owner-edited SF-DB01 row corresponding to the repository SF-DB01-55 row. The new import only inserts missing IDs and skips an existing SKU, preserving live edits. Images use pinned commit 09ed2918888594ad0eb6042321866a5d6994bc0e.
- Tests: Focused import and both-model search checks passed. Full release verification is in progress.
- Claude Artifact: awaiting Claude Code publication and catalog sync.
- Public Site: awaiting tested publication.
- Practice data: not exported (owner decision).

## 2026-11-11: Codex — Publish sortable product click popups

- Public Site: version 61 deployed from `7a27ae44c7751e9f10814abf12754262799c97e8`, deployment `appgdep_6af49afb5a108191b866f7533c76a67d`. Public access retained.
- Tests: All 39 suites passed. Desktop and phone preview captures and production build passed. An upgrade check preserved older telemetry dates through migration 0005.
- Click times: New telemetry captures receipt times. Existing daily records are displayed with date precision.
- Claude Artifact: awaiting Claude Code publication. Analytics remain Site-only.
- Practice data: not exported (owner decision).

## 2026-11-10: Codex — Add sortable click detail popups

- Changes: Removed the duplicate category table. View all clicks opens every matching product total in one popup. Category and all-product popups sort by most/fewest clicks or oldest/latest activity and show first/latest recorded activity.
- Time precision: Migration 0005 adds received timestamps to new telemetry. Historical daily aggregates remain intact and show day-only dates when complete timestamps are unavailable. Received times reflect server delivery, not the exact instant a user clicked.
- Files: app/index.html, server/worker.js, db/schema.ts, drizzle/0005_click_recorded_at.sql, migration journal and affected analytics tests.
- Tests: Focused grouping, all-product popup, count sorting, time sorting, historical fallback and feedback coverage passed. Full release verification in progress.
- Claude Artifact: awaiting Claude Code publication; analytics remain Site-only.
- Public Site: awaiting tested publication with migration 0005.
- Practice data: not exported (owner decision).

## 2026-11-10: Codex — Publish category analytics and feedback popup

- Public Site: version 60 deployed from `863d612eaca0c2184700c58801b67a4f09ac4c66`, deployment `appgdep_6af3c2b705748191b04e7e2ba09945fb`. Public access retained.
- Tests: All 39 suites passed. Build and desktop/phone preview captures passed, including category ranking, product detail and all-feedback popups.
- Feedback: Default report returns ten comments; View all loads all retained comments in the selected 7, 30 or 90 day period.
- Claude Artifact: awaiting Claude Code publication; analytics remain Site-only.
- Practice data: not exported (owner decision).

## 2026-11-10: Codex — Group public usage by category and compact feedback

- Changes: Replaced the wide product table with one total-click row per catalog category. A horizontal bar graph sorts by category or ranks total and individual resource counts. Category buttons open a compact per-product detail popup. Feedback defaults to the latest ten; View all comments loads all retained comments in the selected period into a scrollable admin-only popup.
- Files: app/index.html, server/worker.js and usage UI/feedback tests.
- Tests: Focused coverage passed for 11 rows, grouped totals, category details, resource ranking, default ten and all 105 comments, permission denial, escaped feedback, popup scrolling, focus restoration and mobile width. Full release verification is in progress.
- Claude Artifact: awaiting Claude Code publication; analytics remain Site-only.
- Public Site: awaiting tested publication.
- Practice data: not exported (owner decision).

## 2026-11-10: Codex — Publish expanded public usage analysis

- Public Site: version 59 deployed from `de2d813ca389496672f6c8a1f19f8904f88c0a63`, deployment `appgdep_6af3a3643c108191979d9e5e69e9ca3f`. Public access retained.
- Tests: All 38 suites passed. Build, 14 standard desktop/phone captures and new five-resource chart captures passed. Retry deduplication, new resource filters and independent chart heights were verified.
- Metrics: Product Spec and ISV openings and comparison confirmations start counting with this publication. Comparison uses are site-wide for the selected period. Admin activity is excluded.
- Claude Artifact: awaiting Claude Code publication; public analytics remain Site-only.
- Practice data: not exported (owner decision).

## 2026-11-10: Codex — Expand public resource and comparison analytics

- Changes: Track Product Spec and ISV openings alongside product pages, manuals and assembly guides. Daily resource series now plot independent counts on a shared scale, replacing cumulative stacked areas. Each confirmed comparison or update records one site-wide use. Internal comparison dialogs count only the product whose link was clicked. New metrics start at publication.
- Files: app/index.html, server/worker.js, scripts/build.mjs and analytics tests.
- Tests: Focused tests passed for independent chart heights, new resource opens, comparison confirmation, admin exclusion, duplicate-safe retry and filtering. Full release verification is in progress.
- Local preview: release checks in progress.
- Claude Artifact: awaiting Claude Code publication; public usage remains Site-only.
- Public Site: awaiting tested publication.
- Practice data: not exported (owner decision).

## 2026-11-10: Codex — Publish the fitted desktop catalog

- Public Site: version 58 deployed from `6cb66d590a31f9d32df48d69485e2ea2f1523215`, deployment `appgdep_6af39619c670819184f7388c8696f967`. Public access retained.
- Tests: All 37 suites passed, with no outer catalog scrolling at desktop viewport heights of 898, 650 and 480 px. Build and 14 desktop and phone captures passed.
- Claude Artifact: awaiting Claude Code publication.
- Practice data: not exported (owner decision).

## 2026-11-10: Codex — Fit the desktop catalog inside the window

- Changes: Removed the sidebar scope note and visually hid the Catalog source label while keeping the picker accessible. The wide desktop catalog fits the viewport with independently scrollable table and category list. Bulk edit controls reserve their own space. Mobile and compact windows retain page scrolling.
- Files: app/index.html, tests/header-stacking.spec.cjs and tests/feedback-performance-ui.spec.cjs.
- Tests: Focused desktop height, internal scrolling, bulk controls and mobile scrolling checks passed.
- Claude Artifact: awaiting Claude Code publication.
- Public Site: release verification in progress.
- Practice data: not exported (owner decision).

## 2026-11-10: Codex — Publish Compare row highlighting

- Public Site: version 57 deployed from `b34b699eff73be9012e9c5d405aaa1ac3cd92249`, deployment `appgdep_6af3876635b08191a974aa3e48ad7232`. Public access retained.
- Tests: All 37 suites passed, including highlight coverage in both themes. Build and 14 desktop and phone captures passed.
- Claude Artifact: awaiting Claude Code publication.
- Practice data: not exported (owner decision).

## 2026-11-10: Codex — Highlight rows in Compare mode

- Changes: Hover subtly highlights a comparison row. Selection keeps a stronger highlight across the row and frozen desktop columns in both themes. The checkbox controls the selected state.
- Files: app/index.html and tests/details-comparison.spec.cjs.
- Tests: Regression coverage checks hover, selected state after moving the pointer away, matching frozen cells and clearing selection in both themes.
- Claude Artifact: awaiting Claude Code publication.
- Public Site: release verification in progress.
- Practice data: not exported (owner decision).

## 2026-11-10: Codex — Publish catalog controls and spec unit formatting

- Public Site: version 56 deployed from `ea62bdd202f22eab1e757ab727543a391dffc1dc`, deployment `appgdep_6af3835fdd9481919c060fa392c8bbe9`. Public access retained.
- Tests: All 37 suites passed. The two ISV suites passed with localhost access after the default sandbox denied their fixture connections. Build and 14 desktop and phone captures passed. SF-E902 Step Height displays 7.52 in.
- Claude Artifact: awaiting Claude Code publication.
- Practice data: not exported (owner decision).

## 2026-11-10: Codex — Simplify spec units and comparison selection

- Changes: Product Spec and ISV use the same-field majority unit within the category when direct evidence is unavailable, then fall back to in, lb or ft³. Explicit units and source records are preserved. The Catalog Source picker uses the Catalog control’s styling and interaction, with a 6 px gap. Clicking a non-interactive part of a product row toggles its selection in Compare mode.
- Files: app/index.html and measurement and catalog-source UI tests.
- Tests: Build and focused SF-E902, row-selection, desktop hover and mobile picker checks passed. Two ISV suites required localhost access after the default sandbox denied it.
- Local preview: desktop and phone captures passed.
- Claude Artifact: awaiting Claude Code publication.
- Public Site: awaiting release verification.
- Practice data: not exported (owner decision).

## 2026-11-09 — Codex publishes simplified measurement wording

- Public Site version 55 deployed from `4f768ca5f0fc5348863a570d18cd56644f748149`, deployment `appgdep_6af264aac6348191b8da2ebb6e4449cc`.
- All 37 suites, the build and preview captures passed. Live dumbbell comparison and SF-E905SMART ISV retained units without the removed wording. The Sunny limit link remains visible.

## 2026-11-09 — Codex simplifies the measurement labels

- Removed the inline "(estimated unit)" wording from the shared measurement formatter used by Product Spec and ISV, including comparisons. The units still display and source values and comparison logic are preserved. The existing unverified-unit message and the SF-E905SMART published-limit link remain available.
- Updated the measurement and V2 source-display tests to check the simplified text and preserved values.

## 2026-11-09 — Codex publishes the header stacking fix

- Public Site version 54 deployed from `85aa189e44a001f7599f16515a86c84bc696e34e`, saved version `appgprj_6ac574cb8a248191bf83b10b05b0a7df~appgver_01c12702600c8191a9bd0308a5bfc435`, deployment `appgdep_6af2612628e88191807121e6db05452b`.
- All 37 suites, the build, and 14 preview captures passed. On the live T7 search, the same 268 px outer scroll reproduced the panel crossing behind the header. Hit-testing confirmed the header was on top after deployment. Claude Artifact awaits its own publication.

## 2026-11-09 — Codex fixes the sidebar overlapping the Sunny header

- The desktop sidebar could paint over the sticky Sunny header at the bottom of the outer page scroll. The header now uses the same higher layer at all widths, so the logo, background and search area stay in front.
- Added `tests/header-stacking.spec.cjs`. The test reproduces the outer scroll and verifies the header is on top at a point where the sidebar crosses behind it.

## 2026-11-09 — Codex publishes the owner photo import

- Public Site version 53 deployed from `31ac5e910ec1b5741ade02a7946d65daada66283`, saved version `appgprj_6ac574cb8a248191bf83b10b05b0a7df~appgver_db888fd1a9ec819182dad526a0cc8f69`, deployment `appgdep_6af25db597b8819191725456de21ac2d`.
- All 36 suites passed after the usage-chart test was corrected to wait for its resize redraw. The build passed. All 15 published image responses matched the source JPEGs, with desktop and phone thumbnail checks. The live comparison confirmed the existing SF-DB01 upload and all unrelated catalog data were preserved. Claude Artifact awaits its own image sync and publication.

## 2026-11-09 — Codex imports 15 owner-provided catalog photos

- Exact filename-to-model matches after removing the trailing photo number: NO. 042, NO. 055, NO. 056, NO. 057, NO. 069, NO. 072, NO. 076, NO. 079, NO. 085, NO. 087, OBC-86, SDSN-20, STBB-60, STCB-47 and STW-001Y. The folder's dumbbell WebP was skipped because live SF-DB01 already had the upload.
- All 15 were missing images in the live catalog. Normalized them to 1200 × 900 JPEGs, checked the contact sheet, and pinned the image revision to `7fe18e46fe51e084a663fe70e3a37802341c7d20`. Image masks remain unchecked for practice.
- One-time Site backfill matches row ID, exact SKU and source. It fills only records with neither an image URL nor an upload ID. It cannot recreate deleted records. The new regression covers those guards, pinned JPEG serving, and idempotency.

## 2026-11-09 — Codex publishes the uploaded-image fix

- Public Site version 52 deployed from `46f13f9818121e2063e6c179ba41bf98ab120d11`, saved version `appgprj_6ac574cb8a248191bf83b10b05b0a7df~appgver_395670d926348191a44a693b6088f243`, deployment `appgdep_6af259b3949c8191a2d0da27663de0bd`.
- All 35 suites, the build, and 14 preview captures passed. Live SF-DB01 thumbnail and picture viewer decoded the saved 750 × 750 WebP at 1440 px and 390 px. No upload replacement was needed. Claude Artifact remains on v31 pending its own publication.

## 2026-11-09 — Codex fixes the saved SF-DB01 upload display

- The Site record `off-sunny-sf-db01` already had a valid WebP asset ID and an empty image URL. Its stored image returned HTTP 200 through the Site's asset endpoint. The browser had been requesting the Artifact-only blob path.
- Image resolution now uses the active runtime for saved asset IDs. The thumbnail, picture viewer, editor, and other image consumers use the same resolver. Existing explicit image URLs retain their behavior. No catalog record or upload migration was needed.
- Added `tests/uploaded-image-path.spec.cjs` to verify saved asset IDs in the catalog and picture viewer in both runtimes.

## 2026-11-09 — Codex publishes Claude Code’s master spec fill

- Public Site version 51 deployed from `d54c2c84ca22c3b91bb8aa743d5eb7bfbc3bede6`, saved version `appgprj_6ac574cb8a248191bf83b10b05b0a7df~appgver_542b11c0acb88191b7a1619c148b9f62`, deployment `appgdep_6af24f6cf8ec81919aeef978110dd5e4`. Claude Artifact version 31 was previously published by Claude Code.
- All 34 test suites, build and 14 preview captures passed. Live API verified all 640 fills and 10 owner-reviewed replacements across 626 products and preserved unrelated data. Live Product Spec displayed micro-adjustable wording. The older Artifact v30 documentation-only commit `9722f48` lacked an Agent trailer.

## 2026-11-09: Claude Code — owner chose spec sheet values for the 10 differences
- Changes: SF-RW525023 (product weight, shipping weight, dimensions), NO. 112 and NO. 113 (product weight), OB-20 (product weight, shipping weight, dimensions) and OB-48 (product and shipping weight) now use the newest spec sheet value with cell evidence; each record's notes keep the replaced value. Audit moves them to appliedConflicts. Worker applies them once on the Site (catalog_meta key spec-sheet-decisions-20261109) only where the stored value is still the replaced one, so later edits stay.
- Files: scripts/apply-spec-conflicts.py; data/rowers.json; data/off-sunny-web/items.json; data/specifications/master-fill-audit.json; server/worker.js; tests/master-spec-fill.spec.cjs; tests/v2-spec-details.spec.cjs; HANDOFF.md
- Tests: full run 33 of 34 passed; v2-spec-details failed because it checked SF-RW525023's decided fields against V2 evidence. It now leaves out the decided fields like the filled ones, and passes.
- Claude Artifact: page unchanged (version 31). The 5 item documents were checked unchanged from the repository first, updated with pinned writes, and read back equal; no other field changed.
- Private Site: not published; Codex to publish.
- Next steps: Codex "git pull", then publish the Site.
## 2026-11-09: Claude Code — spec fill corrected: newest modified file only, product weight before net weight
- Changes: owner checked SF-XF920021 (sheet PRODUCT WEIGHT 219.8 lb, not NET WEIGHT Box 1) and SF-B2715 (newest file says flywheel "No" = not available). The fill now reads only the most recently modified matching file; an explicit No / N/A there leaves the field unavailable, and ISV 4.0 is used only when that file has no such field. Product weight prefers the PRODUCT WEIGHT row over NET WEIGHT. Rerun from 9722f48 data: 640 fields filled (290 spec sheet, 350 ISV), 114 unavailable, 10 differences left for the owner. Versus the first run, 27 values on 12 products changed.
- Files: scripts/fill-master-specs.py; data/*.json; data/off-sunny-web/items.json; data/specifications/master-fill-audit.json; HANDOFF.md
- Tests: 33 of 34 passed on the first run; tests/master-spec-fill.spec.cjs failed because SF-T724012 keeps the sheet text "see the right table" for deck height. The test now accepts that text; it passes, and the other 33 are unchanged since that run.
- Claude Artifact: version 31 page unchanged; the 12 changed item documents had specDetails cleared and rewritten (pinned), then read back equal to the repository with no other field changed.
- Private Site: not published; the fill migration (master-spec-fill-20261109) has not run yet, so it applies these corrected values. Codex to publish.
- Next steps: Codex "git pull", then publish the Site; owner decides the remaining differences.
## 2026-11-09: Claude Code — requested spec fields from Master SPEC SHEET, then ISV 4.0; Artifact version 31
- Changes: owner decisions — (1) only the fields from the 2026-10-28 feedback: product weight, shipping weight and product dimensions for every product; treadmills also deck-to-floor height, running belt and carton dimensions; indoor bikes also carton dimensions, Q-factor, flywheel weight and inseam; (2) fill only empty fields and list differences; (3) latest date in the file name wins; (4) "stepless" resistance shows as "micro-adjustable" in the Product Spec and ISV dialogs (display only; stored text unchanged). Filled 643 fields on 196 products: 305 from spec sheets (exact model cell), 338 from ISV 4.0. 111 fields have no value in either source and stay Unavailable; 14 spec-sheet values differ from the app and were not changed. All in data/specifications/master-fill-audit.json. Worker fills empty fields once on the Site (catalog_meta key master-spec-fill-20261109), keeping app edits.
- Files: data/*.json; data/off-sunny-web/items.json; data/specifications/master-fill-audit.json; app/index.html; server/worker.js; scripts/fill-master-specs.py; tests/master-spec-fill.spec.cjs; tests/v2-spec-details.spec.cjs; HANDOFF.md
- Tests: all 34 tests/*.spec.cjs passed with installed Chrome through a local preload. Worker gzip 9,357,017 bytes.
- Claude Artifact: PUBLISHED version 31 (id 1794262728-2d9e) built from 31bb43f; the page differs from version 30 only by the wording lines. 196 item documents got the new specDetails (each checked unchanged from the repository first, pinned with if_version) and were read back equal; no other field changed. Not checked in the signed-in viewer.
- Private Site: not published; Codex to publish.
- Practice data: not exported (owner decision).
- Remaining issues: owner to decide the 14 differences; two Excel lock files (~$FA-7966/7967) were skipped.
- Next steps: Codex "git pull", then publish the Site.
## 2026-11-09 — Claude Code publishes Artifact version 30

- Synced to `0f279cb` and reviewed Codex's commits since `1bdff3d`: 136 Mastersheet models imported (626 products in total), 113 verified pictures, side-by-side Product Spec/ISV comparison dialogs, verified and estimated measurement units. Test changes only exclude the new import cohort or accept unit-formatted display of the same numbers; no checks were removed.
- Tests: all 33 suites pass (run from a container copy with local Chromium/Playwright paths).
- Claude Artifact: version 30 (id `1794252660-95ea`) published from `dist/artifact/index.html` built at `0f279cb`; reference data version `25aefacef78101fc` (27 documents, 6 new) written with `if_version` pins; 136 new `items` documents created and 113 pictures uploaded to the Artifact assets. Existing Artifact items were not changed.
- Private Site: not touched by Claude Code; per the entry above it runs `8154980` (version 50), which matches `main` in app code.

## 2026-11-09 — Codex publishes estimated measurement units

- Public Site version 50 deployed from `8154980081ab2e19e46aa341edcc1f5ea9036f61`, saved version `appgprj_6ac574cb8a248191bf83b10b05b0a7df~appgver_2cf4794b2b2481919b3914a98b422811`, deployment `appgdep_6af21a44e1d4819188696fb285c83d6f`.
- All 33 test suites and standard screenshots passed. The live single-product ISV dialog and the three-model comparison at 1440 px and 390 px showed the estimated SF-E905SMART value and the link to Sunny's 220 lb limit. All three columns fit. Claude Artifact version 29 awaits its own publication.

## 2026-11-09 — Codex infers measurement units from catalog evidence

- Product Spec and ISV now label supported estimates separately from stated or corroborated units. Inference checks the corresponding same-model measurement, matching dimensions in a related tuple, and a strong convention in the same field and category. Estimates are display-only and excluded from verified discrepancy comparisons. Case dimensions are corroborated in inches when their computed volume matches the workbook's explicitly labeled cubic feet within rounding tolerance.
- All 626 records were audited through the display logic. ISV has 3,823 estimated readings and 249 still unverified. Product Spec has 538 estimated readings and 103 still unverified. The case-volume check corroborated 327 additional ISV readings. These counts include readings shown in both dialogs.
- SF-E905SMART preserves the ISV source number 330, labels it `330 lb (estimated unit)`, and links a note to Sunny's published 220 lb maximum user weight. The catalog numbers were not modified. [Official SF-E905SMART product specifications](https://sunnyhealthfitness.com/products/smart-magnetic-elliptical-sf-e905smart)
- Extended the measurement regression to verify the SF-E905SMART label, official limit link and exclusion from verified discrepancy colors. The V2 source-value test recognizes estimates appended to original values.

## 2026-11-09 — Codex publishes verified measurement labels

- Public Site version 49 deployed from `122e6c3b25fdc18d83d5aa8f2d616c237f7e0fe2`, saved version `appgprj_6ac574cb8a248191bf83b10b05b0a7df~appgver_f550df896bb88191b71112f87924a0a0`, deployment `appgdep_6af212fe4f148191bf16413846960892`.
- All 33 suites passed after updating the V2 source-display assertion for the intentional new formatting. Build and desktop and phone previews passed. The live ISV dialog showed `49 × 23 × 50 in (L × W × H)` for SF-T1407M. The three treadmill weights displayed with lb at 1440 px and 390 px, and all comparison columns fit. Claude Artifact version 29 awaits its own publication.

## 2026-11-09 — Codex labels Product Spec and ISV measurements

- Weight, length and case-volume fields use a shared formatter in both single-product and comparison dialogs. It preserves explicit source units, formats simple tuples with labeled axis order, uses workbook header units and same-model corroboration for bare values, and labels unresolved entries `Unit unverified`. For known units, discrepancy checks compare corresponding values on a common scale and tolerate up to 1% rounding across different units. Raw values and catalog records are preserved.
- Workbook headers declare `AA` (lb), `AL` (ft³), and `CQ` (in). The exact-model overrides are limited to matching ISV product weight and assembled dimensions for SF-T1407M, SF-T1407SMART and SF-T724064. Evidence: [Sunny SF-T1407M](https://sunnyhealthfitness.com/collections/all-products/products/manual-walking-treadmill), [SF-T1407SMART listing](https://www.cymax.com/Sunny-Health-Fitness-Smart-Manual-Walking-Treadmill-in-Black-Grey-SF-T1407SMART.htm), [SF-T724064 listing](https://www.cymax.com/Sunny-Health-Fitness-Treadpad-100-Smart-Walking-Treadmill-in-Black-Red-SF-T724064.htm). These references label the existing workbook values and do not replace them with different catalog values.
- Added `tests/spec-measurement-units.spec.cjs` for verified and unverified values, same-model dimension evidence, equivalent kg/lb values, real discrepancies, and desktop and phone comparison views.

## 2026-11-09 — Codex publishes the comparison dialogs

- Public Site version 48 deployed from `3666560c439933d59706da18b4ef3d0411124411`. Saved version `appgprj_6ac574cb8a248191bf83b10b05b0a7df~appgver_49c4e42405fc8191acfd3d86ea0db799` and deployment `appgdep_6af20bfd0268819192ff03cfed7bb8ad`.
- All 32 suites passed, the Worker build passed, and desktop and phone captures passed. The live comparison for SF-E3875, SF-E3889SMART and SF-E321006 fit without horizontal scrolling in both dialogs at 1440 px and 390 px. The clicked model appeared first on each check. Claude Artifact version 29 is pending Claude Code sync.

## 2026-11-09 — Codex adds side-by-side Product Spec and ISV comparisons

- Both dialogs use the applied Compare set in chart order, with the model whose link was clicked moved to the first column. They align shared fields, mark unavailable values, preserve per-product ISV discrepancy highlights and retain labeled Product Spec fallbacks. Headers and section navigation stay visible while scrolling. Three products fit without horizontal scrolling at 1440 px and 390 px, with field labels above the values on phones. Larger sets can scroll horizontally. The single-product dialog remains available outside a multi-product comparison.
- The new `tests/details-comparison.spec.cjs` uses SF-E3875, SF-E3889SMART and SF-E321006 to check both dialogs and viewport widths, applied versus pending selections, focus return and missing ISV. Both preview layouts were also checked in screenshots. No catalog or database migration was needed.

## 2026-11-09 — Codex publishes the Mastersheet catalog import

- Published public Site version 47 from `ffd99aa790c9ed9bb9c9e7ebcda1ff368dd2935d`. Saved version `appgprj_6ac574cb8a248191bf83b10b05b0a7df~appgver_a0b6b66d7ec88191bb513be48530ba3d` and successful deployment `appgdep_6af200a7f7408191a8e66be52f4113e2`.
- All 31 suites passed after the batch-three fixture was scoped to its original import cohort. The build and 14 preview captures passed. The archive UI test verified all 470 Off Sunny web records and 463 ISV matches.
- Live API returned 626 records. All 136 imported records match source and all 490 pre-existing records match the pre-deployment snapshot. Two new pinned image requests returned HTTP 200 JPEGs. [Off Sunny web catalog](https://sunny-product-finder.steven-peace.chatgpt.site/?source=off-sunny-web&category=All)

## 2026-11-09 — Codex adds the 136 Mastersheet gaps

- Imported the 136 exact rows from `data/pricing/us-mastersheet-v1-audit.json` under Off Sunny web. The catalog now has 156 Current and 470 Off Sunny web records, 626 total. Preserved the Mastersheet row, status, category and B2B TP where available. `NO. 077-S` and `NO. 077S` remain separate models. The Site upgrade is insert-only and retains existing live edits and deletions.
- Researched exact SKUs on Sunny's official product feed and search, with manual and video checks against its assembly guide pages. The batch has 49 official product pages, 81 verified PDFs, 17 assembly videos, and 113 official images. The resource audit in `data/off-sunny-web/mastersheet-missing-resources.json` records the per-model evidence and gaps. The `SF-DB01-55` PDF is the exact model link supplied by the owner. All 113 images were reviewed on contact sheets and are pinned to `dd04b1826022b0f72c4b996780d6ca206d1a8d45` for Worker retrieval and R2 caching. Photo masks remain unchecked.
- Added 133 exact ISV records. Their verified values use the existing labeled display fallback in Product Spec. Independent spec values were unavailable for this import. `SF-T7603-CB`, `SF-RW520084S-CB`, `SF-RB4954-FBA`, and `SF-VP824856` use SKU display names. No ISV model matches were found for the first three. Missing URLs and images keep the app's existing unavailable states.
- Verification: new insert-only regression passed and 14 desktop/phone screenshots generated. Worker build is 9,339,089 bytes gzip. Before deployment, the live Site had 490 items and no new ID conflicts.
- Claude Artifact remains on version 29 pending Claude Code sync and publication. Practice data was not exported.

## 2026-11-06: Codex — publish batch five and Mastersheet prices to Site
- Changes: synced clean main and published the already-pushed application/data commit `1bdff3d808f0a0fedea9eec1420d9a16518b2923`. No catalog or application source was changed in this follow-up. The insert-only batch-four and batch-five imports and guarded Mastersheet price upgrade run on the Site; current catalog edits remain preserved.
- Tests: all 30 `tests/*.spec.cjs` passed with installed Chrome, build passed, and 14 standard desktop/phone screenshots were generated.
- Live verification: `/api/items` returned 490 items: 156 current and 334 Off Sunny web, including 100 batch-four and 114 batch-five records. A batch-five product image returned HTTP 200 with `image/jpeg` and 40,782 bytes on GET. HEAD returned 403, so image verification used GET.
- Private Site: PUBLIC version 46, saved version `appgprj_6ac574cb8a248191bf83b10b05b0a7df~appgver_a42a9b7cfcec8191b067fbb6f4dbb162`, deployment `appgdep_6aee7dbea0808191be2e80b67024d35f` succeeded. Exact build source SHA `1bdff3d808f0a0fedea9eec1420d9a16518b2923`. Public access policy and environment revision 1 preserved. https://sunny-product-finder.steven-peace.chatgpt.site/?source=off-sunny-web&category=All
- Claude Artifact: version 29 per prior handoff, unchanged by Codex. Practice data not exported.
- Remaining issues: 11 identity-deferred models and unchecked practice image masks remain as previously recorded.

## 2026-11-06: Claude Code — prices from Sunny US Mastersheet V1
- Changes: applied the B2B TP column to the catalog (owner decision: the file wins). 3 prices changed, 286 Off Sunny web prices filled, 153 already matched; 7 matched models have a blank cell and keep no price. 136 of 582 rows are not in the app and 41 app models are not in the file; both lists are in data/pricing/us-mastersheet-v1-audit.json. NO. 077-S and NO. 077S are separate rows, so the app's NO. 077S took row 151 ($89.99). Worker applies the prices once to the Site database, keeping other edits and deletions.
- Files: data/*.json; data/off-sunny-web/items.json; data/pricing/us-mastersheet-v1-audit.json; server/worker.js; scripts/apply-mastersheet-prices.py; tests/mastersheet-prices.spec.cjs; HANDOFF.md
- Tests: all 30 tests/*.spec.cjs passed with installed Chrome through a local preload. Worker gzip 9,195,055 bytes.
- Claude Artifact: page not republished (no page change, version 29). 289 item documents updated in its database and read back: prices match the repository and no other field changed. The priceSource label is repository and Site only.
- Private Site: not published; last recorded PUBLIC version 45 from 15f3c65, behind main. Codex to publish.
- Practice data: not exported (owner decision).
- Remaining issues: B2B TP values are now in the public repository. Owner decides on the 136 missing rows.
- Next steps: Codex "git pull", then publish the Site.
## 2026-11-06: Claude Code — Artifact version 29 with batch five
- Changes: reconciled first (only the four known owner edits differ: sf-t722021, sf-t722076, sf-t724011, sf-t725067). Uploaded 114 images, inserted 114 item documents, replaced the reference collection (now 21 documents, data version 4bd0bc0a1e026a01).
- Files: HANDOFF.md; data/off-sunny-web/batch-five-notes.md
- Tests: no code changed since efbb95e. Read back: 490 items match the repository apart from those four, and 21 of 21 reference documents are identical.
- Claude Artifact: PUBLISHED version 29, built from efbb95e. The page differs from the previously checked build only in the reference version and expected ISV count. NOT verified in the real viewer: the browser pane is not signed in to claude.ai.
- Private Site: not published; last recorded PUBLIC version 45 from 15f3c65, behind main. Codex to publish.
- Practice data: not exported (owner decision).
- Remaining issues: the owner still needs to check the Artifact while signed in.
- Next steps: Codex "git pull", then publish the Site.
## 2026-11-06: Claude Code — import V3 batch five: the last 114 verifiable Off Sunny web models
- Changes: added 114 models from 107 V3 files. Totals: Current 156, Off Sunny web 334, All 490. 80 product pages, 73 manuals, 19 videos, 114 images (108 official, 6 from spec sheets), 113 ISV matches. A blank sheet name now uses the exact ISV Product Name; a blank or misprinted model cell uses the filename when an exact ISV row agrees. Eleven models stay out with reasons in data/off-sunny-web/batch-five-deferred.json. Older records and ISV rows are unchanged. Worker inserts them once and keeps edits and deletions; images load from pinned commit 5405564 (repo must stay public), then R2.
- Files: data/off-sunny-web/{items,batch-five-*}; data/isv/*; data/images/off-sunny-web/*-batch5-v1.jpg; app/index.html (embedded ISV); server/worker.js; scripts/{build.mjs,import-v3-batch-five.py,merge-v3-batch-five.py,research-v3-batch-four.py}; tests/{off-sunny-batch-five,off-sunny-batch-four,off-sunny-batch-three,artifact-build}.spec.cjs; HANDOFF.md
- Tests: all 29 tests/*.spec.cjs passed with installed Chrome through a local preload. Worker gzip 9,193,446 bytes (limit 10 MiB). artifact-build first failed only because the test read 10+ reference documents in text order; the test now sorts them numerically.
- Local preview: not checked; covered by UI tests.
- Claude Artifact: see the follow-up entry.
- Private Site: not published (Codex publishes); last recorded PUBLIC version 45 from 15f3c65, behind main.
- Practice data: not exported (owner decision).
- Remaining issues: photos are photoChecked false, so SKU practice blurs them until printed text is checked. Held back: SF-A026006, SF-A026811, SF-E3919 SMART, SF-PM10-RB, SF-RW522816, SF-RW524087, SF-S026037, SF-T726024, SF-T726031, SF-X7330, UB202.
- Next steps: owner supplies names or decides on the held-back models; Codex "git pull", then publish the Site.
## 2026-11-06: Claude Code — fix "Hide part of photo" losing record fields; Artifact version 28
- Changes: itemRecord in app/index.html now keeps specDetails, resourceLinks, importBatch, catalogSource and sourceFile when a photo mask is saved. Regression added to tests/artifact-build.spec.cjs through the real draw-and-save flow. Checked all 220 Off Sunny web documents in the Artifact: none had lost catalogSource or specDetails and none had masks, so no repair was needed.
- Files: app/index.html; tests/artifact-build.spec.cjs; HANDOFF.md
- Tests: all 28 tests/*.spec.cjs passed with installed Chrome through a local preload; build passed. Real Artifact viewer still not checked (browser pane not signed in).
- Claude Artifact: republished as version 28 from this commit's build; reference data unchanged (version 03ba5e7a48eb85ac). Version number and SHA are in the commit that follows this entry's publish.
- Private Site: not published; last recorded PUBLIC version 45 from 15f3c65. This fix reaches the Site when Codex publishes.
- Practice data: not exported (owner decision).
- Remaining issues: the owner still needs to check the Artifact while signed in.
- Next steps: Codex "git pull", then publish the Site.

## 2026-11-06: Claude Code — Claude Artifact updated to the latest app through a smaller build
- Changes: owner replaced the Artifact freeze with a smaller Artifact-only page. New scripts/build-artifact.mjs builds dist/artifact/index.html (258,995 characters) from app/index.html without changing that file: embedded ISV rows and manuals move to 18 documents in the Artifact's `reference` collection, and embedded fonts become a Google Fonts link. Rules updated in AGENTS.md and CLAUDE.md. Site code and behavior unchanged.
- Files: scripts/build-artifact.mjs; tests/artifact-build.spec.cjs; AGENTS.md; CLAUDE.md; HANDOFF.md
- Tests: new tests/artifact-build.spec.cjs passes against a mocked window.claude (complete data, matching highlights, 390px layout, banner when data is missing). The other 27 tests were not rerun; their last full pass was on the batch-four code, and app/index.html, server/ and data/ have not changed since.
- Claude Artifact: PUBLISHED version 27, built from app/index.html at 3b33f8f before this commit. Reference data version 03ba5e7a48eb85ac; read back 18 of 18 documents identical. NOT verified in the real Artifact viewer: the browser pane is not signed in to claude.ai. Fonts now need Google Fonts, and first load fetches about 3 MB.
- Private Site: not published; last recorded PUBLIC version 45 from 15f3c65, behind main. Codex to publish.
- Practice data: not exported (owner decision).
- Remaining issues: saveMask/itemRecord in app/index.html writes a record without specDetails, resourceLinks, catalogSource, sourceFile or importBatch. In the Artifact, using "Hide part of photo" on an Off Sunny web product replaces the document and loses those fields. Pre-existing, not fixed here. Four known owner edits still differ from data/*.json.
- Next steps: owner checks the Artifact while signed in; Codex re-reads AGENTS.md and publishes the Site.

## 2026-11-06: Claude Code — batch four synced to the Claude Artifact database; page not republished
- Changes: at the owner's request, read all 276 Artifact `items`, uploaded 100 batch-four images and inserted the 100 new `off-sunny-sf-*` documents (same fields as data/off-sunny-web/items.json except `id`, `imageAssetId`, `imageUrl`). Read back: 376 documents. No repository app or data change.
- Files: HANDOFF.md
- Tests: not rerun; no code changed since 9f72602.
- Local preview: not applicable. The Artifact page could not be checked: the browser pane is not signed in to claude.ai and showed "The catalog is unavailable".
- Claude Artifact: page NOT republished, still version 26 from 6b96a0c. app/index.html is 3.59 MB, too large for Claude Code to read in full before publishing. The new records have no ISV or newer features on that page. Display of the new records is unverified.
- Private Site: not published; last recorded PUBLIC version 45 from 15f3c65, behind main. An attempt to run Codex from Claude Code stopped on the owner's ChatGPT usage limit before doing any work.
- Practice data: not exported (owner decision).
- Remaining issues: Artifact page behind main; four known owner edits still differ from data/*.json.
- Next steps: owner checks the Artifact; Codex publishes the Site.

## 2026-11-06: Claude Code — import V3 batch four: 100 more Off Sunny web models
- Changes: added 100 models from 83 V3 files, in filename order after processed files. Totals: Current 156, Off Sunny web 220, All 376. By category: Weights 37, Rowers 18, Essentials 13, Ellipticals 10, Steppers 8, Treadmills 8, Indoor Bikes 6. Insert-only one-time Worker import (`v3-batch-4`); existing records, edits, masks and deletions preserved. Site `/api` and `window.claude` paths unchanged.
- Models: SF-E321006, SF-E322002, SF-E322804, SF-E322902, SF-E323050, SF-E323055, SF-E326015-GY, SF-E3810, SF-E3865, SF-E3872 SMART, SF-EB02-L/M/S, SF-EB03-4/6/8/10/12/15/20/25/30, SF-EB04-10/15/20/25/30/40/50, SF-EM02-BU/PR, SF-EM03-GY/PK, SF-GL01-S/M/L/XL, SF-KB03-50, SF-OB01-16/20, SF-OB02-34, SF-OB03-47/48, SF-OB04-60/72/79/86-28/86-30, SF-OP01-15/25/35/45/55, SF-RB420031, SF-RB421004, SF-RB422003, SF-RB422903, SF-RB423034, SF-RB424002, SF-RW1205, SF-RW520083K, SF-RW522017BLU, SF-RW522017GRN, SF-RW522073, SF-RW522074, SF-RW522075, SF-RW524960, SF-RW5515, SF-RW5606, SF-RW5622, SF-RW5713, SF-RW5801, SF-RW5856, SF-RW5864 SMART, SF-RW5910 SMART, SF-RW5910, SF-RW5987, SF-S021001, SF-S023051, SF-S023812, SF-S024035, SF-S024835, SF-S025005, SF-S025025GY, SF-S025025WT, SF-SB01-14/24, SF-SB02-34, SF-SB03-47, SF-SB04-60, SF-SK025001, SF-SK025801, SF-T4400 SMART, SF-T722051, SF-T722054, SF-T724043, SF-T724811, SF-T724943, SF-T724964, SF-T724965. Model-to-file mapping with SHA-256 and cell: data/off-sunny-web/batch-four-sources.json.
- Deferred (24 files, reasons in batch-four-deferred.json): no descriptive name: NO. 122, NO. 123, SF-A020052 SMART, SF-A026020, SF-A026811, SF-B125071, SF-B222001, SF-E325094, SF-E326015WT, SF-E3919 SMART, SF-RB425097, SF-RW521020, SF-RW522016, SF-RW522816, SF-RW524087, SF-RW526003, SF-RW526027, SF-S026037, SF-T722068. No model cell: SF-A023001, SF-T1407M. Model does not match filename: SF-PMA_01 (cell says SF-PM10-RB). Legacy .xls not read: SF-A026006, SF-B122050.
- Resources: 89 product pages, 46 manuals, 22 assembly videos, 100 images (91 official, 9 spec-sheet), 97 ISV matches. No product page: SF-E322002, SF-E323050, SF-E323055, SF-E326015-GY, SF-RW1205, SF-RW522074, SF-RW5606, SF-RW5801, SF-RW5864 SMART, SF-SK025801, SF-T724043. No ISV row: SF-E326015-GY, SF-SK025801, SF-T724043. No lookup was rate-limited. SF-S025005's guide video is titled for SF-S023005, so it is left unavailable. Prior 120 ISV entries unchanged; same workbook hash. Details: batch-four-notes.md.
- Packaging: images are not embedded (Worker gzip 9,048,129 bytes, limit 10 MiB). The Worker loads them once from pinned public commit 9771c21 and caches them in R2, so the first view needs raw.githubusercontent.com and R2. Making the repository private would break first loads.
- Files: data/off-sunny-web/items.json and batch-four-*; data/isv/off-sunny-*; 100 JPEGs; app/index.html (embedded ISV only); server/worker.js; scripts/build.mjs; scripts/import-v3-batch-four.py; scripts/research-v3-batch-four.py; tests/off-sunny-batch-four.spec.cjs (new); three tests changed from fixed counts to catalog-derived counts with no check removed; HANDOFF.md.
- Tests: all 27 tests/*.spec.cjs passed with installed Chrome through a local preload; the new test was corrected and rerun alone after its first run (pre-existing duplicate current SKUs, not a data fault). Build and screenshots passed.
- Local preview: desktop 1440 and phone 390 checked on SF-T724964 list, Product Spec and ISV: no horizontal overflow, 3 matching highlights in both dialogs. All 100 images visually reviewed on contact sheets. 14 standard screenshots not individually inspected. Live product, PDF and video links were checked during research, not clicked through in the app.
- Claude Artifact: not published and database not synced, per the freeze in AGENTS.md; stays at version 26 with 276 items.
- Private Site: NOT published. Still PUBLIC version 45 from 15f3c65, behind main. Codex to publish on owner's request; after publishing, verify batch-four images load.
- Practice data: not exported (owner decision).
- Remaining issues: photoChecked false on all 100, so practice blurs them. Specifications come from source sheets as written, including typos and draft-labelled sheets (SF-RW524960, SF-SK025801, SF-T724043).
- Next steps: Codex runs "git pull", then publishes the Site when the owner asks.

## 2026-11-06: Claude Code — owner decisions: Artifact frozen, practice results not exported
- Changes: documentation only. The private Site is the main app and the Claude Artifact stays at version 26, with no republishing unless the owner asks. Practice results are not exported to this public repository, including the owner's. Each user views only their own results; admins keep the Site's Accounts view. The older entry's open questions on Artifact publishing and first export are closed.
- Files: AGENTS.md; CLAUDE.md; HANDOFF.md
- Tests: not run; no app, server, data or test files changed.
- Local preview: not applicable.
- Claude Artifact: not published; frozen at version 26 from 6b96a0c. Database remains at 276 items.
- Private Site: not published by Claude Code; last recorded PUBLIC version 45 from 15f3c65.
- Practice data: not exported (owner decision).
- Remaining issues: four known owner edits still differ between the Artifact and data/*.json. README.md and practice-data/README.md still describe the export format, which is kept but not part of any routine.
- Next steps: Codex re-reads AGENTS.md on next "git pull"; no Site publish needed.

## 2026-11-06: Claude Code — git pull on the owner's Windows PC: batch-three data synced to the Claude Artifact database; page not republished
- Changes: reviewed Codex commits 718aaf8..4cfa433 by commit list, trailers, changed-file stats and test-line changes, not every diff line. All carry `Agent: Codex`; `/api` and `window.claude` paths remain in app/index.html. Read all 176 Artifact `items` first: only the expected Artifact image URLs and the known owner edits on SF-T724011, SF-T725067, SF-T722021 and SF-T722076 differ. Uploaded 99 images and inserted the 100 missing `off-sunny-*` documents (same fields as data/off-sunny-web/items.json except `id`, `imageAssetId`, `imageUrl`). Read back: 276 documents, all 176 originals byte-identical.
- Files: HANDOFF.md
- Tests: all 26 tests/*.spec.cjs passed on 4cfa433 with installed Chrome through a local preload (committed paths unchanged); `npm run screenshots` and `npm run build` passed. An earlier full run on 5e8cbbb had one failure: tests/usage-charts.spec.cjs timed out waiting for an element to be stable, then passed alone. Possibly flaky; not diagnosed.
- Local preview: checked the catalog at localhost:4173 on an earlier commit; screenshots regenerated but not visually inspected.
- Claude Artifact: database synced to 276 items; page NOT republished, still version 26 from 6b96a0c. app/index.html is now 2.87 MB with 2.6 MB in six embedded-data lines, too large for Claude Code to read in full before publishing as its publishing rules require. Not verified that the old page displays the new records correctly.
- Private Site: PUBLIC version 45 from 15f3c65 (Codex); unchanged by this entry.
- Practice data: not exported; first-export permission for the public repository still pending.
- Remaining issues: Artifact page is behind main; owner decision needed on how to publish it. Four known owner edits still differ between the Artifact and data/*.json. Windows machine has portable Node at %LOCALAPPDATA%\Programs\nodejs-portable and per-user Git.
- Next steps: owner decides the Artifact page approach; investigate usage-charts if it recurs.

## 2026-11-06: Codex — Site version45 off-Sunny ISV verified live
- Changes: published exact pushed main SHA15f3c65592a76389413dcd47a177b1f433b049ef. All120 off-Sunny models now have exact-ID-scoped ISV using the existing template; Product Spec and ISV highlight corresponding differing fields in both views. Source workbook ISV4.0.xlsx/SHF/A:FN; source hash and row/matching evidence retained. Current156ISV snapshot and allcatalogue records unchanged.
- Files: HANDOFF.md only in this follow-up.
- Tests: all26 tests passed, build passed, importer compatibility synthetic checks passed,14 standard screenshots passed. Full120 UI coverage verified494 highlighted mapped columns and517 labelled ISV fallbacks across10categories. Live verification confirmed120buttons, symmetric yellow fields/fallbacks on category samples,390px layout/focus/Escape and zero pageerrors; all276API records identical to pre-publication snapshot. No production resource links clicked during QA.
- Local preview: desktop1440/phone390 checked; live images work/outputs/off-isv-live-desktop.png and off-isv-live-phone.png.
- Claude Artifact: not published by Codex; last recorded version26 from6b96a0c. Claude Code must sync main and republish its own Artifact, preserving its database/asset URLs. This update changes read-only embedded ISV references, not catalogue documents.
- Private Site: PUBLIC version45 built from exactSHA15f3c65592a76389413dcd47a177b1f433b049ef. Saved version appgprj_6ac574cb8a248191bf83b10b05b0a7df~appgver_f3ab2f5ba2508191a7ed43701382af76; deployment appgdep_6aee19b14ad48191b4dce50fe283a2dc succeeded. Public access/environmentrevision1 preserved. https://sunny-product-finder.steven-peace.chatgpt.site/?source=off-sunny-web&category=All
- Practice data: not exported; first public-repository export permission pending. No practice data changed.
- Remaining issues: none for this ISV request; all120matched. Source discrepancies remain visible rather than overwriting either source. Existing unrelated manual/image and photo-mask limits remain as previously recorded.
- Next steps: owner opens ISV beneath Product Spec. User-requested continuation prompt saved outside repository at work/OFF-SUNNY-ISV-HANDOFF.md with completed status and exact provenance. No Site republish needed for this documentation-only commit.

## 2026-11-06: Codex — ISV reference and symmetric discrepancies for all120 off-Sunny-web models
- Changes: added ISV links and exact-row reference data for all120 Off Sunny web models, using the current section/header/specification mapping template through A:FN. Archive lookup is scoped by archive ID, with separate source metadata; unknown archive IDs show unavailable instead of borrowing another current product's ISV by SKU. Product Spec and ISV highlight the same actual two-source discrepancies; missing Product Spec values retain labelled ISV display fallbacks. Source catalogue specifications are not overwritten by reference values.
- Matching/provenance: read C:/Users/sHuynh/Desktop/ISV 4.0.xlsx, SHF worksheet, SHA25666c0c25dee9c35fefe083cdc03918498405727529e6e2f072e76a8ff13c5fb5a. All120matched, zero unmatched/ambiguous. Exact text preferred, otherwise whitespace and NO./SF-prefix typography only. Internal hyphens and SMART/size/colour suffixes remain distinct. One explicit alias NO. 089 COMBO / NO. 089-COMBO was verified against its V3 source filename and resistance tube set identity; matching audit records exact row/cell evidence.
- Preservation: current156 ISV snapshot and all current/archive catalogue records unchanged; no database item edits required. Both Site /api and window.claude use the same embedded reference data. Raw AV HTML remains hidden and source values remain escaped. Both importers replace only their own embedded constant and assert exactly one match before writing outputs, so future refreshes preserve the other dataset.
- Files: app/index.html; data/isv/off-sunny-products.json; data/isv/off-sunny-match-audit.json; scripts/import-off-sunny-isv.py; scripts/import-current-isv.py; tests/off-sunny-isv.spec.cjs; HANDOFF.md.
- Tests: all26 tests/*.spec.cjs passed; build passed. New coverage checks all120 products across10 categories,494 highlighted mapped columns and517 labelled fallbacks; verifies symmetric discrepancy sets on both dialogs for every matched model, source row evidence, no raw AV rendering/replacement characters, mobile layout/focus, unchanged156 current links, and synthetic unmatched-ID/current-SKU collision safety. Read-only synthetic importer checks passed adjacent-constant preservation and syntax. Workbook SHA verified unchanged before/after reading. Built Worker gzip8,962,344bytes (<10MiB).
- Local preview: focused desktop1440/phone390 browser checks passed; phone screenshot preview-screenshots/phone-off-sunny-isv.png. Parent handles final screenshots/live publication verification.
- Claude Artifact: not published by Codex; last recorded version26 from6b96a0c. Claude Code must sync/publish the app and reference snapshot; catalogue database items do not need changing for ISV display.
- Private Site: not yet published from this implementation; currently PUBLIC version44 froma0ec2a24446cb5b2ac30948987afc6c1fabae86d. Parent will publish tested pushed source, preserve access/environment, then record exact version/SHA in a follow-up entry.
- Practice data: not exported; first public-repository export permission remains pending. No new live-practice claims.
- Remaining issues: no unmatched ISV rows. Existing catalogue resource/image-mask limitations remain unrelated. Source-reference differences are review flags, not silent data replacements.
- Handoff: user-requested continuation prompt is work/OFF-SUNNY-ISV-HANDOFF.md outside the repository; it records progress, runtime/verification instructions and publication boundary without credentials.
- Next steps: parent publishes exact tested source and verifies live ISV links/highlights desktop/phone, records deployment, and updates the continuation prompt.

## 2026-11-06: Codex — Site version44 official resources verified live
- Changes: PUBLIC Site version44 deployed from exact pushed main SHA a0ec2a24446cb5b2ac30948987afc6c1fabae86d. This follow-up changes HANDOFF.md only.
- Files: HANDOFF.md.
- Tests: all25 suites and final affected packaging/migration checks passed; build and14 standard desktop/phone screenshots passed. Live verification passed: all176 original records unchanged, new100 changed only allowed official resource/image fields and matched canonical data; counts276/120 preserved;72 product URLs,62 Preview Now PDFs,31 assembly videos,93 clean official images; SF-B1995 product anchor, exact PDF and matching manual-page photo verified at desktop/390px; zero page errors. No production resource clicks generated during QA.
- Local preview: checked; live screenshots work/outputs/official-corrections-live-desktop.png and official-corrections-live-phone.png.
- Claude Artifact: not published by Codex; last recorded version26 from6b96a0c. Claude Code must sync main and apply the100 final records/images with its own pinned writes and Artifact asset URLs.
- Private Site: PUBLIC version44 from exact SHA a0ec2a24446cb5b2ac30948987afc6c1fabae86d; saved version appgprj_6ac574cb8a248191bf83b10b05b0a7df~appgver_04b9e65591188191bcfd2b8e4908fd5e; deployment appgdep_6aee1587d94c8191ab75c8f94b33e228 succeeded; environment revision1/public access preserved. https://sunny-product-finder.steven-peace.chatgpt.site/?source=off-sunny-web&category=All
- Practice data: not exported; public-repository first-export permission pending. New photos remain practice-blurred until printed-text masks checked.
- Remaining issues: no verified official product URL for28 and no verified Preview PDF for38 of the100; no URLs invented. Seven models have no new official photo; existing usable source image retained where available. Resource checks now finished without429 pending. Source specs/categories/names remain unchanged.
- Next steps: owner can refresh and inspect SF-B1995. Claude Code handles Artifact publication; no Site republish needed for this handoff-only commit.

## 2026-11-06: Codex — verified official product links, manuals and clean photos for batch three
- Changes: rechecked all100 batch-three models against Sunny's official product and guide pages. Model-number links now use72 exact-variant product URLs; the100 models have62 Preview Now manual PDFs,31 assembly videos and93 clean official images (63 manual-page images plus30 exact-product fallbacks). Existing positive destinations were retained if a lookup supplied no replacement. Six source-sheet image fallbacks remain; NO.085 has no usable image. Total archived images118 across120 records. No catalog specifications, names, categories, prices or source files changed; original20 archive records and156 current canonical records unchanged.
- SF-B1995: verified product-page SKU link, clean white-background manual-page image and direct Preview Now PDF SF-B1995_Manual_English_20250408_V2.1.pdf, replacing the office-background sheet image. All93 official assets were visually checked and normalized to1200x900; printed-text practice masks still require checking, so photoChecked remains false.
- Upgrade safety: read the complete live276-item API snapshot before writing and found zero differences in the100 original resource/image baseline fields. Dedicated one-time correction matches ID/SKU/sourceFile/importBatch and pins each product/manual/assembly/image field group to original values. Custom links, uploads, practice masks, source changes, unrelated fields and deleted records are preserved. Positive old links/images are never cleared by missing replacement data. Archived product URLs already render through the existing model-number anchor; no renderer or click-type workaround was needed.
- Files: data/off-sunny-web/items.json, batch-three-official-baseline.json, batch-three-official-corrections.json, batch-three-official-notes.md;93 official JPEG assets; server/worker.js; scripts/build.mjs; tests/usage-fixture.cjs, off-sunny-web.spec.cjs, build-images.spec.cjs and new archive-resource-upgrade.spec.cjs; HANDOFF.md.
- Tests: all25 suites passed (including156 current-product ISV dialogs,249 media links,621 differences,611 source fallbacks), plus final affected build/server/image/upgrade checks. New regression covers field-group guards, custommanuals/uploads/masks, source-file guard, original-record byte preservation, deletion preservation, idempotency and old image serving. SKU-link count now follows actual verified URL count; SF-B1995 URL/PDF/image assertions added. Parent's14 desktop/phone screenshots passed. No assertions were weakened.
- Packaging correction: a new legacy-image regression initially caught a real omitted-baseline-image packaging bug (external fetch count1, expected0). Including all image generations fixed correctness but produced14,453,735 gzip bytes, above10MiB. Final build embeds all current canonical images and whitelists legacy URLs; baseline-only images load from exact original GitHub commit3f8715d4649c65763abe321b5d311a07cc774f7d and cache inR2. Final regression verifies exact pinned URL, bytes and second-request cache reuse; current canonical archive images still require no external fetch. Final Worker gzip8,830,005bytes, below10MiB.
- Local preview: standard desktop/390px screenshots passed; dedicated post-publication verifier prepared at work/verify-corrections-live.cjs, including all176 previous records unchanged,100 resource-only corrections and SF-B1995 model/PDF/photo checks without production resource-link clicks.
- Claude Artifact: not published by Codex; last recorded version26 from6b96a0c. Claude Code must upload the93 clean assets, apply the same field guards to the100 archive records and preserve Artifact asset URLs/custom edits before publishing.
- Private Site: still PUBLIC version43 from3f8715d4649c65763abe321b5d311a07cc774f7d before this correction publication. Parent will publish this tested pushed source, preserving audience/environment, then record version and exact SHA in follow-up.
- Practice data: not exported; first public-repository export permission remains pending. No personal practice records were read or committed.
- Remaining issues: verified-negative resource results remain unavailable; no rate-limited pending status remains for these100 checks. New-photo practice masks and the six source-sheet fallback photos remain documented. No new catalog rows were added or removed.
- Next steps: publish the tested pushed correction, run live verifier, record deployment and ask Claude Code to sync its Artifact separately.

## 2026-11-06: Codex — PUBLIC Site version43 verified, 100 new models live
- Changes: published exact pushed main SHA3f8715d4649c65763abe321b5d311a07cc774f7d as Site version43. This follow-up changes HANDOFF.md only; no further application/data changes.
- Tests: all24 suites passed, including corrected stale V2 count assertion; build and14 standard screenshots passed. Final live browser checks confirmed all176 previous API records unchanged in every field, all100 new rows identical to canonical JSON, Current156 /OffSunny120 /All276 counts,116 archived images decoded (19old+97new), Product Spec dialogs for allnine new categories,390px dialog layout, and zero page errors. No resource-link clicks were generated in production QA.
- Local preview: desktop1440 and phone390 checked; final screenshots work/outputs/batch-three-live-desktop.png and batch-three-live-phone-spec.png.
- Claude Artifact: not published by Codex; last recorded version26 from6b96a0c. Pending Claude Code sync of implementation3f8715d,100 new records and97 images. Preserve existing Artifact data/asset URLs and follow pinned-write rules; batch-three-notes.md documents source/resource limits.
- Private Site: PUBLIC version43 built from exact main SHA3f8715d4649c65763abe321b5d311a07cc774f7d. Saved version appgprj_6ac574cb8a248191bf83b10b05b0a7df~appgver_e06e9f911a7c8191bb7f1facd9f29d7e; deployment appgdep_6aee0d735f50819196ad6285e14ba667 succeeded. Public access and environment revision1 preserved. https://sunny-product-finder.steven-peace.chatgpt.site/?source=off-sunny-web&category=All
- Practice data: not exported; first-export permission remains pending for the public repository. New97 photos remain blurred during photo practice until printed-text masks are checked; catalog photos display normally.
- Remaining issues:82 resource verifications pending SunnyHTTP429, explicitly labelled in-app; three new images unavailable; ten identity-unresolved files deferred. Newbatch includes seven verified manuals and one assembly video.201files/225models remain in V3 for future import.
- Next steps: owner can use the live Off Sunny web catalog. Retry pending official resources when Sunny's rate limit clears; Claude Code synchronizes/publishes Artifact separately. No additional Site publication needed for this handoff-only commit.

## 2026-11-06: Codex — import 100 more verified V3 model entries
- Changes: selected 100 identifiable models in remaining-file alphabetical order from 83 V3 files, deferring ten files with unresolved identities instead of inventing products. Off Sunny web now contains 120 products; Current website remains 156; All 276. Original 20 archive objects and the 156 current canonical records are unchanged. Full live API snapshot of all 176 existing records was read before the insert-only upgrade.
- Specifications: retained existing category templates and added 25 meaningful source fields consistently within their categories. Stored public source values, model/cell evidence, source-file hashes, source notes and draft status. Removed blank MIN/MAX prompts, option prompts and unrelated treadmill/rower reference sections in the SF-B1851 bike workbook. Packing and unlabeled-unit ambiguities remain explicit; no inferred capacities, prices or product links. New rows span nine existing categories.
- Images/resources: 97 new images (18 exact-model official, 79 verified source-sheet images); missing images for NO. 085, SF-B1714 and SF-B122049 are documented. Seven verified manual PDFs and one assembly video added. Sunny HTTP429 blocked 82 resource checks; missing links on those rows say verification pending, not unavailable. Printed-text practice masks are not approved, so the 97 new photos remain photoChecked false and blurred during photo practice. Original photos/resources unchanged.
- Safety: batch-three import uses a dedicated one-time marker, INSERT OR IGNORE and bounded <=50-statement batches; existing edits and deleted older rows are preserved. New metadata survives older-client saves. Both Site /api and window.claude fallback retain the same data and pending-link labels.
- Files: canonical archive items and batch-three selection/source/deferred/resource audits/notes; 97 new JPEG assets; scripts/import-v3-batch-three.py; category templates; app/index.html; server/worker.js; count-aware existing tests and tests/off-sunny-batch-three.spec.cjs; HANDOFF.md.
- Tests: focused 100-row import/data QA passed (original176 byte-preserved, canonical metadata, source/template/privacy/prompt guards, bounded/idempotent insertion, deletion preservation, legacy save and guest denial). All 24 test suites passed on final application/data. The V2 test initially failed only on its stale total assertion (actual276 vs expected176); updated that assertion to current156 plus canonical archive count, retained all specification assertions, and verified the corrected test. The other23 passed unchanged. Standard 14 desktop/phone screenshots passed; build passed in the image packaging test.
- Local preview: desktop1440/phone390 screenshot suite checked, including image navigation. Dedicated live verification follows publication.
- Claude Artifact: not published by Codex; last recorded version26 from6b96a0c, requires Claude Code sync. Upload the 97 assets; insert only new100; retain existing Artifact asset URLs and edits. Both runtime paths are intact.
- Private Site: PUBLIC version42 from7ad8515051a8daa38bb4b13b0275b4fcb49d41bb before this task. Publish only from tested pushed source and record exact version/SHA in follow-up. Preserve audience/environment.
- Practice data: not exported; first-export permission remains pending for public repository. No new live-practice claims made.
- Remaining issues: 82 rate-limited resource verifications and new-photo practice masks pending; ten unresolved identity files deferred. Remaining source inventory:201files /225 model variants (including deferred files).
- Next steps: complete tests, push/publish, verify all176 old API records unchanged and100 new canonical rows, then record deployment. Claude Code handles Artifact synchronization.

## 2026-11-02: Codex — public Site version 42 published
- Changes: published the cleaner ISV 4.0 reference, corrected SunnyFit® App branding and hidden AV HTML Features from exact pushed source `7ad8515051a8daa38bb4b13b0275b4fcb49d41bb`.
- Files: HANDOFF.md only.
- Tests: all 23 tests, build and 14 screenshots passed before publication.
- Local preview: all 156 product dialogs verified.
- Claude Artifact: unchanged, version 26 from 6b96a0c; pending Claude Code sync.
- Private Site: PUBLIC version 42, deployment `appgdep_6ae8bcc7f3048191a308a3a6f5348a59` succeeded; environment revision 1 preserved.
- Practice data: not exported, first public-repository export permission pending; existing report has zero results.
- Remaining issues: unrelated source specification anomalies remain visible for review.
- Next steps: owner reviews the cleaned ISV content.

## 2026-11-02: Codex — cleaner ISV reference and readable feature information
- Changes: refreshed all 156 current catalog ISV entries using the owner's ISV 4.0.xlsx SHF worksheet through FN, retaining exact SKU/row matches. The reference fixes garbled symbols and descriptions; SunnyFit branding is normalized to SunnyFit® App. AV HTML Features is hidden in every ISV dialog; readable Bullet Features and descriptions remain. Raw AV source is retained in the snapshot for provenance and never rendered as HTML. Source filename, worksheet and hash now identify the cleaner workbook.
- Files: app/index.html, data/isv/current-products.json, scripts/import-current-isv.py, tests/current-isv.spec.cjs, tests/isv-data.spec.cjs, HANDOFF.md.
- Tests: all 23 test files passed; all-product coverage confirms AV is absent and no Unicode replacement characters appear in any of the 156 ISV dialogs. The 249 links, 621 differences and 603 fallbacks remain unchanged. Build, 14 screenshots and practice-report passed.
- Local preview: verified through all-product browser coverage and desktop/mobile screenshot suite.
- Claude Artifact: unchanged at version 26 from 6b96a0c; pending Claude Code sync.
- Private Site: pending commit/push and publication.
- Practice data: not exported; first public-repository export permission pending. Existing report has zero results.
- Remaining issues: original source anomalies unrelated to text remain visible; no inferred specification values were added.
- Next steps: publish the pushed source and record the deployment.

## 2026-11-01: Codex — public Site version 41 published
- Changes: published all-current-product ISV comparison and one-click media links from exact pushed main SHA `03c618068e2eca371f687e5657e625b7a4965015`.
- Files: HANDOFF.md only; source is the preceding implementation commit.
- Tests: all 22 existing test files and the new all-156-product browser test passed after the documented fixture corrections; build and 14 screenshots passed.
- Local preview: mobile ISV with clickable image link visually checked.
- Claude Artifact: unchanged, version 26 from 6b96a0c; pending Claude Code sync.
- Private Site: PUBLIC version 41, deployment `appgdep_6ae83c1d52008191910e90f297554861` succeeded from `03c618068e2eca371f687e5657e625b7a4965015`; environment revision 1 preserved.
- Practice data: not exported, first public-repository export approval pending; existing report has zero results.
- Remaining issues: source anomalies and fields without an unambiguous mapping remain visible in ISV for review.
- Next steps: owner reviews the live ISV data for other categories.

## 2026-11-01: Codex — all current products receive ISV comparison and clickable links
- Changes: imported ISV 4 A:FN for all 156 current catalog entries (153 unique SKUs), including the 133 non-treadmill entries. Exact SKU text resolves NO. 077S to row 73 rather than the distinct NO. 077-S row 74. All existing treadmill values are preserved. Every current product now has ISV with workbook categories, populated-only sticky tabs, yellow two-source differences and labeled valid ISV fallbacks. Shared fields and category-specific bike, elliptical, stepper and rower fields are mapped; ambiguous strength load capacity is not mapped to user weight. HTTP/HTTPS links in ISV, including image/video fields, open in a new tab with one click. Invalid values remain excluded from fallback. Canonical catalog and database records were not altered.
- Files: app/index.html; data/isv/current-products.json; scripts/import-current-isv.py; tests/isv-data.spec.cjs; tests/current-isv.spec.cjs; tests/practice.spec.cjs; HANDOFF.md.
- Tests: all existing 22 test files passed after correcting the import's whitespace normalization and the practice fixture's fixed-24-hour DST arithmetic to local calendar days at noon. New all-product browser coverage passed for 156 dialogs, 249 safe clickable links, 621 ISV differences and 603 labeled fallbacks. Build and all 14 standard screenshots passed; mobile ISV screenshot inspected.
- Local preview: checked through preview server and browser tests; mobile links wrap inside the dialog without page overflow.
- Claude Artifact: unchanged, version 26 from 6b96a0c; Claude Code must sync/publish it.
- Private Site: publication pending this source commit and push.
- Practice data: first-export permission for the public repository remains pending; existing report contains zero results.
- Remaining issues: master source anomalies stay visible; fields with no unambiguous equivalent remain ISV-only rather than being inferred.
- Next steps: publish this pushed source and record the version.

## 2026-11-01: Codex — public Site version 40 published from 6881e39
- Changes: published the sticky Product Spec and ISV category navigation from exact pushed main commit `6881e394bbc7b08794488bbbf96a20c247f1c918`. Live verification found all 23 treadmill rows; SF-T723030 showed the four Product Spec tabs and ten populated ISV tabs, the ISV navigation was sticky, and selecting Treadmill set its active state.
- Files: `HANDOFF.md` only in this follow-up; deployed source is exact pushed main commit `6881e394bbc7b08794488bbbf96a20c247f1c918`.
- Tests: unchanged from the preceding implementation entry; all relevant Product Spec/ISV and catalog tests passed, with only the documented DST-sensitive practice day-count fixture failing independently.
- Local preview: checked before publication; the live URL was checked after deployment and left open as the user-facing preview.
- Claude Artifact: unchanged; Codex cannot publish it.
- Private Site: PUBLIC version 40 from exact main SHA `6881e394bbc7b08794488bbbf96a20c247f1c918`; deployment `appgdep_6ae8390bd8e88191b5f7909d2ee9070f` succeeded; environment revision 1 and public audience preserved.
- Practice data: not exported because first-export approval for this public repository is still pending; the existing report has zero results.
- Remaining issues: the unrelated DST-sensitive practice test fixture still needs calendar-day arithmetic.
- Next steps: owner reviews the live sticky category navigation on desktop and mobile.

## 2026-11-01: Codex — sticky Product Spec and ISV category navigation
- Changes: added boxed, sticky category navigation to the top of both Product Spec and ISV dialogs. Selecting a category jumps instantly to its section, updates the active tab, keeps the destination visible below the frozen navigation, and preserves keyboard focus. ISV shows only categories containing information for the selected product and carries the workbook category colour on each tab. Narrow screens use a horizontally scrollable navigation row without widening the page.
- Files: `app/index.html`, `tests/product-specs.spec.cjs`, `tests/treadmill-specifications.spec.cjs`, `HANDOFF.md`.
- Tests: the focused Product Spec/ISV navigation regression passed, including desktop/mobile layout, sticky positioning, jump behavior, active state, populated-only ISV categories and focus trapping. All other 21 test files passed except `tests/practice.spec.cjs`, whose pre-existing day-count fixture expected 3 but produced 2 because it subtracts fixed 24-hour periods across the 2026-11-01 daylight-saving transition. `npm run build` and `npm run practice-report` passed.
- Local preview: visually checked the Product Spec dialog at 390 px; boxed category tabs remain visible above the section content and the page has no horizontal overflow.
- Claude Artifact: unchanged; Codex cannot publish it.
- Private Site: not published yet; pending this entry's commit and push to main.
- Practice data: not exported because first-export approval for this public repository is still pending; the existing report has zero results.
- Remaining issues: the DST-sensitive practice test fixture remains unrelated to this feature and needs a calendar-day helper instead of fixed 24-hour subtraction.
- Next steps: commit and push, publish the exact pushed SHA to the public Site, verify the live category navigation, then record the deployment.

## 2026-11-01: Codex — private Site version 39 published from 3d68456
- Changes: published the Product info / ISV comparison implementation from exact pushed main commit `3d684561827fc53186f630b72fc17a1bd52ca3cd`. Live verification found 23 treadmill rows and 23 ISV controls; SF-T723030 showed the expected yellow Product Spec difference, labeled ISV fallbacks, ten workbook category sections, a matching yellow ISV value and the invalid latex warning.
- Files: `HANDOFF.md` only in this follow-up; deployed source is exact pushed main commit `3d684561827fc53186f630b72fc17a1bd52ca3cd`.
- Tests: unchanged from the preceding implementation entry: all 22 test files, build and the 14-capture screenshot suite passed before publication; live Product Spec and ISV DOM/visual checks passed after publication.
- Local preview: checked before publication; the live URL was checked after deployment and left open as the user-facing preview.
- Claude Artifact: version 26 from `6b96a0c` unchanged; Codex cannot publish it.
- Private Site: PUBLIC version 39 from exact main SHA `3d684561827fc53186f630b72fc17a1bd52ca3cd`; deployment `appgdep_6ae8348943908191bef136232266825c` succeeded; environment revision 1 and public audience preserved.
- Practice data: not exported because first-export approval for this public repository is still pending; the existing report has zero results.
- Remaining issues: source anomalies remain visible and intentionally excluded from fallback when invalid; no deployment failure remains.
- Next steps: owner reviews the live yellow differences and source anomalies when ready.

## 2026-11-01: Codex — 23 treadmill Product Specs compared with ISV 4
- Changes: renamed the guide column to Product info and added an ISV line for each of the 23 current treadmill products. Imported each exact-SKU master row from ISV 4 through column FN into a canonical snapshot, grouped the nonblank fields by the workbook's Basic Information, Production, dimensions, Marketing, General Spec and product-category sections, and preserved their source section colours. Product Spec and ISV now highlight genuine two-sided differences in yellow. When Product Spec is unavailable and a mapped ISV value is valid, the dialog shows the ISV value with a From ISV badge without changing canonical Product Spec data. Invalid or misplaced source cells remain visible with Source value not used and cannot autofill; this covers numeric latex values such as SF-T723030 BP=63.8, malformed counts, date-coerced levels and invalid plug-type values.
- Files: `app/index.html`, `data/isv/treadmills.json`, `tests/isv-data.spec.cjs`, `tests/treadmill-specifications.spec.cjs`, `HANDOFF.md`.
- Tests: all 22 `tests/*.spec.cjs` files passed; `npm run build` passed; `npm run screenshots` passed and regenerated all 14 standard desktop/phone captures. The new coverage checks 23 exact unique SKUs, A:FN boundary and embedded snapshot parity; matching yellow backgrounds in both dialogs; valid fallback labels; invalid-source exclusion; category names; desktop/mobile stacking; and focus restoration.
- Local preview: checked at `http://127.0.0.1:4174/?category=Treadmills`; Product Spec and ISV dialogs for SF-T723030 were visually inspected in dark mode.
- Claude Artifact: version 26 from `6b96a0c` unchanged; Codex cannot publish it.
- Private Site: not published yet; pending this entry's commit and push to main.
- Practice data: not exported because first-export approval for this public repository is still pending. `npm run practice-report` read the existing Claude Artifact export with zero results, so answers, accuracy and most-missed fields/products are unavailable.
- Remaining issues: the master workbook contains several source anomalies; they are intentionally shown for review but excluded from automatic fallback when they fail validation. Blank ISV cells are hidden because they contain no information.
- Next steps: commit and push, publish the exact pushed SHA to the public private-Site URL, verify the live Product info / Product Spec / ISV behavior, then record the deployment.

## 2026-11-01: Codex — git pull reviewed; private Site version 38 published
- Changes: fast-forwarded `main` from `1fc8068` to `5821cde`; reviewed the six incoming Claude Code commits and their handoff entries. The changes add muted Product Spec unavailable values, fill structured V2 Product Spec data for 150 of 156 current products, rebuild the Treadmill and Elliptical templates from their selected sheets, and record Claude Artifact versions 24–26. Both the private Site `/api` path and `window.claude` fallback remain. Live read-only comparison found all 176 product identities present, 150 current-product `specDetails` pending the guarded one-time backfill, and only the documented `imageAvailability` metadata difference on ten archive records outside those specs.
- Files: `HANDOFF.md` only in this follow-up; deployed source is exact pushed main commit `5821cdee1c33faedffa9e2f6225bbc9ec790be58`.
- Tests: all 21 `tests/*.spec.cjs` files passed; `npm run build` passed; `npm run screenshots` passed and regenerated all 14 standard desktop/phone captures.
- Local preview: checked through the screenshot suite.
- Claude Artifact: published version 26 from `6b96a0c` by Claude Code; not changed by Codex.
- Private Site: PUBLIC version 38 from exact main SHA `5821cdee1c33faedffa9e2f6225bbc9ec790be58`; deployment `appgdep_6ae8284d8ebc8191b8fe759a8e4920ce` succeeded; environment revision 1 and public audience preserved.
- Practice data: not exported; first-export approval for this public repository is still pending. `npm run practice-report` read the existing Claude Artifact export with zero results, so answers, accuracy and most-missed fields/products are unavailable.
- Remaining issues: six current products remain without matched V2 sheets and 12 documented app-versus-sheet conflicts remain for owner review; see the preceding Claude Code handoff and `data/specifications/v2-conflicts.md`.
- Next steps: owner reviews the six unmatched products and 12 conflicts when ready.

## 2026-11-01: Claude Code — Claude Artifact version 26 from 6b96a0c (V2 Product Spec and rebuilt templates)
- Changes (owner request "publish both"):
  - Claude Artifact data: read all 176 `items` documents first. The only app-only differences from `data/*.json` are the known 2026-10-20 owner edits on SF-T724011, SF-T725067, SF-T722021 and SF-T722076 (workout-area width/length, one key dimension), still left for the owner to decide. Merged only `specDetails` into the 150 filled records (three batches, each write pinned with `if_version`). Re-read afterwards: all 156 current records' `specDetails` equal the repository, and no other field changed. The 20 off-Sunny records were not touched.
  - Republished `app/index.html` from 6b96a0c to the artifact URL. Before that, the live page matched 3f33fc1 (v25) plus the publish wrapper, so there were no Artifact-side page edits to merge. Capabilities carried forward (assets, db, downloads, user).
- Private Site: not published. Claude Code cannot reach it (AGENTS.md); Codex publishes it. It is still PUBLIC version 37 from 1fc8068, behind main by the "Unavailable" styling (3f33fc1), the V2 Product Spec import with its one-time backfill (4106ce5) and the rebuilt templates (6b96a0c).
- Files: HANDOFF.md
- Tests: unchanged since 6b96a0c (all 21 passed; build passed).
- Claude Artifact: published version 26 from 6b96a0c.
- Next: Codex publishes the private Site from main; the backfill `current-v2-spec-details-20261101` fills empty `specDetails` there once.

## 2026-11-01: Claude Code — Treadmill and Elliptical Product Spec templates rebuilt from the SF-T723030 and SF-E324028 sheets
- Changes (owner request): the owner compared SF-T723030 in the app with its spec sheet and asked for a treadmill template based on that sheet, and an elliptical template based on the elliptical sheet with the most information.
  - Treadmills: the template now follows the SF-T723030 sheet's rows, labels and order (gross/net weight, flywheel, assembled/folded/carton dimensions, footprint, max user weight/height, resistance and magnets, walking/running type, speed, incline type/levels/degrees/%, voltage, watts, amps, motor type, peak/continuous HP, belt, running surface, quick buttons, soft drop, shock absorption, motorized, foldable, storage, deck type, deck height, console rows, remote control, tests, features). Rows only the newer treadmill sheets carry are kept at the end of their section: UPC, roller size, handlebar height, FTMS, Wi-Fi, control on handlebar, fan, energy saver. The app summary rows Drive / motor, Speed / resistance and Workout-area width/length were dropped; the same facts appear in the sheet rows.
  - Ellipticals: SF-E324028 (34 filled fields, Specs sheet) is the richest elliptical sheet; the template follows its rows and order, adding motorized, drive mechanism, pedals both directions, self-leveling pedals, foot straps, control on handlebar, meter size, Bluetooth type/app, fan, energy saver and remote control. Crank type and foldable are kept for older sheets.
  - All 23 treadmills and 17 ellipticals were refilled from their sheets through the new templates (treadmills up to 58 fields, SF-E324028 43). Other categories are unchanged except two internal placeholders removed from "Tests / certifications": SF-B1805SMART ("SHARE WITH B1805") and SF-B024041 / SF-E324028 ("To de test").
  - Dialog fix (`app/index.html`, `dialogSpecs`): a current treadmill's comparison `keyDimensions` is its running area (`dimensionOrder` "length × width"), so it was shown as "Assembled dimensions". The app value now shows on "Running surface measurement" and the sheet's assembled dimensions on "Assembled dimensions". Treadmill speed shows on "Speed range", elliptical stride uses the numeric `strideLengthIn`, and a "Folded:" dimensions value shows on "Folded dimensions". The app still wins on every row it has.
  - Conflicts unchanged (12, `data/specifications/v2-conflicts.md`). `v2-sources.json` records the template basis. Only `specDetails` changed on the catalog records (150 filled, 6 untouched, checked against 63e3a25). The backfill key is unchanged because the earlier commit was never deployed.
- Files: `data/specifications/templates.json`, `app/index.html`, `data/treadmills.json`, `data/ellipticals.json`, `data/indoor-bikes.json`, `data/specifications/v2-sources.json`, `tests/v2-spec-details.spec.cjs`, `HANDOFF.md`.
- Tests: all 21 test files pass on Windows with installed Chrome and `npm run build` passes; the new checks cover both templates' sheet order, SF-E324028 values, the removed placeholders and the routed app values in the dialog. Removing the routing fails the test.
- Not published: Claude Artifact and private Site unchanged.
- Next: push both local commits to main; publish when the owner asks.

## 2026-11-01: Claude Code — Product Spec filled from V2 spec sheets for 150 of the 156 current-website products
- Changes (owner request, run on the owner's Windows PC):
  - Read all 456 files in "Sorted Master SPEC SHEET - V2" (438 .xlsx, 13 .xls, 3 .docx, 2 .pdf). A record is filled only when a visible sheet's MODEL # / Item# cell equals its SKU (spaces, dots, underscores and hyphens ignored; SMART, colour, size and other suffixes exact). File names, hidden sheets and the V2 CSV reports were not used for matching.
  - 150 records filled from 147 distinct sheets (SF-RBE420049, SF-RBE420035 and SF-RBE4886SMART are each listed in Ellipticals and Indoor Bikes; one sheet fills both, each through its own category template). 309 sheets match none of the 156.
  - Not filled (6): SF-E322004 and NO. 066-10 (no sheet), CB110S (only CB110), NO. 031-B (workbook has -GY/-GR/-BK/-PK only), SF-DB01-055 (workbook says SF-DB01-55; not assumed equal), SF-BH6996 (conflicting identifiers: MODEL # cell reads "POWER ZONE STRENGTH FLAT BENCH", PRODUCT NAME cell reads "SF-BH6996"). They show "Unavailable" until the owner confirms.
  - Stored as structured `specDetails` (same shape as the off-Sunny-web items: values, per-field file / sheet / cell evidence, source, notes), rendered by the shared category template. Product, folded and shipping dimensions stay separate, as do product vs shipping weight, peak vs continuous HP, user-weight limits vs rack/frame/component capacities. "No limit" is never read as a capacity (4 records note it). Template examples, N/A placeholders, Chinese translations, supplier/creator fields, master-carton/case-pack data, internal part numbers and two order-specific remarks were left out.
  - Templates (`data/specifications/templates.json`, mirrored in `app/index.html`): every category gains "Tests / certifications"; cardio categories gain FTMS, Wi-Fi and Plug / adapter; Treadmills gain treadmill type, deck type, deck / step-on height, roller size, quick speed / incline buttons, storage position and handlebar height; Indoor Bikes magnets, crank length and seat dimensions; Ellipticals step height and magnets; Rowers resistance type, flywheel weight, magnets and seat dimensions; Steppers resistance type, stride length and transport wheels; Pilates Reformers frame capacity, bench / carriage height, adjustable angles, springs / band pegs, compatible equipment and transport wheels; Racks pull-up bar user weight limit and component load limits; Weight Benches frame capacity, backrest dimensions, adjustable angles, bench height, height range, compact / extended dimensions and transport wheels; Weights weight tolerance; Essentials rope length and trampoline height. Fixed a duplicate "Monitor battery" row in the Essentials template.
  - The app wins: no existing value changed. Where a comparison column has a value the dialog still shows it. 12 conflicts across 9 products are listed in `data/specifications/v2-conflicts.md` (model, product, field, app value, Excel value, sheet file and cell).
  - Audit: `data/specifications/v2-sources.json` (file name, SHA-256, model cell evidence and cell references per field; unmatched products; identifier notes). No workbook is committed.
  - Private Site: `hydrateCurrentSpecDetails` in `server/worker.js` is a one-time backfill (catalog_meta key `current-v2-spec-details-20261101`) that fills only an empty `specDetails` on the same id, SKU and category of a current-website record; app edits and every other field stay.
  - Verified against HEAD: across the 156 records the only changed key is `specDetails`; names, prices, images, links, productSpecs/treadmillSpecs and photo masks are unchanged.
- Files: data/{treadmills,ellipticals,indoor-bikes,rowers,steppers,row-n-ride,pilates-reformers,racks,weight-benches,weights,essentials}.json, data/specifications/templates.json, data/specifications/v2-sources.json, data/specifications/v2-conflicts.md, app/index.html (template constant only), server/worker.js, tests/v2-spec-details.spec.cjs, HANDOFF.md
- Tests: all 21 tests/*.spec.cjs passed on Windows (Node 24, installed Chrome via a preload that swaps the committed /usr/bin/chromium path; committed paths unchanged), including the new tests/v2-spec-details.spec.cjs (template order and evidence across the 156, data hygiene, audit and conflict report, one-time backfill that keeps app edits, dialog layout identical per category with app values winning; it fails if the backfill call is removed). `npm run build` passed.
- Local preview: dialog checked through the new Playwright test (installed Chrome); no screenshots taken.
- Claude Artifact: not published (owner: the cloud Claude Code session syncs it on "git pull"). Still version 25 from 3f33fc1; behind main.
- Private Site: not published (Codex publishes). PUBLIC version 37 from 1fc8068; behind main. On first GET /api/items after deploy the backfill fills empty `specDetails` once.
- Practice data: not exported (no change).
- Remaining issues: owner to confirm the 6 unfilled records (above) and review the 12 conflicts. Claude Artifact `items` database will need the same `specDetails` when the cloud session syncs.
- Next steps: cloud Claude Code "git pull" (Artifact sync); Codex publishes the private Site and checks the backfill ran.

## 2026-11-01: Claude Code — Product Spec "Unavailable" styling; brighter available resource links
- Changes (owner request):
  - In the Product Spec dialog, missing values now read "Unavailable" (was "Not provided"), in a smaller (12.5px), dimmer style (`td.spec-unavailable`: muted colour at 0.7 opacity). Known values use the full text colour.
  - In the User Manual/Assembly Guide column, available links ("User manual ↗", "Assembly guide ↗", "Product Spec") now use the full text colour (white in dark mode) and turn accent red on hover. "Manual unavailable" and "Assembly guide unavailable" keep their wording and muted colour, as the owner asked.
- Not done yet: the owner asked to fill the Product Spec for the 156 current-website products from "Sorted Master SPEC SHEET - V2" on their Windows PC (`C:\Users\Asus\Desktop\Sunny\Sunny Product Finder\...`). Claude Code's cloud session cannot reach that folder, so it waits for the owner to upload the files, or for Codex to do it. Owner decisions for that import:
  - Keep the per-category templates; fields may be added to a category template when V2 sheets have useful details.
  - Where V2 disagrees with values the app already shows, keep the app value and report a side-by-side app vs. Excel conflict list.
- Files: app/index.html, tests/product-specs.spec.cjs (adds: no "Not provided" text, and "Unavailable" is smaller and lighter than a known value), HANDOFF.md
- Tests: all 20 tests/*.spec.cjs passed; `npm run build` passed. Dark-mode dialog and link column checked by screenshot.
- Local preview: checked.
- Claude Artifact: published version 25 from 3f33fc1.
- Private Site: PUBLIC version 37 from 1fc8068; behind main by this styling change. Codex publishes.
- Practice data: not re-exported (no change).
- Remaining issues: V2 spec import for the 156 is blocked on file access (above).
- Next steps: owner uploads the V2 folder (zip) to Claude Code, or asks Codex to run the import with the decisions above.

## 2026-11-01: Claude Code — git pull: Off Sunny web batch two and Product Spec synced to the Claude Artifact (version 24)
- Changes: reviewed Codex commits a0d5d9f, 1fc8068 and d0bb28c. They match their HANDOFF entries:
  - 10 new V3 archive records.
  - `specDetails` and `resourceLinks` for the first 10.
  - Category Product Spec templates (`data/specifications/templates.json`) and the dialog.
  - Dialog scroll reset.
  - `/api` and the `window.claude` paths are intact.
  - Test edits only raise counts for the 10 new records (166→176, 10→20 archive, 9→18 images, 0→17 manuals, 0→1 unavailable); no check was weakened. The new tests/product-specs.spec.cjs adds coverage.
- Claude Artifact data:
  - Read the 10 existing archive documents first. No app-only edits (only the Artifact image fields differ from the repository), so I added only `specDetails` and `resourceLinks`, pinned with `if_version`.
  - Uploaded 9 new official images (`*-official-v1.jpg`) to Artifact assets and created the 10 new `off-sunny-*` documents from `data/off-sunny-web/items.json`. Every field is unchanged except `imageAssetId`/`imageUrl` (`/_blob/<id>`). NO. 076 has no image, as in the repository.
  - The 156 current records were not touched. The database now holds 176 items.
- Files: HANDOFF.md
- Tests: all 20 tests/*.spec.cjs passed; `npm run build` passed; `npm run screenshots` passed (14 PNGs). Preview `?source=off-sunny-web&category=All` at 1440 and 390: 20 rows, 17 manual links, 8 assembly links, 20 Product Spec links, 1 "Image unavailable" (NO. 076), Product Spec dialog opens, no page errors.
- Local preview: checked.
- Claude Artifact: published version 24 from d0bb28c.
- Private Site: PUBLIC version 37 from 1fc8068 (Codex); same app code as main.
- Practice data: not re-exported (no change).
- Remaining issues: none new. Resource gaps and source inconsistencies are as Codex recorded in data/off-sunny-web/batch-two-notes.md.
- Next steps: none.

## 2026-10-30: Codex — PUBLIC Site version 37 published and verified from 1fc8068
- Changes: published the complete Off Sunny web second batch, original-ten Product Spec backfill, resources and final dialog scroll reset. Source was already pushed to main and includes 467604e. No further application/data changes in this handoff-only commit.
- Files: HANDOFF.md.
- Tests: all 20 tests/*.spec.cjs passed on the final application commit; build and all 14 standard desktop/phone screenshots passed. Dedicated spec tests cover reopen-at-top, keyboard/focus, scrolling, escaped source values and Claude fallback. Final live browser checks passed with zero page errors.
- Local preview: checked at 1440px/390px. Final live checks independently confirmed all 156 current records unchanged, existing archive ten changed only by specDetails/resourceLinks, new ten identical to canonical JSON, 156/20/176 view counts, all 19 available archive images decoded, 17 manual links, eight assembly links, desktop/phone Product Spec dialogs, reopen at scrollTop 0, and left/right picture navigation. NO. 076 displays Image unavailable. No resource links were clicked in production during QA.
- Claude Artifact: not published by Codex; remains version 23 from c0c0d06. It is behind the batch/spec implementation (a0d5d9f) and dialog reset (1fc8068); Claude Code must sync the 20 archive records' metadata, insert only the new ten and upload nine new images while preserving Artifact asset URLs/custom edits, then publish its own link.
- Private Site: PUBLIC version 37, built from exact main SHA 1fc80681611b33477259cba73e5c4ece26353d12. Saved version appgprj_6ac574cb8a248191bf83b10b05b0a7df~appgver_6dd6fcbb3974819195740410c5f8213d; deployment appgdep_6ae5380de6a881919c8f59f9035b4851 succeeded. Verified saved-source provenance and public access after deployment; environment revision remains 1. URL: https://sunny-product-finder.steven-peace.chatgpt.site/?source=off-sunny-web&category=All
- Practice data: no new export (first-export permission pending for the public repository); existing local report has zero records, so no accuracy/missed-field/product statistic is available from that export.
- Remaining issues: missing resources and source inconsistencies are explicitly labelled/documented in batch-two-notes.md. NO. 074-L, NO. 083 and NO. 076 have no verified manual; NO. 076 has no usable image. No preview/deployment blocker remains.
- Next steps: owner can select Off Sunny web and open Product Spec below the manual/assembly links. Claude Code runs the incoming routine and performs its Artifact sync. Site has all main application/data changes; this follow-up entry does not require another publication.

## 2026-10-30: Codex — Site version 36 verified; reset Product Spec to the top on each open
- Changes: PUBLIC Site version 36 deployed from a0d5d9f069d228234905465b1e5373fc8dab2f10 (includes 467604e). Final live verification confirmed 156 current records unchanged in every API field, existing ten archive records changed only by the two new metadata fields, ten new records identical to canonical JSON, counts 156/20/176, 19 decoded archive images, 17 manual links, eight video links, desktop/390px dialogs, keyboard image navigation and zero page errors. No resource links were clicked in production, so verification did not create artificial click counts.
- Live QA correction: a check originally waited on a lazy image nearly 4,000px above the viewport; bringing it into view loaded it successfully. This was a verifier condition, not a preview connection failure. Inspection also caught retained dialog scroll on phone after reopening; the app now resets the Product Spec body to the top on every open, with a regression check after scrolling/closing/switching products.
- Files: app/index.html, tests/product-specs.spec.cjs, HANDOFF.md.
- Tests: all 20 suites passed after the scroll reset, including the new reopen-at-top regression assertion. Build passed; the screenshots script refreshed all 14 desktop/phone PNGs and dedicated spec screenshots passed.
- Local preview: desktop and 390px Product Spec checked; live screenshots saved in work/outputs/product-spec-live-{desktop,phone}.png.
- Claude Artifact: not published by Codex; remains version 23 from c0c0d06 and needs the batch/spec sync described below.
- Private Site: PUBLIC version 36, exact build SHA a0d5d9f069d228234905465b1e5373fc8dab2f10; environment revision 1 and access unchanged. This dialog reset will be republished from its tested pushed commit.
- Practice data: not exported; first-export permission pending for this public repository. Existing local export/report has zero records, with no current live-usage claim.
- Remaining issues: unavailable resources remain as recorded in the batch notes; no new catalog discrepancy found.
- Next steps: publish the tested dialog reset and record the final deployed version/source SHA.

## 2026-10-30: Codex — Off Sunny web batch two and category-based Product Spec dialogs
- Changes: reviewed incoming Claude Code commits 31f554a, c0c0d06 and 31fa06c (Artifact sync/owner links); all matched HANDOFF. Added structured specs and verified resources to the existing ten archive records; imported only the ten newly requested V3 files. Holder Template contains NO. 082. SF-T7515 and SF-T7515SMART remain separate; NO. 077GR is not replaced with another SMART variant. Normalized exact-model comparison found no duplicate against the current 156 or the first archive ten.
- Catalog: Current website 156 / Off Sunny web 20 / All 176. Original 156 canonical files unchanged. Read-only comparison against all 166 deployed records before writing found no business-data differences (missing/null fields normalized). Existing archive names, images and comparison fields preserved; only missing structured metadata is backfilled. Import markers/INSERT OR IGNORE prevent overwrites or resurrection of deleted first-batch items.
- Product Spec: one ordered template per category, beneath manual/assembly links; native dialog with desktop/phone scrolling, Close/Escape, focus containment/return, background scroll lock and escaped source text. Both /api and window.claude paths retain specDetails/resourceLinks on load, single edit, bulk edit and CSV resource export. Comparison fields remain authoritative when edited. Internal contacts/costs/placeholders excluded; missing values are Not provided and source discrepancies are explicit.
- Resources/images: 17 manuals and eight exact-model assembly videos across 20 archive rows. No verified manual for NO. 074-L, NO. 083 or NO. 076; promotional videos are not substituted. CB110 PDF cover checked explicitly. Nine new exact-model official images; NO. 076 has no official or embedded image and remains Image unavailable. Combined archive has 19 images. Official image/PDF/video evidence, source/asset hashes and cell references are in archive audit files.
- Files: app/index.html; server/worker.js; data/off-sunny-web/items.json, resources.json, batch-two-sources.json, batch-two-images.json, batch-two-notes.md; data/specifications/templates.json; nine data/images/off-sunny-web/*-official-v1.jpg; tests/product-specs.spec.cjs and updated catalog-count/image assertions; HANDOFF.md.
- Tests: all 20 tests/*.spec.cjs passed on final application/data, including existing-10 upgrade/new-10 import, deletion/custom-edit preservation, legacy-client metadata retention, exact archive link telemetry, shared templates, mobile scrolling/focus, escaped values and Claude fallback. Build passed; screenshots script produced 14 PNGs; dedicated archive and Product Spec desktop/390px screenshots also checked. Local screenshot navigation initially returned ERR_NETWORK_ACCESS_DENIED under the restricted network; the same script succeeded with permitted network access. The new dialog test exposed delayed overflow restoration; fixed synchronously and verified.
- Local preview: checked, desktop 1440px and phone 390px; image viewer arrows remain functional.
- Claude Artifact: not published by Codex; remains version 23 from c0c0d06. Claude Code must sync these 20 archive records/resources/specs and nine new assets, preserving its /_blob image URLs and existing custom edits, then publish.
- Private Site: not yet published from this implementation commit; currently PUBLIC version 35 from 0f485eedb20d50f6cee3be1476c0a894cc646b15. Publication and exact build SHA will be recorded in the follow-up entry. Current public access/admin settings will be preserved.
- Practice data: not newly exported (public repository; first-export permission still pending). Existing local report has zero exported answers, so accuracy and most-missed fields/products are unavailable; this is not a statement about current live practice usage.
- Remaining issues: unavailable resources stay labelled; NO. 076 and NO. 084 source dimension units are not labelled. SF-E3872's source no-limit wording is not represented as unlimited capacity. Other source inconsistencies are listed in each dialog and batch-two-notes.md.
- Next steps: push tested main, package/publish the Site, verify live records/resources/spec dialogs and unchanged original records, then append deployment provenance. Claude Code handles Artifact synchronization separately.

## 2026-10-30: Claude Code — Claude Artifact: owner links to the Site's Accounts, Public Usage Analysis and Feedback
- Changes: the owner noticed Accounts, Public Usage Analysis and the Feedback button are missing on the Claude link. They are Site-only on purpose: outside visitors can't save anything in the Artifact, so local copies would stay empty. The owner chose links. In the Claude Artifact only, when `user.isOwner()` is true:
  - The section menu shows "Accounts ↗" and "Public Usage Analysis ↗"; they open `https://sunny-product-finder.steven-peace.chatgpt.site/?view=accounts|usage` in a new tab.
  - "Feedback ↗" opens the Site's Public Usage Analysis, where visitor feedback is listed.
  - Non-owners see none of these.
  - Deep links `?view=accounts|usage` on the Artifact fall back to the catalog without opening the Site.
  - The private Site's behaviour is unchanged: `pr.siteLinks` is only set in the Artifact runtime.
- Files: app/index.html, tests/artifact-site-links.spec.cjs (new), HANDOFF.md
- Tests: all 19 tests/*.spec.cjs passed; `npm run build` passed.
- Local preview: checked through the new Artifact-runtime test (owner and non-owner).
- Claude Artifact: published version 23 from c0c0d06.
- Private Site: PUBLIC version 35 from 0f485ee. This change has no effect on the Site, but its app code differs from main until Codex next publishes.
- Practice data: not re-exported (no change).
- Remaining issues: the Site URL is written in app/index.html; update it if the Site address changes.
- Next steps: Codex runs "git pull".

## 2026-10-30: Claude Code — git pull: Off Sunny web pilot synced to the Claude Artifact (version 22)
- Changes: reviewed Codex commits 2f1dd8a, f42a0f4, ebd6eb7, 7fddc9f, 0f485ee, 7088dc1. They match their HANDOFF entries:
  - 10 V3 reference products as a separate `off-sunny-web` catalog source.
  - Source selector (Current website 156 / Off Sunny web 10 / All 166).
  - "Image" column wording; official-first images; the Worker packages the images.
  - New AGENTS.md image-priority rule.
  - `/api` and the `window.claude` fallback are intact, and the Artifact boot mapping keeps `catalogSource` and `sourceFile`.
  - New tests add coverage; no assertion was weakened.
- Claude Artifact data:
  - Uploaded the 10 `data/images/off-sunny-web/*-official-v1.jpg` files to the Artifact asset store.
  - Created the 10 `off-sunny-*` item documents from `data/off-sunny-web/items.json` (none existed before; checked first). Every field is identical to the repository, except `imageAssetId` and `imageUrl` (`/_blob/<id>`), because the Artifact cannot serve `/api/catalog-images/...`.
  - The 156 current records are untouched. Read back all 10: 0 field mismatches.
- Files: HANDOFF.md
- Tests: all 18 tests/*.spec.cjs passed. `npm run build` passed; `npm run screenshots` passed (14 PNGs). Preview `?source=off-sunny-web`: 10 rows, all 10 images decoded on desktop, no page errors.
- Local preview: checked.
- Claude Artifact: published version 22 from 7088dc1.
- Private Site: PUBLIC version 35 from 0f485ee (Codex); same app code as main.
- Practice data: not re-exported (no change).
- Remaining issues: none. For future off-Sunny imports, Claude Code must again upload the images to Artifact assets; data/*.json image paths for that source point to Site routes.
- Next steps: none.

## 2026-10-30: Codex — official-first image refresh published as version 35
- Changes: all ten pilot models now use verified official images; 7150 image available and 8730G gold image correct. Official-first -> spec sheet -> unavailable rule recorded in AGENTS.md. Source group/category/specs/prices/product links unchanged. Repaired v34 current-image build-path regression.
- Files: HANDOFF.md release record.
- Tests: 18 suites passed; standard/import captures and source contact sheet checked; packaged Worker route/bytes check passed. Live headless Chrome decoded all ten 1200px official images and verified 156 current-view rows plus a current product image. In-app browser binding failed with browser.user unavailable; headless live verification succeeded. Read all live DB rows: 166 total, ten versioned official image URLs, original current 156 strings unchanged.
- Local preview: checked; live screenshot at work/outputs/official-images-live.png.
- Claude Artifact: not published; Claude Code must sync official asset metadata, AGENTS rule and source before republishing.
- Private Site: PUBLIC version 35 from exact main SHA 0f485eedb20d50f6cee3be1476c0a894cc646b15; deployment appgdep_6ae5295767bc81919b641f36c5a3c5e6 succeeded; public audience/admin environment revision 1 unchanged.
- Practice data: not exported (public repository permission pending).
- Remaining issues: source grouping retained even when official product/support pages exist; no sales-status inference.
- Next steps: refresh Off Sunny web catalog; future imports follow AGENTS image priority.

## 2026-10-30: Codex — official-first images for all ten pilot models
- Changes: searched Sunny by each exact SKU/model, checked product variant SKUs (eight models) and exact-model official assembly pages (SF-B2715/SF-E3875). All ten now use official images; 7150 gains an image and 8730G gains the gold variant. Shared mat image is explicitly assigned to both matching variants. Rejects CB110S/SMART/accessory near matches. No catalog-source/category/spec/price/product-link changes. Sheet assets retained as fallback. AGENTS.md now requires official exact-model search first, sheet extraction second, Image unavailable last for every offsite import; record provenance and preserve user uploads.
- Files: AGENTS.md, data/off-sunny-web/items.json/official-images.json/README.md, ten versioned image assets, scripts/build.mjs, server/worker.js, three image/import tests and fixture, HANDOFF.md.
- Safety: read all 166 live records before editing; nine known sheet image paths and one empty 7150 image, no custom uploads. Guarded one-time upgrade replaces only known previous sheet URLs or empty fields; preserves custom assets/URLs. Versioned paths avoid stale image caches. Practice text masks checked; 7150 model/name panel covered.
- Tests: existing 17 suites passed; new packaged-build image suite passed (18 total). Standard and offsite desktop/phone captures generated/checked. Exact bytes, exact-SKU variant selection evidence, ten decoded images, legacy-image replacement and custom-upload preservation verified. Found/fixed a v34 packaging regression where broad filename replacement also changed current image paths; restored product-id paths and added built-Worker test verifying current external-fetch path and embedded official bytes.
- Local preview: checked; all ten official source images visually inspected in contact sheet.
- Claude Artifact: not published; Claude Code must sync new assets/metadata and AGENTS rule, then republish.
- Private Site: publication pending from this pushed commit; public access/admin environment unchanged.
- Practice data: not exported (public repository permission pending).
- Remaining issues: finding official product/support pages does not independently establish current sale/discontinued status; retained user's source grouping. Mat variants share official product image. No unsupported substitute images.
- Next steps: publish and verify all ten live images plus current-image routing.

## 2026-10-30: Codex — spec-sheet images published as version 34
- Changes: Image column/CSV wording; nine extracted original product images; 7150 Image unavailable. Both 8730 sheets share the same silver image, kept as supplied. Unrelated workbook diagrams not imported.
- Files: HANDOFF.md release record.
- Tests: all 17 suites passed, plus practice/offsite UI suites after final source-scoped practice adjustment. Standard and import-specific desktop/phone captures checked; Worker/archive build passed. Live UI confirms Image header, nine decoded images and sole 7150 unavailable label. Read all 166 live DB rows: nine archive images, original 156 data strings unchanged.
- Local preview: checked; live offsite catalog opened and retained for user.
- Claude Artifact: not published; Claude Code must sync archive images/canonical metadata and publish latest source.
- Private Site: PUBLIC version 34 from exact main SHA ebd6eb7a30c43269084857a37a63d5f008ac3edb; deployment appgdep_6ae526f6f73c81919a35735b43e5eb44 succeeded. Audience/admin environment revision 1 unchanged; no migrations.
- Practice data: not exported (public repository permission pending).
- Remaining issues: 7150 source has no embedded image; low-quality source images retained and 8730G silver image discrepancy documented.
- Next steps: refresh Off Sunny web catalog.

## 2026-10-30: Codex — embedded spec-sheet images for V3 pilot
- Changes: Picture column/layout label and CSV header renamed Image. Extracted/visually checked nine source product images: NO.074-L, NO.083, 8730, 8730G, NO.025, SF-B2715, CB110, SF-E3872, SF-E3875. 7150 Word file has no embedded image and displays Image unavailable; current 156 image data unchanged. XLS drawings reassembled from BIFF MSODRAWINGGROUP/CONTINUE records; unrelated template diagrams excluded. Both 8730 sheets supply the same silver treadmill image, retained without recoloring. Images fitted on white 1200x900 canvases, SHA-256/provenance in images.json. E3875 warehouse/frame labels masked only during practice.
- Delivery: Worker embeds JPEGs at build time and serves canonical image paths without GitHub runtime fetch. Preview serves the same paths. Guarded one-time backfill fills empty image/url fields only when offsite source/file match; custom existing URLs/uploads are never replaced. Source selector also scopes practice pool/category counts/distractors, so new photos do not mix sources by default. No migrations/access changes.
- Files: app/index.html, data/off-sunny-web/items.json/images.json/README.md, nine data/images/off-sunny-web/*.jpg, scripts/build.mjs, scripts/preview.mjs, server/worker.js, tests/off-sunny-web.spec.cjs, tests/sheet-images.spec.cjs, tests/usage-fixture.cjs, HANDOFF.md.
- Tests: all 17 suites passed; standard 14 captures generated. Import UI asserts nine fully decoded 1200px images, exactly one Image unavailable and Image header. Initial new assertions used a missing header data-key and did not account for existing reorder grip; corrected selector/assertion without reducing behavior checks. New server suite verifies exact JPEG bytes, missing-path 404, guarded upgrades, custom-upload preservation, practice masks and idempotency. After final practice-source adjustment, practice and offsite UI suites passed again; desktop/phone image captures checked.
- Local preview: checked with real Worker/SQLite integration and standard preview. Before editing, read all 166 live rows; ten offsite image fields were empty, no uploads to reconcile. V3 originals untouched.
- Claude Artifact: not published; fallback retained. Claude Code must sync canonical archive images/metadata and republish.
- Private Site: publication pending from this pushed commit; PUBLIC audience and existing secrets preserved.
- Practice data: not exported (public repository permission pending).
- Remaining issues: low source resolution/warehouse backgrounds retained; 8730G sheet's image matches 8730; 7150 unavailable. No generated substitute images.
- Next steps: publish, verify live nine images and current 156 preservation, record version/SHA.

## 2026-10-30: Codex — off Sunny web pilot published as version 33
- Changes: ten requested V3 reference records published with source selector and plain muted category annotation. Default current catalog remains 156; archive 10; combined 166.
- Files: HANDOFF.md release record.
- Tests: all 16 suites passed; standard preview captures passed with network permission after restricted localhost denial; import-specific desktop/phone checked. Worker/archive build and deployment succeeded. Opened live Site and verified source selector, all ten records, category grouping and specifications through visible UI. Live DB read confirms 166 rows/10 off-sunny-web; all original 156 data strings byte-identical to the pre-import read.
- Local preview: checked; live UI opened at ?source=off-sunny-web and All category selected.
- Claude Artifact: not published; currently version 21 from 9672157 per Claude handoff. Claude Code must sync archive records from nested canonical data/off-sunny-web/items.json (safe insert only), then publish latest app.
- Private Site: PUBLIC version 33 from exact main SHA 2f1dd8a461e27baaf0744101604d1ebff9ae3892; deployment appgdep_6ae523b15a808191b08280c34f2b2c2c succeeded. Existing public audience, admin environment revision 1 and databases retained; no migrations.
- Practice data: not exported (public repository permission pending).
- Remaining issues: no verified pictures/prices/product/manual/assembly links for this pilot; originals untouched. Adjustable DB import deferred because not in this explicit list.
- Next steps: review the ten records; additional source files require next selected batch.

## 2026-10-30: Codex — ten V3 off Sunny web reference products
- Changes: imported only the ten requested V3 files as separate off-sunny-web records (NO.074-L, NO.083, 7150, 8730, 8730G, NO.025, SF-B2715, CB110, SF-E3872, SF-E3875). Current website remains default 156; Off Sunny web 10; All products 166. Existing category types preserved; muted plain grey off Sunny web text below category label, no badge. Source selector works desktop/mobile, updates URL, scopes counts/search/suggestions/CSV/comparison; numeric tier cohorts keep current/offsite separate. CSV includes Catalog source. Archive IDs are namespaced; source metadata retained through edits and bulk saves. No exact overlaps in this batch; CB110 is distinct from current CB110S. Adjustable DB workbook is outside this explicit batch and not imported.
- Data: data/off-sunny-web/items.json plus per-file SHA-256/cell provenance and README; original source files untouched. Build/preview load archive alongside current canonical category files. One-time INSERT OR IGNORE upgrade adds only the archive records, keeps current rows unchanged and does not resurrect deleted records. No schema migrations.
- Limitations: prices, product URLs, pictures and resource guides are unavailable until verified; no fabricated links/prices. E3872's “no limit” user-weight phrase is not stored as unlimited safe capacity; source discrepancies documented. Mats, cadence sensor and doorway bar are Essentials. Both 8730 sheets label shared 8730/8730G; one record per requested model. Sources are internal company specification sheets, not a live website status claim.
- Files: app/index.html, scripts/build.mjs, scripts/preview.mjs, server/worker.js, data/off-sunny-web/, tests/off-sunny-web.spec.cjs, tests/usage-fixture.cjs, HANDOFF.md.
- Tests: all 16 suites passed. New integration verifies original 156 byte-equivalent records preserved, 10 imported once, null-link edit/source preservation, guest write denial, counts/filter persistence, distinct CB110, plain source labels and 390px fit. Corrected local fixture run() to provide D1 meta.changes after initial PUT fixture failure. Import screenshots desktop/phone checked. Standard screenshot command initially hit ERR_NETWORK_ACCESS_DENIED on localhost; rerun with approved network permission passed.
- Local preview: checked (standard captures and Worker/SQLite import fixture). Pre-import read all 156 deployed rows; meaningful catalog fields/specs matched repository after null/absent normalization. Incoming Claude docs-only commit 6537a86 reviewed, Artifact v21; no application changes in incoming work.
- Claude Artifact: not published; fallback preserved. Claude Code must sync archive items with safe insert-only identities; root data/*.json intentionally remains current 156.
- Private Site: publication pending from this pushed commit; preserve PUBLIC audience and existing admin secrets.
- Practice data: not exported (public repository permission pending). New records have no verified pictures and are excluded from picture practice.
- Remaining issues: verify/import pictures and resource links in a later request; next source batch requires explicit selection.
- Next steps: publish, verify archive count and current-record preservation live, record exact version/SHA.

## 2026-10-30: Claude Code — git pull: reviewed 33 Codex commits (172a153..9672157); Claude Artifact version 21
- Changes: reviewed the commits against their HANDOFF entries: simplified sidebar and mobile cards; SKU links to product pages; "User Manual/Assembly Guide" column (manuals and YouTube guides embedded in app/index.html from data/manuals/*.json); CSV with guide URLs and Excel UTF-8; public Site with guest catalog-only views; admin-only Public Usage Analysis (link clicks, timing, charts) and public feedback widget (migrations 0003, 0004); official `productSpecs` for the eight remaining categories; "Model number" wording. Worker: anonymous writes are limited to `/api/public-usage/click`, `/api/public-usage/events` and `/api/feedback` (same-origin, size-bounded, validated, 90-day retention); all usage and feedback reads are admin-only; catalog and practice writes still need a signed-in user. The Artifact runtime is unaffected: telemetry and feedback only run when the source is the private Site, and practice stays on for signed-in Artifact viewers. Test edits: every removed assertion has a renamed or updated replacement, except the mobile spec-cell width check, replaced because mobile spec cells are now intentionally hidden. The two issues I flagged on 2026-10-23 (phone category popup layout, desktop selector spacing) are fixed.
- Catalog data: read the Artifact `items` database (156 docs, no edits since my last write). All 93 items whose `productSpecs` changed still matched the old repository data, so I wrote only `productSpecs`, pinned with `if_version` (two atomic batches). No conflicts; no other fields touched.
- Files: HANDOFF.md
- Tests: all 13 tests/*.spec.cjs passed. `npm run screenshots` passed. Phone category popup and desktop catalog inspected.
- Local preview: checked via screenshots.
- Claude Artifact: published version 21 from 9672157.
- Private Site: version 32 (Codex); same app code as main.
- Practice data: not re-exported (no change).
- Remaining issues: none found. Note: anonymous feedback has only duplicate protection (same comment within 60 seconds), not a rate limit; fine at current traffic, worth revisiting if spam appears.
- Next steps: none.

## 2026-10-28: Codex — model terminology published as version 32
- Changes: published model-number wording; no identifiers or data changed.
- Files: HANDOFF.md release record.
- Tests: 15 suites passed; screenshots checked; build and deployment succeeded.
- Local preview: checked.
- Claude Artifact: not published; Claude Code sync required.
- Private Site: PUBLIC version 32 built from exact main SHA 9a5509b59a15c17c61c732c6d0b1e70473d1427c; deployment appgdep_6ae230c5eaac8191b415dfc797839f93 succeeded. Audience/environment unchanged.
- Practice data: not exported (public repository permission pending).
- Remaining issues: none for wording change.
- Next steps: refresh the app.

## 2026-10-28: Codex — customer-facing model number terminology
- Changes: replaced visible SKU wording with model number; Model / Item columns, Model Practice navigation, search/copy/edit/practice/progress labels and CSV Model number (SKU). Internal sku keys, SKU_RE parser, stored records, routes and identifiers unchanged.
- Files: app/index.html, tests/practice.spec.cjs, HANDOFF.md.
- Tests: all 15 suites passed across the verification run. Initial page-load check caught an accidental constant rename, restored before continuation; practice label assertions then updated to new exact wording (behavior assertions retained). Fourteen desktop/phone screenshots generated; catalog screenshot checked. Both runtimes retained; no data/schema changes.
- Local preview: checked.
- Claude Artifact: not published; Claude Code sync required.
- Private Site: publication pending from this pushed commit; public access unchanged.
- Practice data: not exported (public repository permission pending).
- Remaining issues: none for this wording change.
- Next steps: publish and record exact source/version.

## 2026-10-28: Codex — official specifications published as version 31
- Changes: published remaining-category specifications and preservation-safe missing-field import.
- Files: HANDOFF.md release record.
- Tests: 15 suites passed; Worker build passed; deployment succeeded. Read all 156 live DB rows after publication and compared every non-null canonical productSpecs field: zero differences. Standard and category captures generated; desktop visually checked.
- Local preview: checked; live specification import confirmed through read-only Sites database tools.
- Claude Artifact: not published; Claude Code source/catalog sync required.
- Private Site: PUBLIC version 31 from exact main SHA ca232676ebf7a9d8670b022f2013d89dd97805f8; deployment appgdep_6ae21de19c348191868bd64ba6eeb528 succeeded. Existing public audience and environment revision 1 preserved.
- Practice data: not exported (public repository permission pending).
- Remaining issues: nine products without relevant published specifications; all missing fields remain neutral, variant ranges retained.
- Next steps: refresh catalog; consult specification-sources audit for individual product gaps.

## 2026-10-28: Codex — official specifications for remaining categories
- Changes: checked 102 entries across Indoor Bikes, Steppers, Row-N-Ride, Pilates Reformers, Racks, Weight Benches, Weights and Essentials using official saved product pages; added relevant specification fields to 93. Nine have no applicable published measurements or an unavailable page (SF-DB01-055 HTTP 404), retained as blank. Per-SKU sources/raw official fields/import values recorded. All existing treadmill/elliptical/rower values preserved. Overall/folded/variant-range dimensions are not workout-area dimensions; rack capacity is not user weight.
- Files: eight category JSON files, data/specification-sources/remaining-categories.json, data/catalog-specifications-notes.md, server/worker.js, tests/server.spec.cjs, tests/official-specifications.spec.cjs, HANDOFF.md.
- Tests: all 15 suites passed. Initial server assertion expected only 31 productSpecs rows; retained exact 31 elliptical/rower assertion and added exact 124 total after expansion. New upgrade test verifies null-group repair, missing-field fill, preserved custom name/capacity and rack/user distinction. Standard screenshots and new bike desktop/phone captures generated; desktop checked. Both UI runtimes retained.
- Local preview: checked using local catalog/Worker fixture. All 156 live rows read before edits; compared names, SKUs, categories, prices, URLs, photo masks and specification groups to repository, no differences. Direct public API read returned HTTP 403; used supported read-only Sites DB tools instead.
- Claude Artifact: not published; Claude Code must sync source and canonical data.
- Private Site: publication pending from this pushed commit; SQL guarded one-time fill only missing fields, preserves current values and SKU/category; public access unchanged.
- Practice data: not exported (public repository permission pending).
- Remaining issues: nine products lack relevant specs; variant ranges stay labeled as ranges; no guessed values. Workout width/length null when not explicitly advertised as workout area.
- Next steps: publish, verify deployed data and record exact SHA/version.

## 2026-10-28: Codex — numeric alignment published as version 30
- Changes: published centered usage metric values and table click counts; text remains left-aligned.
- Files: HANDOFF.md release record.
- Tests: 14 suites passed, screenshots checked, Worker build passed; deployment succeeded.
- Local preview: checked desktop/phone fixture captures.
- Claude Artifact: not published; Claude Code sync needed.
- Private Site: PUBLIC version 30 from exact main SHA f17db8f526250302ea7088ab146bc1605c02993e; deployment appgdep_6ae21a167254819185eee5b701c9b7b8 succeeded. Public audience/environment unchanged.
- Practice data: not exported (public repository permission pending).
- Remaining issues: none for this change.
- Next steps: refresh Public Usage Analysis.

## 2026-10-28: Codex — center usage numbers
- Changes: centered Public Usage Analysis metric-card values, product click counts and daily click counts on desktop/mobile. Labels, headings, dates, product/category descriptions and chart positions remain unchanged.
- Files: app/index.html, HANDOFF.md.
- Tests: all 14 suites passed; standard screenshots generated; usage chart desktop/phone captures regenerated and desktop visually checked. CSS-only scoped change; API and Claude fallback intact.
- Local preview: checked with local Worker fixture.
- Claude Artifact: not published; Claude Code sync needed.
- Private Site: publication pending from this pushed commit; public access unchanged.
- Practice data: not exported (public repository permission pending).
- Remaining issues: none for this adjustment.
- Next steps: publish and record exact version/source.

## 2026-10-28: Codex — usage charts published as version 29
- Changes: published stacked daily resource clicks and median/P90 resource-time charts from tested main.
- Files: HANDOFF.md release record only.
- Tests: 14 suites passed; chart suite passed again after responsive sizing refinement. Worker/archive build passed; deployment succeeded.
- Local preview: desktop/390px chart screenshots checked using seeded local fixture; production admin chart interaction not separately exercised.
- Claude Artifact: not published; Claude Code sync required; runtime fallback preserved.
- Private Site: PUBLIC version 29 built from exact main SHA 2d171c68586faa1516d5b949bc8d2cbca8545a1c; deployment appgdep_6ae2189ef8f08191b57a80fd69634a20 succeeded. Public audience and environment revision 1 unchanged; no migrations needed.
- Practice data: not exported (public repository permission pending).
- Remaining issues: no historical timing backfill; UTC daily dates.
- Next steps: refresh and open Public Usage Analysis as admin.

## 2026-10-28: Codex — public usage trend charts
- Changes: added daily resource-click stacked areas and daily search-to-resource median with optional P90. Period/category/type filters apply; hover, focus and tap show daily counts or timing/sample totals. Zero-click days show zero, untimed days break the line. Summary cards above charts; responsive phone layout. Uses existing telemetry without new collection or migrations.
- Files: app/index.html, server/worker.js, tests/usage-charts.spec.cjs, tests/catalog-specifications.spec.cjs, HANDOFF.md.
- Tests: all 14 suites passed; chart integration checks exact daily quantiles, filters, gaps, P90, keyboard/tap, empty data and 390px layout. Initial catalog-specifications test failed with a 30s Close options timeout: fixed its resize race by waiting for automatic popup closure rather than attempting to click a disappearing button; retained all assertions. Fourteen standard screenshots plus desktop/phone chart captures generated and visually checked; final responsive adjustment passed chart suite again.
- Local preview: checked with real Worker/SQLite and headless Chrome; fixture data only, no fabricated production analytics.
- Claude Artifact: not published; fallback retained, Claude Code sync needed.
- Private Site: publication pending from this pushed commit; current PUBLIC version 28. No access changes.
- Practice data: not exported (public repository permission pending).
- Remaining issues: historical timing cannot be reconstructed; sparse days show individual points. Daily reporting uses UTC.
- Next steps: publish and record exact version/source SHA.

## 2026-10-27: Codex — timing, health and feedback published as Site version 28
- Changes: published desktop catalog scope note, search/category-to-resource median/P90, load/error/recovered-delivery metrics, bounded duplicate-safe retry outbox and minimal public feedback widget with private admin comments. All four excluded measurements remain unimplemented.
- Files: HANDOFF.md and README.md endpoint wording only; deployed source unchanged.
- Tests: full 13-suite run passed, then server mixed-stale-event and browser retry/feedback integration passed after the server-only retry safeguard. Fourteen standard captures and new feedback/performance captures passed/inspected. Worker build passed. Live clean browser confirmed all 156 items, note visible desktop/hidden at 390px, no extra feedback input fields, mobile fit, analytics GET 403 and invalid feedback/events POST 400.
- Local preview: desktop/phone form and admin metrics/comments checked against real Worker/SQLite fixture.
- Claude Artifact: fallback preserved; Site analytics/feedback disabled there. Claude sync required for source alignment.
- Private Site: PUBLIC version 28 from exact main SHA 70fd692f03b30496bc1fcc20a1d9d3f35f45f4d7; deployment appgdep_6ae1204252dc819196fea928134941aa succeeded. Migration 0004 confirmed applied: public_feedback and public_telemetry_events present alongside existing tables. Admin environment revision 1 and public audience preserved.
- Practice data: not exported (public-repository permission pending); catalog/practice and old click totals retained.
- Remaining issues: no historical timing backfill; recovered-failure metrics cannot represent permanently blocked reporting. QA submitted no production feedback or resource clicks; anonymous live verification can add a normal catalog-load timing sample. Actual admin interactions/quantiles/escaping tested locally; live public privacy restrictions verified.
- Next steps: refresh the app; admins open Public Usage Analysis to see new metrics and recent comments. Documentation follow-up does not change deployed app.
## 2026-10-27: Codex — prevent an obsolete queued link blocking telemetry
- Changes: schema-valid queued clicks for a removed product or removed resource are acknowledged as discarded without storing them, so valid events in the same batch still arrive. Malformed/cross-origin requests remain rejected.
- Files: server/worker.js, feedback-performance-server test, HANDOFF.md.
- Tests: mixed valid/stale batch assertion passed, including no stored stale event. Timing/retry/feedback browser integration passed after this server-only safeguard; prior full 13-suite run and screenshots passed unchanged UI.
- Local preview: existing checked desktop/phone layout unchanged.
- Claude Artifact: no effect; Site-only endpoint.
- Private Site: not published yet; release includes this commit rather than prior prepared archive.
- Practice data: not exported (permission pending); no production data changed.
- Remaining issues: documented bounded outbox/retention and recovered-failure reporting limits remain.
- Next steps: package and publish final tested source with migration 0004.
## 2026-10-27: Codex — resource timing, reliability metrics and minimal feedback
- Changes: desktop-only catalog note says Search products from sunnyhealthfitness.com only. Added visible-tab search/category-to-next-resource timing with exact median/P90 in Public Usage Analysis; refinements retain the start and hidden time pauses. Added catalog-ready duration, catalog/app errors and recovered delivery-failure counts. Implemented persistent bounded 24-hour/100-event outbox with backoff and event-ID idempotency. Added collapsed bottom-right feedback form (comment/Submit/Close, no account/contact fields) and private latest-100 admin feedback list. Excluded no-result searches, repeated-query metrics, unavailable-resource requests and satisfaction prompts as requested; no search text stored.
- Files: app/index.html, server/worker.js, db/schema.ts, migration 0004_usage_timing_feedback and metadata, preview.mjs, README.md, two new feedback/performance suites and existing usage-UI metric selectors, HANDOFF.md.
- Tests: all 13 suites passed. New integration cases cover exact quantiles, filters, lost-ack retries without duplicate clicks, hidden-time pause/refinement, failed feedback draft retention/retry, escaped markup, bounded/same-origin validation, admin exclusion, duplicate feedback and retention. Initial old usage UI assertion read the newly first timing card; added stable click-total card selector and retained its numeric assertions. Fixed both populated/empty wrappers after a selector timeout. Fourteen standard screenshots plus new feedback/performance screenshots passed/inspected. Worker build passed.
- Local preview: desktop scope note, phone-hidden note, minimal feedback panel and admin timing/health/comments checked. Preview data remain in memory.
- Claude Artifact: runtime fallback retained; Site telemetry/feedback do not run there. Claude must sync source independently.
- Private Site: PUBLIC audience preserved. Publication follows pushed tested commit with migration 0004; exact version/SHA in follow-up. Existing catalog/practice and daily click data unchanged.
- Practice data: not exported (public-repository permission pending); existing report has zero results.
- Remaining issues: timing measures visible time to click, not external reading/satisfaction. Only completed timed attempts count; new input after five visible idle minutes starts a fresh attempt, samples over 30 minutes omitted. Retried events use server-receipt UTC date. Delivery failures report only after recovery; permanently blocked/expired/cleared local queues cannot be measured. Feedback can contain user-entered personal data despite the avoid-personal-info prompt; it remains admin-only and is never exported to this public repo.
- Next steps: publish, verify migration/public privacy checks, then admin reviews new metrics and comments after visitors use the app.
## 2026-10-27: Codex — Public Usage Analysis live as Site version 27
- Changes: published admin-only Public Usage Analysis and anonymous resource-link counters. Public audience revision 2 retained; admin settings/environment revision 1 unchanged.
- Files: HANDOFF.md only.
- Tests: all 11 suites passed; 14 existing preview captures plus desktop/phone analytics captures passed/inspected; Worker build passed. Live unauthenticated session returns admin/canWrite/practice false, report API returns 403, invalid click returns 404 without adding a count. Live fresh anonymous browser still loads all 156 products and search while hiding private features.
- Local preview: desktop/phone dashboard checked against the real Worker and SQLite with isolated test counts.
- Claude Artifact: analytics intentionally Site-only; Claude must sync source independently.
- Private Site: PUBLIC version 27 from exact main SHA bc6e4c68ac4c18b61b0d63b5bab530eaf474f52f; deployment appgdep_6ae1007f13dc8191b535e21088a01fab succeeded. Migration 0003 confirmed applied: DB.public_link_clicks has only day/item_id/kind/click_count. Read-only check showed empty table immediately after deployment; production was not seeded with fake clicks.
- Practice data: not exported (public-repository permission pending); no catalog/practice data changed.
- Remaining issues: tracking begins now; best-effort openings are not unique people or proof of viewing. Anonymous reports denied live; authenticated admin interactions/filtering verified in local integration tests.
- Next steps: admin selects Public Usage Analysis in section menu and uses Refresh after visitors open resources. Review top SKUs to prioritize missing or outdated guides. Documentation-only follow-up leaves deployed app unchanged.
## 2026-10-27: Codex — admin Public Usage Analysis for resource links
- Changes: added fifth admin section Public Usage Analysis. Owner confirmed product-page, user-manual and assembly-guide clicks. Reports total/type counts, ranked SKUs and UTC daily activity with 7/30/90-day, category and type filters. Excludes admin, search/category/copy/picture/export clicks. Best-effort keepalive tracking never blocks opening links; same-link clicks throttled for one second. Public/learner viewers cannot select or directly open the analysis page or read its API.
- Files: app/index.html; server/worker.js; scripts/build.mjs and preview.mjs; db/schema.ts; migration 0003_public_link_clicks and Drizzle metadata; usage server/UI fixture/tests; README.md; HANDOFF.md.
- Tests: all 11 suites passed (existing nine plus usage-server and usage-ui). New tests exercise the actual Worker/SQLite/browser: anonymous counts, all three available link destinations, admin exclusion, origin/body/item/type validation, denied report access, aggregate filters, retention, non-link exclusion, admin dashboard/empty state and mobile layout. Existing 14 screenshot flows passed; two new dashboard screenshots inspected; Worker build passed. Only synthetic local counts used; no analytics exported from production.
- Local preview: desktop/phone dashboard checked; preview admin dashboard starts empty.
- Claude Artifact: Site analytics intentionally disabled there; runtime fallback retained. Claude must sync source independently.
- Private Site: PUBLIC audience preserved. Publication follows tested pushed main; saved version and source SHA in follow-up. New migration adds a standalone table and does not modify existing catalog/practice records.
- Practice data: not exported (public-repository permission pending); existing report has zero results.
- Remaining issues: counts are link openings, not unique people or confirmed resource views. Anonymous daily counters store day/item/type/count only (no names/emails/IPs/cookies/user IDs). 90-day reporting window; expired counters cleaned on record/report. No historical backfill. Ordinary browser/bot blockers can affect totals.
- Next steps: publish with migration 0003, verify live public catalog/report authorization and table availability; admin reviews usage after public clicks arrive.
## 2026-10-27: Codex — public catalog live as Site version 26
- Changes: owner-authorized audience changed from custom owner-only to Public, access revision 2. Everyone can browse without login. Anonymous SKU Practice/Progress and editing are disabled; existing account data retained.
- Files: HANDOFF.md only.
- Tests: all nine suites and 14 screenshots passed; Worker build passed. Initial anonymous live check saw dispatch HTTP 401 during access propagation; after HTTP 200 confirmed, fresh no-cookie Chromium passed: 156 products, working search, hidden practice/progress/add controls, /api/session canWrite=false/practice=false/admin=false, practice and accounts GET return 403. Screenshot saved in task outputs/public-catalog-desktop.png.
- Local preview: passed; live anonymous browser verified.
- Claude Artifact: behind 9b4c8f8; Claude must sync/publicize independently if desired.
- Private Site: now PUBLIC per explicit owner request; version 26 from exact main SHA 9b4c8f8ceac0d608eafdbe6db30cee019f58233c, deployment appgdep_6ae0f74fe398819196f4aff8d2fda9d6 succeeded. Admin environment revision 1 unchanged.
- Practice data: not exported (public-repository permission pending); no results deleted.
- Remaining issues: none for anonymous browsing. Signed-in account practice remains available; anonymous free visitors cannot practice.
- Next steps: share existing URL. Restore owner/custom account-only audience only when owner asks. Future publications must preserve PUBLIC audience and use the normal deployment operation, not private-only deploy.
## 2026-10-27: Codex — public catalog browsing with signed-out practice disabled
- Changes: owner explicitly requested public no-login browsing until they ask to restore account-only access. Signed-out Site visitors cannot select SKU Practice or Progress; direct practice/progress URLs return to Catalog. Signed-in users and Claude runtime retain existing practice/progress. Catalog writes remain server-authorized admin-only with existing ADMIN_EMAILS configuration.
- Files: app/index.html, new tests/public-catalog.spec.cjs, HANDOFF.md.
- Tests: all nine suites passed, including anonymous catalog/search, hidden practice/progress/edit controls, direct-link fallback, no private practice requests, signed-in practice and Artifact runtime. Fourteen screenshots passed; existing practice report has zero results.
- Local preview: desktop/phone flows passed.
- Claude Artifact: not published by Codex; Claude sync required.
- Private Site: publish tested commit first, then change audience to public per explicit owner authorization; exact version/SHA/access recorded in follow-up.
- Practice data: not exported (public-repository permission pending); no results removed.
- Remaining issues: real anonymous deployed check follows access change.
- Next steps: publish, enable Public, verify unauthenticated catalog and API restrictions. Restore custom owner-only access only on owner request.
## 2026-10-23: Codex — CSV export published as private Site version 25
- Changes: published guide-link CSV columns and Excel-compatible UTF-8 encoding.
- Files: HANDOFF.md only.
- Tests: all eight suites and 14 screenshots passed; Worker build passed.
- Local preview: checked.
- Claude Artifact: behind 27dd722; requires Claude sync/publication.
- Private Site: version 25 from exact main SHA 27dd722fba7d40f6ee362a9333600e0a89e75bc1; deployment appgdep_6adbf22854ac819198cf0f6dcceca157 succeeded. Owner-only access/admin unchanged.
- Practice data: not exported (public-repository permission pending).
- Remaining issues: previously downloaded CSVs need re-export.
- Next steps: refresh Site and export a fresh CSV; documentation-only commit leaves app unchanged.
## 2026-10-23: Codex — CSV guide links and Excel encoding
- Changes: catalog CSV adds User manual link and Assembly video link using the same SKU mappings as the app; unavailable links remain blank. UTF-8 BOM and explicit charset prevent Excel misreading Unicode punctuation/symbols. Existing catalog values and quoting retained.
- Files: app/index.html, catalog/treadmill CSV test captures, HANDOFF.md.
- Tests: all eight suites passed; screenshots passed. Initial treadmill capture timed out because it expected exact old MIME type; changed capture to accept CSV charset, then affected suite passed. Catalog asserts both new headers and video URLs.
- Local preview: 14 desktop/mobile captures passed.
- Claude Artifact: requires Claude sync/publication.
- Private Site: publication follows pushed tested commit; access unchanged.
- Practice data: not exported (public-repo permission pending).
- Remaining issues: existing downloaded files must be re-exported; source data unchanged.
- Next steps: publish and record exact SHA/version.
## 2026-10-23: Codex — catalog assembly guides published as private Site version 24
- Changes: published 96 verified SKU guide mappings / 99 product rows, with 57 unavailable notices and full report in data/manuals/assembly-guide-coverage.md. Of linked SKUs, 86 open YouTube directly and 10 open official embedded-video pages.
- Files: HANDOFF.md only.
- Tests: all eight suites passed after correcting the documented viewport/popup test-helper race. 86 YouTube oEmbed checks verified availability/ownership, 14 screenshots and Worker build passed.
- Local preview: desktop/phone checks passed.
- Claude Artifact: behind d88ac35; Claude must sync and publish.
- Private Site: version 24 from exact main SHA d88ac35c5f95e7c15fc07588e667c255fb8ab6d8; deployment appgdep_6adbebb9140081919f1187922f7156e2 succeeded. Owner-only access/admin environment revision 1 unchanged.
- Practice data: not exported (public-repository permission pending); existing report has zero results.
- Remaining issues: source HTTP 429 challenge limited direct extraction for 10 confirmed guides; their official page links retained. 57 exact SKU videos not verified; report lists all. No challenge bypassed.
- Next steps: refresh Site; Claude syncs. This documentation follow-up leaves deployed app unchanged.
## 2026-10-23: Codex — catalog-wide assembly guide research and links
- Changes: researched all 153 distinct catalog SKUs through full-SKU and assembly-term searches on @SunnyHealthFitness, all 18 continuation pages of supplied channel search (416 returned videos), and official assembly pages. 96 distinct SKUs / 99 product rows now have guide links: 86 direct YouTube destinations and 10 official pages confirmed to contain corresponding embedded videos. Remaining 57 show Assembly guide unavailable; full SKU/product list and source limitations are in data/manuals/assembly-guide-coverage.md. Existing manual PDFs remain unchanged.
- Files: app/index.html embedded map, all data/manuals category provenance maps, coverage report, catalog assertions and tests/mobile-options.cjs, HANDOFF.md. No saved catalog/database, runtime, auth, layout or access change.
- Tests: initial run: seven suites passed, column-controls failed with locator.click Timeout 30000ms waiting for Close options after viewport resize. Fixed shared helper to await expected matchMedia popup closure on desktop instead of racing a hidden button; assertions retained. All eight suites passed after the fix. Catalog checks all rendered guide hrefs/new-tab targets and 99 linked/57 unavailable rows. All 86 direct destinations returned YouTube oEmbed HTTP 200 with Sunny channel ownership. Screenshot script saved 14 desktop/phone PNGs.
- Local preview: desktop/phone screenshot flows passed.
- Claude Artifact: not published by Codex; Claude must sync and publish.
- Private Site: publication follows tested pushed main; exact version/SHA in follow-up. Owner-only access/admin unchanged.
- Practice data: not exported (public-repository permission pending); existing report has zero results.
- Remaining issues: Sunny returned HTTP 429 connection-verification pages during research. Cached official pages confirmed 10 videos but direct video IDs could not be extracted; those links open the official embedded-video pages. No challenge bypassed. Cached SF-BH622045 page describes SF-BH621002, so rejected that mismatched guide. Missing means no matching video verified, not a claim none exists; similar non-SMART models and generic demos/workouts were not substituted.
- Next steps: publish private Site; owner may supply direct links for remaining SKUs. Claude syncs Artifact.
## 2026-10-23: Codex — assembly guides published as private Site version 23
- Changes: published combined User Manual/Assembly Guide column and 18 treadmill video links, with five unavailable notices.
- Files: HANDOFF.md only.
- Tests: all eight suites, 18 YouTube oEmbed HTTP 200 checks, 14 screenshot captures and Worker build passed. Desktop/mobile guide presentation inspected.
- Local preview: checked.
- Claude Artifact: behind 6946d68; Claude must sync and publish.
- Private Site: version 23 from exact main SHA 6946d68e62bce0b277c727c8b0a7415aed5aa8b4; deployment appgdep_6adbe8a5d8648191b20b5352b122cf19 succeeded. Owner-only access and admin environment revision 1 retained.
- Practice data: not exported (public-repository permission pending); existing report has zero results.
- Remaining issues: five treadmill pages lack assembly videos, listed in preceding entry. Other categories' videos not researched.
- Next steps: refresh private Site; Claude syncs Artifact. Documentation follow-up leaves deployed application unchanged.
## 2026-10-23: Codex — treadmill assembly guide links below manuals
- Changes: renamed manual column to User Manual/Assembly Guide and stacked muted Assembly guide links below User manual on desktop/mobile. Extracted 18 exact treadmill video links from official Sunny assembly sections; some official embedded videos are titled unboxing videos. Five pages have no video: SF-T723030, SF-T724064, SF-T723007, SF-X7210, SF-T722576; these show Assembly guide unavailable. Other categories retain manuals only until requested.
- Files: app/index.html, data/manuals/treadmills.json (video/page provenance), tests/treadmill-specifications.spec.cjs, HANDOFF.md. Existing manual PDFs, product links, frozen columns, /api and window.claude runtime paths retained; no catalog/database changes.
- Tests: all eight suites passed; new assertions cover column name, 18 videos/5 unavailable entries, exact SF-T724012 destination/new-tab target and vertical link order at desktop/mobile widths. All 18 YouTube oEmbed checks returned HTTP 200 and model titles. Screenshot script saved 14 PNGs; desktop/mobile treadmill captures inspected.
- Local preview: checked at desktop and phone sizes.
- Claude Artifact: not published by Codex; Claude must sync and publish.
- Private Site: publication follows pushed tested main; exact version/SHA in follow-up. Owner-only access unchanged.
- Practice data: not exported (public-repository first-export permission pending); existing report has zero results.
- Remaining issues: five treadmill videos unavailable on official pages, 12 manuals remain unavailable per owner request; other categories' videos not researched yet.
- Next steps: publish private Site; owner reviews treadmills before extending video coverage.
## 2026-10-23: Codex — supplied manuals published as private Site version 22
- Changes: published owner-supplied bench, dumbbell and yoga ball PDF links; 144/156 product rows linked and remaining 12 unavailable as requested.
- Files: HANDOFF.md only.
- Tests: all eight suites, three PDF HTTP 200 checks, 14 screenshots and Worker build passed.
- Local preview: desktop/mobile capture flows passed.
- Claude Artifact: behind 8b00219; Claude must sync and publish.
- Private Site: version 22 from exact main SHA 8b00219a4b4f1661471b28e224e57a98d8593be9; deployment appgdep_6adbe6e14b048191a64f572e25e048ac succeeded. Owner-only access/admin environment revision 1 unchanged.
- Practice data: not exported (public-repository permission pending); existing report has zero results.
- Remaining issues: 12 manuals intentionally unavailable.
- Next steps: refresh Site; Claude syncs. Documentation-only follow-up leaves deployed app unchanged.
## 2026-10-23: Codex — add three owner-supplied missing manuals
- Changes: linked supplied PDFs to SF-BH625080, SF-DB01-055 and SF-EB02-XS. Coverage now 144/156 product rows. The other 12 remain Manual unavailable as requested. Owner-provided mappings retain the catalog SKU even when the PDF uses a shorter model-family filename.
- Files: app/index.html, data/manuals/weight-benches.json, weights.json and essentials.json, tests/catalog-specifications.spec.cjs, HANDOFF.md. No catalog records/database or runtime/auth changes.
- Tests: all eight suites passed. Assertions check each supplied destination plus 144 linked/12 unavailable rows. All three PDFs returned HTTP 200. Screenshot script saved all 14 desktop/mobile PNGs.
- Local preview: desktop/mobile screenshot flows passed.
- Claude Artifact: not published; Claude must sync and publish.
- Private Site: publication follows pushed tested commit; version and exact SHA in follow-up. Owner-only access retained.
- Practice data: not exported (public-repository first-export permission pending); existing report has zero results.
- Remaining issues: 12 manuals unavailable, intentionally retained per owner.
- Next steps: publish private Site; Claude syncs its Artifact.
## 2026-10-23: Codex — remaining manuals published as private Site version 21
- Changes: published three supplied Stepper PDFs and remaining-category manual mapping; 141/156 product rows now have links.
- Files: HANDOFF.md only.
- Tests: all eight suites, 138 unique PDF HTTP checks, 14 desktop/phone screenshot captures and Worker build passed.
- Local preview: screenshot flows passed; mobile manual presentation inspected.
- Claude Artifact: behind b1836ea; Claude must sync and publish.
- Private Site: version 21 from exact main SHA b1836eaae5811356ec23f2cdd1b4d708833d5397; deployment appgdep_6adbe41fc1d4819195635e02e5ce5c20 succeeded. Owner-only access and admin environment revision 1 retained.
- Practice data: not exported (public-repository permission pending); existing report has zero results.
- Remaining issues: 15 unavailable manuals listed in preceding entry; owner may supply exact PDFs.
- Next steps: refresh private Site; Claude syncs Artifact. This documentation-only commit leaves deployed application unchanged.
## 2026-10-23: Codex — complete remaining category manual research
- Changes: added owner-provided Stepper PDFs for SF-S026007, SF-S026002 and SF-S024072. Added verified exact-SKU Preview Now PDFs for Row-N-Ride (4/4), Pilates Reformers (2/2), Racks (8/8), Weight Benches (12/13), Weights (4/10), and Essentials (18/26). All categories researched: 141/156 product rows now link to 138 unique SKU PDF destinations. Missing manuals remain explicitly unavailable; no similar-model substitutions.
- Files: app/index.html embedded map, data/manuals/steppers.json and six new provenance maps, tests/catalog-specifications.spec.cjs, HANDOFF.md. No catalog records or databases changed; both private /api and window.claude runtime paths retained.
- Tests: all eight test suites passed; catalog assertions updated to 141 links and 15 unavailable rows. All 138 unique PDF destinations returned successful HEAD status. Screenshot script passed, saving 14 desktop/phone PNGs.
- Local preview: desktop/phone screenshot flows passed.
- Claude Artifact: not published by Codex; Claude must sync and publish these changes.
- Private Site: publication follows tested pushed main, exact version/SHA recorded in follow-up. Owner-only access/admin configuration unchanged.
- Practice data: not exported (public-repository first-export permission pending); existing report has zero results.
- Remaining issues: no verified manual found for SF-BH625080; SF-DB01-055, SF-DB02-5, SF-OP01-10, SF-DB03-5, NO. 021-2-PAIR, NO. 066-10; SF-EB02-XS, NO. 031-B, SF-EM02-GY, SF-EM01-BK, NO. 074-XS, SF-ER01-BK-12, NO. 120-GY, SF-WV01-A1.
- Next steps: publish private Site; owner can supply any remaining PDFs; Claude syncs its Artifact.
## 2026-10-23: Codex — expanded manuals published as private Site version 20
- Changes: published SF-T722576 supplied manual and Ellipticals/Rowers/Indoor Bikes/Steppers mapping.
- Files: HANDOFF.md only.
- Tests: all eight suites, 87 unique PDF HTTP checks, screenshot script and Worker build passed.
- Local preview: desktop/phone capture flows passed.
- Claude Artifact: behind 01ecbcb; Claude must sync and publish.
- Private Site: version 20 from exact main SHA 01ecbcb7df613bc6d7460ff69b6b0d5015493c90; deployment appgdep_6adbe1e6b91c81919eb1cbd5886b1000 succeeded. Owner-only access/admin settings unchanged.
- Practice data: not exported (public-repo permission pending).
- Remaining issues: Stepper SF-S026007, SF-S026002, SF-S024072 manuals not verified/found; shown unavailable.
- Next steps: owner may provide missing PDFs; Claude syncs. This documentation-only commit leaves deployed application unchanged.
## 2026-10-23: Codex — extend verified manuals to four categories and complete treadmills
- Changes: added owner-provided SF-T722576 PDF; added exact SKU Preview Now PDFs from official Sunny pages for 18 Ellipticals, 13 Rowers, 26 Indoor Bikes and 10/13 Steppers. Two rower pages were found via official-site search after directory omission. Steppers SF-S026007, SF-S026002 and SF-S024072 have no verified official manual page and show Manual unavailable; no guesses. Shared SKU rows account for 90 linked product rows using 87 unique PDFs. Existing SKU product links, grey manual styling, column position and frozen columns unchanged.
- Files: app/index.html embedded PRODUCT_MANUALS map, data/manuals/*.json source provenance, catalog/treadmill tests, HANDOFF.md. No saved catalog records or database changed.
- Tests: all eight suites pass; screenshots pass (14 PNGs); all 87 unique PDF URLs return successful HEAD status. New tests cover total linked rows, three unavailable models, and supplied SF-T722576 destination. Initial total assertion counted unique PDFs instead of product rows; corrected to account for duplicate SKU rows.
- Local preview: desktop and phone screenshot flows passed.
- Claude Artifact: behind this mapping change; Claude syncs and republishes app.
- Private Site: publication follows pushed tested main; exact version/SHA in follow-up. Admin/access unchanged.
- Practice data: not exported (public-repo permission pending).
- Remaining issues: three listed Stepper manuals unavailable from verified sources.
- Next steps: publish private Site; owner may supply missing PDFs.
## 2026-10-23: Codex — treadmill manuals published as private Site version 19
- Changes: published SKU product links and 22 exact treadmill Preview Now PDF links, with manual column after Price and muted mobile manual links.
- Files: HANDOFF.md only.
- Tests: all eight suites, added manual assertions, 22 PDF HTTP checks, screenshots and Worker build passed.
- Local preview: desktop/phone treadmill captures inspected.
- Claude Artifact: behind b979721; Claude must sync and publish app/index.html.
- Private Site: version 19 from exact main SHA b979721245057108925b4fe065c6a76d53c305e8; deployment appgdep_6adbdfc280308191af934964db9d2578 succeeded. Owner-only access/admin settings unchanged.
- Practice data: not exported (public-repo permission pending).
- Remaining issues: SF-T722576 not listed in official manual directory; other categories not researched per scope.
- Next steps: owner reviews treadmills, then decides whether to add other categories. Documentation follow-up leaves app identical to deployed SHA.
## 2026-10-23: Codex — treadmill user manuals and linked SKU text
- Changes: removed product Link column; SKU text now opens its original product page in a new tab, copy button separate. New User Manual column defaults immediately after Price, including migration of saved column layouts; manuals are not frozen. Mobile replaces View on site with muted-grey User manual. Matched exact SKU entries from Sunny official user-manual directory to assembly-guides pages and extracted Preview Now English PDF destinations: 22/23 treadmill SKUs verified. SF-T722576 is not listed and shows Manual unavailable; no guessed substitute. Other categories display a dash until their manuals are added. Bulk product URL input moved into SKU/item cell; CSV product URLs unchanged.
- Files: app/index.html, data/manuals/treadmills.json (source-page/PDF provenance), affected column and treadmill tests, HANDOFF.md. App embeds the map so both private Site and Claude Artifact work without a network lookup or database backfill. No catalog records/database edited.
- Tests: all eight suites passed. Added checks for 22 links, exact SF-T724064 PDF, unavailable model, new-tab SKU product link, removed Link column, manual position after Price and nonsticky manual cell. All 22 PDFs returned HTTP success to HEAD requests. Repository desktop/phone screenshots passed.
- Local preview: 1440px/390px screenshots; phone treadmill manual shown grey.
- Claude Artifact: behind this UI change; Claude syncs app and provenance map to republish.
- Private Site: publication follows tested pushed commit, exact version/SHA recorded afterward. Access/admin settings unchanged.
- Practice data: not exported (public-repo permission pending).
- Remaining issues: SF-T722576 exact manual absent from official directory; other categories intentionally not researched yet.
- Next steps: publish private Site; owner checks treadmill workflow before extending to other categories.
## 2026-10-23: Codex — mobile header fix published as private Site version 18
- Changes: mobile Tiers & Compare removed and scrolling panel layered below Sunny/search header.
- Files: HANDOFF.md only.
- Tests: all eight suites and 14 screenshot captures passed; Worker build passed.
- Local preview: desktop and phone checks complete.
- Claude Artifact: behind mobile fix; Claude must sync.
- Private Site: version 18 from exact main SHA 6a74231e128df8635605a504fd8d4b4ba8f7b567; deployment appgdep_6adbdae418d48191bdf1b9d75007334a succeeded. Access and admin settings unchanged.
- Practice data: not exported (public-repo permission pending).
- Remaining issues: none for this request.
- Next steps: refresh private Site; Claude syncs. Documentation-only follow-up does not affect deployed app.
## 2026-10-23: Codex — remove mobile tiers and fix sticky header layering
- Changes: phones hide Tiers & Compare and its legend entirely. Header z-index 40 is above scrolling sidebar 10, so logo/search stays above layout content. Modal dialogs remain above the header for intentional focused interactions. Desktop unchanged.
- Files: app/index.html, affected catalog UI tests, HANDOFF.md.
- Tests: all eight suites pass; mobile tier absence asserted. Comparison/reset assertions retained at desktop width because those controls are intentionally no longer offered on mobile. No runtime, data, or access changes.
- Local preview: CSS stacking and mobile visibility checked in tests; desktop/phone screenshot check follows.
- Claude Artifact: behind this change; Claude must sync.
- Private Site: publication follows pushed commit; version/SHA recorded afterward.
- Practice data: not exported (public-repo permission pending).
- Remaining issues: none for this request.
- Next steps: publish private Site and record source.
## 2026-10-23: Codex — simplified catalog UI published as private Site version 17
- Changes: published selector spacing, lighter option panels, direct compact desktop actions, mobile Add-only actions and five-field mobile product cards. Removed tier explanation. No catalog or authorization changes.
- Files: HANDOFF.md publication record.
- Tests: all eight suites pass; 14 screenshots and Worker build pass. Final desktop and phone catalog screenshots inspected.
- Local preview: 1440px/390px verified; selector/title gap >=20px asserted.
- Claude Artifact: behind 52ceff0; Claude must sync and publish (last recorded version 20).
- Private Site: version 17 from exact pushed main SHA 52ceff06c94f1d45823d026c4740902c155cb0da; deployment appgdep_6adbd7fb6d988191aae073f6254b66b8 succeeded. Owner-only access/admin environment revision 1 unchanged.
- Practice data: not exported (public-repo permission pending).
- Remaining issues: none for approved UI scope.
- Next steps: refresh Site; Claude syncs for Artifact. This follow-up documentation does not change deployed app code.
## 2026-10-23: Codex — spaced selector, distinct option panels, direct actions and simpler mobile cards
- Changes: fixed missing section-selector closing wrapper, which had kept the title inside it and defeated previous spacing; now 24px padding separates selector from heading. Flyouts/popups use lighter option-panel backgrounds with border/shadow contrast. Removed How tiers are compared content. Catalog actions are individual compact desktop buttons on one row, Add New Item rightmost; phones show only Add New Item. Mobile product cards hide specification and row-action cells, retaining category, SKU/name, picture, price and link; underlying stored data and desktop specifications unchanged. Category popup list is one aligned column.
- Files: app/index.html, affected UI tests, HANDOFF.md.
- Tests: all eight suites passed after wrapper correction. New assertions verify title gap >=20px, no action flyout or tier explanation, mobile Export/Bulk hidden, Add visible and no visible spec cells. Updated intentional mobile spec-width expectation to hidden cells; desktop spec assertions retained. 14 desktop/phone screenshots passed.
- Local preview: 1440px and 390px images visually inspected; final title spacing verified by assertion and screenshot.
- Claude Artifact: Claude records version 20 from e46cb27; behind these UI changes, Claude must sync and publish.
- Private Site: publish follows pushed tested main; exact version/source in follow-up. Owner-only access and admin settings unchanged.
- Practice data: not exported to public repository (permission pending).
- Remaining issues: live learner account check awaits access approval.
- Next steps: publish private Site and record provenance; Claude syncs.
## 2026-10-23: Claude Code — git pull: reviewed Codex's mobile option popups; Claude Artifact version 20
- Changes: reviewed Codex commits 9cdf041 and e46cb27. They match their HANDOFF entries: on phones, the section, actions, category and Tiers & Compare controls open a centred popup (close button, backdrop, Escape, focus trap, focus return), and on desktop `#sectionPicker` has a 20px bottom margin. Private Site `/api` and the `window.claude` fallback are untouched. Tests: the new helper `tests/mobile-options.cjs` (`revealOptions`) opens or closes popups before each step; every existing assertion is still there. No code change by Claude Code.
- Files: HANDOFF.md
- Tests: all 8 tests/*.spec.cjs passed (with `tests/mobile-options.cjs` copied next to the path-adapted test copies). `npm run screenshots` passed (14 PNGs). Phone category popup opened and closed on selection, no page errors.
- Local preview: checked via screenshots at 1440 and 390.
- Claude Artifact: published version 20 from e46cb27 (same app code as 9cdf041).
- Private Site: version 16 from 9cdf041 (Codex); same app code as main.
- Practice data: not re-exported (no change).
- Remaining issues, reported to the owner and not changed: (1) in the phone "Choose category" popup the categories are laid out in two uneven, centred columns ("Essentials" sits top-right next to "All") instead of one left-aligned list; (2) on desktop the gap between the section selector and the page title still looks very small in the screenshots, despite the new 20px margin.
- Next steps: owner decides whether to fix these; whoever does it records it here.

## 2026-10-23: Codex — mobile popup release published as private Site version 16
- Changes: private Site published with centered phone option windows and desktop selector spacing.
- Files: HANDOFF.md publication record only.
- Tests: all eight suites passed; 14 screenshots passed and Worker build succeeded.
- Local preview: 1440px/390px checks completed.
- Claude Artifact: behind by 9cdf041 UI change; Claude must sync and publish.
- Private Site: version 16 from exact main SHA 9cdf0411ad54d92cbc5122977d0746080292a97b; deployment appgdep_6adbcf4891f08191b84e40cb2efc20d4 succeeded. Owner-only access and environment revision 1 preserved.
- Practice data: not exported; public-repo permission pending.
- Remaining issues: no blocker for this UI change.
- Next steps: refresh private Site; Claude syncs to update Artifact. This documentation-only commit does not change deployed app code.
## 2026-10-23: Codex — mobile overlay option windows and desktop selector spacing
- Changes: phone section/actions/category/tier controls now open a centered overlay window with close button, backdrop dismissal, Escape, focus containment and focus return. Actual permission-gated controls move into the popup and return on close; category/action/section selections and comparison confirmation dismiss it. Page scrolling is locked while open; underlying layout stays in place. Desktop flyouts retained; section selector has 20px space before title.
- Files: app/index.html, UI tests, tests/mobile-options.cjs, HANDOFF.md.
- Tests: all eight suites pass after adapting interactions to modal popups. Helper opens visible UI controls and dismisses popups before interacting with underlying content; assertions retained. Initial failures were obsolete inline-control expectations; updated interactions without force clicks. Repository screenshots pass desktop/phone navigation and practice flows.
- Local preview: 1440px and 390px screenshots, popup selection/dismissal exercised by UI tests.
- Claude Artifact: version 19 from adc19d8 per incoming Claude c4047a2 handoff; behind this UI change, Claude must sync.
- Private Site: publication follows tested pushed commit; version/SHA recorded in follow-up. No admin or audience changes.
- Practice data: not exported; public-repo first-export permission pending.
- Remaining issues: live learner test still pending learner-access approval.
- Next steps: publish private Site and record source; Claude syncs for Artifact.
## 2026-10-23: Claude Code — git pull: reviewed Codex's compact sidebar; Claude Artifact version 19
- Changes: reviewed Codex commits 2fc8bbc, 48d4e4d, 6833273, adc19d8. They match their HANDOFF entries: the section switcher shows the current view with the others in a flyout (`#sectionTrigger`), catalog actions behind `#actionTrigger` ("+ Add New Item" or "Export CSV" for read-only), and on phones the categories and Tiers & Compare are collapsed behind `#categoryExpand` / `#toolsExpand`. Private Site `/api` and the `window.claude` fallback are untouched. Test edits only open the new flyouts or disclosures before the existing steps; no assertion was removed or weakened, and mobile collapsed/expanded checks were added. No code change by Claude Code.
- Files: HANDOFF.md
- Tests: all 8 tests/*.spec.cjs passed. `npm run screenshots` passed (14 PNGs, no page errors); desktop 1440 and phone 390 inspected.
- Local preview: checked via screenshots.
- Claude Artifact: published version 19 from adc19d8 (same app code as 6833273).
- Private Site: version 15 from 6833273 (Codex); same app code as main.
- Practice data: not re-exported (no change).
- Remaining issues: none.
- Next steps: none; both links show the same app.

## 2026-10-23: Codex — compact controls published as private Site version 15
- Changes: published compact sidebar and mobile disclosures, including follow-up 6833273 removing the full-bleed hero shadow so flyouts do not cover adjacent content. No runtime/auth/catalog changes.
- Files: HANDOFF.md publication record.
- Tests: all eight suites passed after final CSS correction; 14 desktop/phone captures passed and final mobile image visually inspected. Early failures exposed hover/click race, stacking interception and outdated screenshot navigation; corrected before publication, no forced clicks or assertion removals.
- Local preview: desktop 1440px and phone 390px checked; category and tier/Compare disclosures closed initially.
- Claude Artifact: behind by compact-control UI changes; Claude must sync and republish.
- Private Site: version 15, exact source SHA 6833273cb7dbb7b4d4ce074f447134433129ac62; deployment appgdep_6adbbe82bc708191b81adde649cdd406 succeeded, environment revision 1 preserved, owner-only access unchanged.
- Practice data: not exported (public repo first-export approval pending).
- Remaining issues: none for this UI task; live learner-account check remains pending access approval.
- Next steps: Claude syncs and updates Artifact. Documentation commit is newer than deployed source; app is identical.
## 2026-10-23: Codex — compact section/actions flyouts and collapsed mobile controls
- Changes: section selector shows current view only; hover opens alternatives to the right, with click/tap and keyboard support. Catalog actions show Add New Item by default (Export CSV for read-only users), with permission-gated original actions in a right flyout. Mobile categories and tiers/Compare are collapsed by default behind separate expand buttons. Fixed flyout stacking over the table and hover/click closing race observed in initial checks.
- Files: app/index.html, five existing UI tests, scripts/screenshots.cjs, HANDOFF.md.
- Tests: all eight suites pass after fixes; updated tests open the real selectors and mobile disclosures before exercising existing assertions. Added mobile collapsed/expanded visibility assertions. Screenshots script uses section trigger and passes desktop/phone captures. No assertions removed; admin Accounts visibility is checked with its menu open.
- Local preview: 1440px and 390px screenshots; phone categories and tier controls hidden initially. Private API and window.claude fallback unchanged.
- Claude Artifact: not published by Codex; Claude must sync and publish this UI change.
- Private Site: publication follows the pushed tested commit; exact version/SHA recorded afterward. Owner-only access and admin runtime settings unchanged.
- Practice data: not exported to public repository; first-export permission pending.
- Remaining issues: live non-admin check still awaits learner-access approval.
- Next steps: publish private Site, record provenance; Claude syncs to update Artifact.
## 2026-10-23: Codex — sync Sunny logo update and publish private Site version 14
- Changes: pulled six Claude Code commits 289d08a, 3a1b120, e341248, 84c1807, 9a26cec, bf46395; reviewed their logo/header changes against the handoff. Final header has the full Sunny Health & Fitness lockup at the owner's chosen 52px height on Almond, sticky header and side panel adjusted accordingly. Both private Site /api and window.claude fallback intact. No application-source edits by Codex.
- Files: HANDOFF.md only (sync/publication record).
- Tests: all eight tests/*.spec.cjs passed on the first run with the Windows browser-path adapter; no assertions or catalog changes arrived. scripts/screenshots.cjs passed, 14 PNGs at desktop 1440px and phone 390px; standalone Worker build passed.
- Local preview: desktop catalog screenshot inspected; desktop/phone picture navigation advanced to 2 of 23; practice and progress captures passed with no page errors.
- Claude Artifact: Claude records version 18 from 9a26cec, same app code as bf46395.
- Private Site: published version 14 from exact main SHA bf463956478ad7c23f8a0a19903280cb1c02f98c, deployment appgdep_6adbbaf975cc8191b3dea592d3183542 succeeded. Runtime environment revision 1 retained (owner admin settings unchanged); owner-only access preserved. This documentation-only follow-up is newer than the deployed SHA; app code is identical.
- Practice data: no new export committed; first export to this public repository still requires owner approval. Ran practice-report: existing Artifact export has 0 results; no claim that this re-reads live practice records.
- Remaining issues: live second-account check remains pending owner approval of learner access; no access change requested or made.
- Next steps: owner refreshes private Site to see the updated logo; next agent syncs this publication record.
## 2026-10-23: Claude Code — smaller header logo (owner's size)
- Changes: owner found the 250px lockup too big and asked for it just slightly taller than the search bar (44px). The lockup (with "HEALTH & FITNESS") is now 52px tall and 112px wide, with clear space of one dot diameter (9px). This is the owner's decision and is below the guideline's 250px minimum for the lockup with tagline. The header is 87px tall again on desktop and sticks to the top again; the side panel sticks at 96px; table box `100vh - 160px`. On phones "Product Finder" sits beside the logo again.
- Files: app/index.html, README.md, HANDOFF.md
- Tests: all 8 tests/*.spec.cjs passed twice.
- Local preview: checked at 1440 light/dark, 1280, 1024, 390 (no sideways scroll).
- Claude Artifact: published version 18 from 9a26cec.
- Private Site: version 13 from 328bafe; behind main (logo commits).
- Practice data: not re-exported (no change).
- Remaining issues: none new.
- Next steps: Codex runs "git pull" and publishes.

## 2026-10-23: Claude Code — full Sunny logo lockup (with "Health & Fitness") on an Almond header
- Changes: owner asked for the actual red logo with "Health & Fitness" under it, and allowed changing the header background to suit. The header now shows the full lockup from the guideline PDF (page 8 vector: six Sunny Red #E81D1D paths plus the fourteen "HEALTH & FITNESS" paths in the guideline's #241F21), at 250px wide, the guideline's minimum for the lockup, with clear space of about one dot diameter (19px). The header background is Almond #F8EEE1 in both light and dark mode (the full-color logo is allowed only on white, almond or black), with light search-box colours there; the white dark-mode logo is gone. The header is 171px tall on desktop, so it no longer sticks to the top; the side panel now sticks at 16px and the table box is `100vh - 110px`. On phones "Product Finder" goes under the logo.
- Files: app/index.html, README.md, HANDOFF.md
- Tests: all 8 tests/*.spec.cjs passed twice.
- Local preview: checked at 1440 light/dark, 1280, 1024 and 390 (no sideways scroll).
- Claude Artifact: published version 17 from e341248.
- Private Site: version 13 from 328bafe; behind main (two logo commits).
- Practice data: not re-exported (no change).
- Remaining issues: rest of the palette and fonts still differ from the guideline (owner to decide).
- Next steps: Codex runs "git pull" and publishes.

## 2026-10-23: Claude Code — Sunny logo per Brand Guidelines 2026
- Changes: owner shared Sunny_BrandGuidelines_2026_1_1.pdf (not committed). The header logo was re-typed text ("SUNNY" in Poppins, #d7262e, tiny red tagline), which the guideline forbids. Replaced it with the real vector "SUNNY" wordmark extracted from the PDF's master lockup (page 8, `pdftocairo -svg`, the six Sunny Red paths only, no tracing), inline SVG with `fill: currentColor`. Following the guideline: no "Health & Fitness" (the full lockup needs 250px+), 120px wide on desktop and 104px on phones (minimum 100px), fixed aspect ratio, clear space of about one dot diameter (9px), Sunny Red #E81D1D on the light header (new `--logo` token), solid white on the dark header. The favicon is now the red 'S' badge from page 10 (red circle, white 'S'). The header is about 10px taller, so the sticky side panel and table heights moved down to match. Reviewed Codex's b0bced1 (HANDOFF only: admin configured as a secret, Site version 13 from 328bafe, access still owner-only).
- Files: app/index.html, README.md, HANDOFF.md
- Tests: all 8 tests/*.spec.cjs passed twice.
- Local preview: header checked at 1440 light/dark and 390 light/dark (logo 120×56 / 104×48, rgb(232,29,29) / white), side panel at 1440/1280/1024, no sideways scroll.
- Claude Artifact: published version 16 from 289d08a.
- Private Site: version 13 from 328bafe; behind main by this app change.
- Practice data: not re-exported (no change).
- Remaining issues: the rest of the palette and fonts still differ from the guideline (accent #e0322f, navy buttons, Poppins/Roboto Condensed vs Montserrat, Almond #F8EEE1); left for the owner to decide.
- Next steps: Codex runs "git pull" and publishes.

## 2026-10-23: Codex — owner admin configured; private Site version 13, access remains owner-only
- Changes: synced eight Claude Code commits 8643727..328bafe and ran scripts/incoming.mjs Codex. Reviewed the practice/accounts changes and handoff; private Site /api and window.claude paths retained. Configured ADMIN_EMAILS as a secret runtime setting (environment revision 1), without storing its value or the owner identity in this public repository. No application-source edits were needed.
- Files: HANDOFF.md only. Local catalog comparison and screenshot artifacts remain outside tracked source or ignored.
- Tests: all eight tests/*.spec.cjs passed on the first run using the Windows browser-path adapter. Existing assertions retained; treadmill unknown-value assertions intentionally changed to match the four documented owner data updates. Repository screenshots script passed for desktop 1440px and phone 390px (14 PNGs, no page errors); Worker build passed.
- Local preview: screenshots verified catalog, picture navigation (2 of 23), practice setup/question/feedback and progress at both widths.
- Claude Artifact: Claude records version 15 from ac68339; application code matches published main 328bafe (the latter records the Artifact publication).
- Private Site: published version 13 from exact pushed main SHA 328bafe10fd5dddb59e021e51fe26cbd15d5dff5. Deployment appgdep_6adbb3534f288191893a1c9141cf6313 succeeded, env revision 1. Migrations 0001_practice_attempts and 0002_practice_users included. Signed-in owner /api/session verified canWrite:true, practice:true, admin:true and an email matching the configured admin. Confirmed platform email header and recovered the Site-specific authenticated user id via the owner's account record; neither is recorded here. /api/practice?with=profile and admin /api/practice/accounts both succeeded, verifying the two new tables. Site access remains custom owner-only, revision 1, no additional visitors.
- Catalog comparison: before publishing, read all 156 Site rows and compared with data/*.json. Differences were the expected photoChecked/photoMasks additions plus empty workout-area fields on SF-T724011, SF-T722076, SF-T722021, SF-T725067 and SF-T722021 keyDimensions. No conflicting app-only catalog edits found; no direct catalog API writes made. Release includes the reviewed one-time hydration that preserves existing values.
- Practice data: owner live profile has 0 records. No export committed: repository is public and first-export permission is still required by AGENTS.md. Ran practice-report against existing tracked export: 0 results. No other learners' data exported.
- Remaining issues: live non-admin verification requires a second signed-in account after the owner approves specific learner access or a broader audience. Server tests already prove non-admin practice writes succeed and catalog PUT/DELETE and Accounts access return 403. No access policy change made.
- Next steps: owner chooses who may sign in; only then change Site access and verify a real non-admin account can practice but cannot edit. This documentation-only commit is newer than the deployed SHA; app code is identical.
## 2026-10-23: Claude Code — accounts on the private Site: learner names, admin Accounts view, admin-only catalog edits
- Changes:
  - Owner chose the private Site for accounts (people sign in with email through the Site's sign-in) with the owner's own account as admin (the owner gives Codex the email directly; it isn't written here because this repository is public). The Claude Artifact can't host other learners (outside visitors can view but never save), so it stays the owner's personal copy.
  - Worker: admin roles from `ADMIN_USER_IDS` / `ADMIN_EMAILS` (comma-separated settings) or a `catalog_meta` row `admins` = `{"userIds":[...],"emails":[...]}`; email matching uses the `oai-authenticated-user-email` header only if the platform sends it (not verified; Codex please check which identity headers Sites provides). `/api/session` now returns `admin` and `email`. Once any admin is configured, catalog writes (`/api/items*`, `/api/assets` POST) are admin-only; with none configured, behaviour is unchanged. New `practice_users` table (migration `drizzle/0002_practice_users.sql`), `PUT /api/practice/profile` (learner's display name), `GET /api/practice?with=profile`, admin-only `GET /api/practice/accounts`.
  - App: Progress → "Your name" (Site only); **Accounts** section (shown only to admins) with every learner's answers, accuracy by field, mastered, streak, last practiced, a drill-down into one learner's full (read-only) progress, and a CSV of all accounts. Preview runs as an admin.
  - Docs: README (accounts), AGENTS.md and practice-data/README.md: Codex exports only the owner's own Site results to the public repo; other learners' data and emails stay in the Site.
- Files: server/worker.js, db/schema.ts, drizzle/0002_practice_users.sql, drizzle/meta/*, app/index.html, scripts/preview.mjs, tests/server.spec.cjs, tests/practice.spec.cjs, README.md, AGENTS.md, practice-data/README.md, HANDOFF.md
- Tests: all 8 tests/*.spec.cjs passed twice (server: roles by id/email/database row, catalog writes blocked for non-admins once configured, accounts view admin-only, names; UI: name save, Accounts list and drill-down hidden from non-admins). In tests/server.spec.cjs the final count for the second user's results went from 1 to 2 because the new checks add one result for that user.
- Local preview: checked (Accounts list, drill-down, Progress name field).
- Claude Artifact: published version 15 from ac68339 (no accounts there; Accounts button stays hidden).
- Private Site: not published (Codex's job). Needs migrations 0001 and 0002.
- Practice data: not re-exported (no Artifact data change).
- Remaining issues: the repository is still public.
- Next steps for Codex, in this order: (1) "git pull" and review; (2) find the owner's identity on the Site (user id from `oai-authenticated-user-id`, and whether an email header is sent) and configure the admin (`ADMIN_USER_IDS`, or `ADMIN_EMAILS` set to the owner's email if the email header exists, or the `admins` catalog_meta row); confirm `/api/session` shows `admin: true` for the owner; (3) publish with migrations; (4) only then, with the owner's go-ahead, change the Site's access from owner-only to letting other people sign in, and confirm a non-admin account can practice but cannot edit the catalog.

## 2026-10-23: Claude Code — left side panel; owner's treadmill workout-area edits in the catalog
- Changes:
  - Wide screens (1100px+): the section switcher, title, item count, Export CSV / Bulk Edit / Add New Item and the category list now sit in a sticky left panel; the table uses the full height of the window (`max-height: calc(100vh - 150px)`). Narrower screens keep the stacked layout.
  - Owner approved bringing the Artifact-only edits into the repository: workout width/length for SF-T724011 (16 × 50), SF-T725067 (20 × 55), SF-T722021 (17.3 × 47, key dimensions 47.2" × 17.3"), SF-T722076 (16 × 45.7) in `data/treadmills.json`; notes updated. Worker: one-time `treadmill-workout-area-v2` fill puts these into existing private Site rows only where the field is still empty (Site edits win).
  - tests/treadmill-specifications.spec.cjs: the check that SF-T725067's width shows "-" and the count of 4 unknown widths now assert the new values (20 in, 0 unknown, and SF-T722021's key dimensions), because the data changed. tests/server.spec.cjs: covers the one-time fill and that a Site value is kept.
- Files: app/index.html, data/treadmills.json, data/treadmill-specifications-notes.md, server/worker.js, tests/treadmill-specifications.spec.cjs, tests/server.spec.cjs, HANDOFF.md
- Tests: all 8 tests/*.spec.cjs passed twice.
- Local preview: checked at 1440 (dark), 1280 (light), 1024 and the practice view; no sideways scroll.
- Claude Artifact: published version 14 from 1fde18d. Its items database already holds these four values, so no database write.
- Private Site: not published (Codex's job); behind main.
- Practice data: not re-exported (no change).
- Remaining issues: owner asked for email sign-up accounts with an admin view of everyone's progress; platform limits being clarified with the owner (see next entry).
- Next steps: Codex runs "git pull".

## 2026-10-23: Claude Code — quiz answer table: fixed cell sizes, colour-only feedback
- Changes: owner reported choice text spilling out of cells and cells resizing after a click. The answer columns now share one grid (cells placed by row/column), so every row has one height across columns before and after answering; smaller choice text (14px names, 17px prices/SKUs, no mid-word breaks); removed the "✓ Correct", "✓ Answer" and "✗ Your pick" labels, so feedback is colour only (the result stays in each cell's accessible label); the help line no longer changes after answering, so nothing moves.
- Files: app/index.html, tests/practice.spec.cjs, HANDOFF.md
- Tests: all 8 tests/*.spec.cjs passed twice. practice.spec.cjs now also checks choice text stays inside its cell, rows have equal height across columns, cells keep size and position after answering, and no text marks.
- Local preview: checked at 1230px (dark) and 390px.
- Claude Artifact: published version 13 from a32c087 (recorded in the follow-up commit).
- Private Site: not published (Codex's job); still behind main.
- Practice data: not re-exported (no app data change).
- Remaining issues: same as the 2502a7e entry (owner treadmill edits only in the Artifact; public repository).
- Next steps: Codex runs "git pull".

## 2026-10-23: Claude Code — Claude Artifact republished with SKU practice (2502a7e)
- Changes: republished `app/index.html` from main 2502a7e to the Claude Artifact (version 12; capabilities assets, db, downloads, user carried forward). Added `photoChecked`/`photoMasks` from `data/*.json` to all 156 `items` documents with field-level updates pinned to the versions read; every picture matched `data/*.json` (same imageAssetId) and no other field was written, so the owner's app-only treadmill edits (2502a7e entry) are untouched. Exported the Artifact's practice results: none yet (`data/users/<owner>/` holds no practice documents).
- Files: HANDOFF.md, practice-data/claude-artifact.json (new, 0 results)
- Tests: unchanged since 2502a7e (all 8 passed twice). Read back sf-t724011: masks present, owner's productSpecs kept.
- Local preview: not needed.
- Claude Artifact: published version 12 from 2502a7e.
- Private Site: not published (Codex's job); still on version 12 from 6d1a426, behind main (app, server, drizzle, data changed).
- Practice data: exported practice-data/claude-artifact.json (0 results).
- Remaining issues: same as the 2502a7e entry.
- Next steps: Codex runs "git pull".

## 2026-10-23: Claude Code — SKU practice: study cards, quiz, progress dashboard, photo masks
- Changes:
  - New **SKU Practice** and **Progress** views (buttons above the title, `?view=practice|progress`). Setup: categories, fields (SKU / item name / price, any combination), "Review missed items only". Study cards with ‹ › / arrows / wheel / swipe. Endless quiz with 3 choices per field (a table with one column per field), light green / light red feedback with the right answer in green, keys 1–3 and Enter, Stop shows a session summary. Weighted toward missed items (last 8 answers; 75%+ over at least 4 = mastered and shown far less; never the same item twice in a row).
  - Only the asked fields are hidden, and the photo never gives the answer away: every catalog picture now has `photoChecked: true` and, for 61 of them, `photoMasks` boxes over printed SKUs/model numbers, product-type words (TREADMILL, BIKE, ROWER, ELLIPTICAL, ROW-N-RIDE, PILATES) and weight labels. I checked all 156 pictures by eye (no OCR in the container). An unchecked picture (e.g. newly uploaded) stays blurred until answered; editors can add a box with "Hide part of photo". Replacing a picture clears its masks.
  - Progress dashboard: answers, accuracy, days practiced, streak, mastered products; by field (most correct / most missed), daily accuracy chart with table view, by category, most missed and best known products; 7/30/90 days or all time; export CSV, export/import a results file, reset.
  - Storage, private to the signed-in user: private Site `practice_attempts` table (migration `drizzle/0001_practice_attempts.sql`) via `GET/POST/DELETE /api/practice`; Claude Artifact `data/users/<id>/practice-*` documents. Worker keeps and sanitizes `photoChecked`/`photoMasks`, keeps them on edits that omit them, and imports them once into existing D1 rows whose picture is unchanged (`photo-masks-v1`).
  - Tracking data for both agents: `practice-data/` (README with format) + `npm run practice-report` (merges `claude-artifact.json` and `private-site.json`, prints the Progress numbers). AGENTS.md: "git pull"/"git push" now include the practice export and report, new "SKU practice data" section, photo-mask catalog rule, HANDOFF "Practice data" line. CLAUDE.md: where Claude Code finds the Artifact results.
  - Fixed: the catalog column code used the first `thead` on the page; it now targets the catalog table only.
- Files: app/index.html, server/worker.js, db/schema.ts, drizzle/0001_practice_attempts.sql, drizzle/meta/*, data/*.json (photoChecked, photoMasks), scripts/preview.mjs, scripts/screenshots.cjs, scripts/practice-report.mjs (new), package.json, practice-data/README.md (new), tests/practice.spec.cjs, tests/practice-artifact.spec.cjs, tests/practice-report.spec.cjs (new), tests/server.spec.cjs, README.md, AGENTS.md, CLAUDE.md, HANDOFF.md
- Tests: all 8 tests/*.spec.cjs passed twice in a row (5 existing + 3 new; server test extended for practice API and masks; no existing assertion changed). `npm run build` OK. `npm run screenshots` OK (now also practice setup, question, answered, progress).
- Local preview: checked (desktop and 390px phone, no sideways scroll).
- Claude Artifact: to be republished from this commit (follow-up entry).
- Private Site: not published (Codex's job). Needs the new migration applied when Codex publishes this commit.
- Practice data: none yet (feature is new).
- Remaining issues: the Artifact's catalog database has owner edits not in `data/*.json`: workout-area width/length (and one key dimension) on SF-T724011, SF-T725067, SF-T722021, SF-T722076, made 2026-10-20 in the app. Left untouched; owner to decide whether they go into the repository. The repository is public, so practice exports in `practice-data/` are public.
- Next steps: Codex runs "git pull": reviews this, publishes the private Site with migrations, exports `practice-data/private-site.json` once there are results, runs `npm run practice-report`.

## 2026-10-22: Claude Code — "git pull" / "git push" keep each agent's preview link current
- Changes:
  - AGENTS.md: defined the owner's commands. "git pull" = sync, review the other agent's work, tests, screenshots, then update your own preview link if it is behind main. "git push" = tests, HANDOFF entry, commit with Agent trailer, push, then update your own preview link. "publish site" = publish now. Owner gave standing permission: Codex keeps the private Site current, Claude Code keeps the Claude Artifact current, both only from pushed main commits with all tests passing, recording the published SHA.
  - scripts/incoming.mjs replaces scripts/incoming.sh so the review works on Windows (Codex has no bash). Run with `npm run incoming -- "Codex"` or `npm run incoming -- "Claude Code"`. Merged-in history is summarized by its merge commit.
  - CLAUDE.md and .claude/hooks/sync-main.sh point to the new command.
- Files: AGENTS.md, CLAUDE.md, HANDOFF.md, package.json, scripts/incoming.mjs (new), scripts/incoming.sh (removed), .claude/hooks/sync-main.sh
- Tests: all five tests/*.spec.cjs passed after reviewing Codex's 6d1a426 and 0c149b8 (only HANDOFF.md, desktop.png and mobile.png changed; app code identical to 467604e; both runtime paths intact). incoming.mjs run for both agents.
- Local preview: not needed (no app change).
- Claude Artifact: not republished; already on the current app code (467604e).
- Private Site: not touched by Claude Code; Codex recorded version 12 from 6d1a426 (same app code as main).
- Remaining issues: none.
- Next steps: Codex runs "git pull" under the new AGENTS.md rules.

## 2026-10-22: Codex — publish reconciled main to private Site version 12
- Changes: published the existing owner-private Site from tested GitHub main commit 6d1a426caa417ea4631205be8aa8d17531353ddb. That merge includes 467604e and recovered Site commit 7dac947c6289c50e6bac3180d572a32483e5bfd0. The old Site tree had no unique application code beyond bc55acb; its two historical screenshots were preserved by the merge.
- Files: HANDOFF.md (publication record only).
- Tests: all five tests/*.spec.cjs passed on first post-merge run; standalone Worker and migrations built successfully. Both same-origin /api and window.claude fallback retained. No catalog files changed and no database writes performed by Codex.
- Local preview: app unchanged from previously verified picture navigation.
- Claude Artifact: not republished by Codex; Claude handoff records 467604e app code, which remains the current application code.
- Private Site: published version 12, exact source SHA 6d1a426caa417ea4631205be8aa8d17531353ddb. Deployment appgdep_6ada2e929f908191a34f5564ea3a516f succeeded at 2026-10-22T15:41:23Z. URL: https://sunny-product-finder.steven-peace.chatgpt.site . Existing custom owner-only access preserved. Saved version source provenance independently checked with get_site_version.
- Remaining issues: none blocking publication. This follow-up documentation commit is intentionally newer than the deployed source SHA; application code is identical.
- Next steps: next agent syncs main and reviews these Codex entries. Do not republish solely for this documentation entry.
## 2026-10-22: Codex — reconcile Site source history before publishing main
- Changes: reviewed Claude Code commits 60c1948 and 7566e38; recovered deployed commit 7dac947c6289c50e6bac3180d572a32483e5bfd0 from the Site source repository. Its tree equals GitHub bc55acb except for desktop.png and mobile.png. Merged that history without conflicts, preserving both screenshots and all newer main code, including 467604e.
- Files: desktop.png, mobile.png, HANDOFF.md. No app, server, catalog, or test changes.
- Tests: all five tests/*.spec.cjs passed on first run before merge; post-merge verification follows before publication. Windows-only browser and screenshot paths substituted by an untracked launcher outside the repository.
- Local preview: picture navigation previously verified; app unchanged by this merge.
- Claude Artifact: not republished by Codex; Claude handoff records app code from 467604e.
- Private Site: owner authorized publication; version 11 currently uses 7dac947. Publication of this pushed main commit follows, with exact version and SHA to be recorded in a subsequent entry.
- Remaining issues: bash is absent, so incoming.sh was inspected and its Git checks performed directly. Historical commits without Agent trailers predate the shared rule.
- Next steps: push merged main, re-test, publish with existing owner-only access, then record deployed version and source SHA.
## 2026-10-21: Claude Code — private Site runs code that isn't in GitHub
- Changes: investigated why the private Site differs from main. Codex reports the Site's deployed version 11 was built from commit 7dac947. That commit is not in steveh00898/SS (not on main or any branch; `git cat-file -t 7dac947` fails after a full fetch), so the Site runs code that only exists in the workspace that published it, and it does not include main's later work (picture-viewer navigation b8b6c41, d7751e4, SKU beside the name 467604e). Corrected the dates of my two earlier entries to Pacific time and made AGENTS.md require recording the deployed commit for every Site publish.
- Files: HANDOFF.md, AGENTS.md
- Tests: none needed (docs only).
- Local preview: not needed.
- Claude Artifact: not republished (app unchanged; runs the 467604e code).
- Private Site: not published by Claude Code (no access). Deployed version 11 from 7dac947 (unknown to GitHub).
- Remaining issues: whoever has 7dac947 needs to push it (or confirm it can be dropped), then the Site must be republished from main.
- Next steps: Codex finds 7dac947 in its workspace, pushes or merges it into main, and — with the owner's go-ahead — publishes the Site from main HEAD, recording the deployed SHA here.

## 2026-10-21: Claude Code — start-of-task review routine for both agents
- Changes:
  - AGENTS.md: "Start of every task" routine for both agents: sync, list what arrived since your own last commit, review each incoming commit against its message and HANDOFF entry, check both runtime paths in app/index.html, run all tests, screenshot app changes, compare changed catalog data read-only, then report to the owner before new work.
  - scripts/incoming.sh "<agent>": lists commits since that agent's own last `Agent:` commit (with each commit's agent), files changed, new HANDOFF.md entries, and flags commits without a trailer and changes to AGENTS.md, CLAUDE.md, the app, data and tests.
  - .claude/hooks/sync-main.sh: also lists the commits it pulled at session start.
  - CLAUDE.md: Claude Code runs the routine with `scripts/incoming.sh "Claude Code"` every time.
- Files: AGENTS.md, CLAUDE.md, HANDOFF.md, scripts/incoming.sh, .claude/hooks/sync-main.sh
- Tests: no app or test change. Script and hook syntax-checked; incoming.sh run for both agents; hook tested on a clone two commits behind (listed both pulled commits with their agents).
- Local preview: not needed.
- Claude Artifact: not republished (app unchanged; still runs 467604e code).
- Private Site: not published (needs the owner's explicit request). Codex reports it is deployed version 11 built from 7dac947, a commit that is not in GitHub (see 2026-10-21 entry below).
- Remaining issues: Codex has no `Agent: Codex` commits yet, so on its first run incoming.sh shows the last 10 commits instead; commits before 7cc786f have no trailer and are flagged — that's expected history, not a problem.
- Next steps: Codex runs the routine with `scripts/incoming.sh "Codex"`, reviews 7cc786f and this commit, and adds its own HANDOFF entry.

## 2026-10-21: Claude Code — shared agent rules, handoff log, flaky test fixed
- Changes:
  - AGENTS.md now holds the shared rules for every agent: sync before work, one agent at a time, tests must pass every time, `data/*.json` is the canonical catalog (reconcile app-only edits before writing either database), HANDOFF.md log, `Agent:` commit trailer, and publishing rules (Claude Artifact updated automatically after completed and tested changes; private Site only on the owner's explicit request).
  - CLAUDE.md trimmed to Claude-specific notes and a pointer to AGENTS.md.
  - HANDOFF.md created (this log).
  - tests/column-controls.spec.cjs: fixed the flaky edit-save check. Root cause: the edit dialog moves focus to the Name field about 30 ms after opening, and the test sometimes started typing in a spec field before that, so the first characters went into Name and the save kept the old spec values (seen as `2 == 4` / `10 == 13`). The test now waits for focus to reach the Name field after each "Edit" click before typing. No assertion was changed or removed; the app's behavior is unchanged.
- Files: AGENTS.md, CLAUDE.md, HANDOFF.md, tests/column-controls.spec.cjs
- Tests: column-controls passed 12/12 runs after the fix (it failed about 1 in 3 before). github-ui, treadmill-specifications, catalog-specifications and server tests pass.
- Local preview: not needed (no app change).
- Claude Artifact: not republished; `app/index.html` unchanged. It runs the code from 467604e (picture-viewer arrows, SKU beside the name).
- Private Site: not published. Last known state from Codex: synced to 467604e but publishing was blocked by Codex's sandbox credential policy.
- Remaining issues: the private Site still shows an older version until the owner approves a publish from Codex.
- Next steps: when the owner asks, Codex publishes the private Site from main and records the result here.

## Earlier work (summary, before this log existed)
- Catalog of 156 products across the 11 homepage categories, cropped pictures, specification columns for treadmills, ellipticals and rowers, column controls, picture viewer with next/previous navigation and SKU beside the name.
- `npm run preview` and `npm run screenshots` for agents that cannot open the Claude Artifact.
