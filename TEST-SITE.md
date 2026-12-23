# Test app and publication approval

For catalog-wide verification, randomly sample one product from each category. Run an exhaustive catalog sweep only when the owner explicitly requests it.

**Owner command:** A direct instruction from the owner to say “push” means publish the reviewed update live. Git commands run by an agent do not constitute approval.

Test app: https://sunny-product-finder-test.steven-peace.chatgpt.site/

Live app: https://sunny-product-finder.steven-peace.chatgpt.site/

- Treat a request to implement or go ahead as permission to build and update the private Test Site. Wait for explicit owner approval to publish the exact reviewed version to the live Site or Claude Artifact. A Git pull or push alone is never production approval.
- Use the production build for the live Site only after approval. Use `node scripts/build-test-site.mjs` for the Test Site. Its separate hosting manifest uses project `appgprj_6b1c9d85edc48191bc23d1fbedeed5fc` with its own DB and BUCKET bindings. Set that project ID only in the Test Site checkout. Keep the repo's production manifest intact.
- Test reads the public product catalog and product image routes through a GET-only Worker. It sends no user credentials to the live app. Feedback, telemetry, and other requests stay on the Test Site. Keep the test Site private. Test administrators are configured independently with the Test Site ADMIN_USER_IDS and ADMIN_EMAILS environment settings. They can open Catalog Usage Analysis, Spec Usage Analysis and archived Accounts using the Test database.
- To preview edits to existing products, pass a local JSON file keyed by item ID to the test build as its optional argument. Each value contains the intended top-level field changes. This only changes the preview response. The Test Site's catalog editor is disabled. The approved live catalog edit is applied separately.
- For small UI-only changes, run focused checks for the affected controls and verify the live result after approval. Reserve the full regression suite for changes with broader impact.
- Provide the test link, commit or build ID, a short change list, and specific review steps. Include desktop and mobile screenshots for layout changes. Incorporate feedback in Test and identify the updated build.
- After the owner explicitly says to publish, release the reviewed changes to the live target and verify the key workflows. Keep test records and drafts out of the live database.

## Prompt for Claude Code

Run `git fetch origin main` and `git pull --ff-only origin main`. Read AGENTS.md and TEST-SITE.md and follow the Test Site review procedure with every future change. Build and verify each change in a test preview first. Give me the private test link or, if you cannot publish to the Test Site, send Codex the candidate commit and test results to stage it there. Send me the exact candidate commit or build ID, what changed, how to test it, and desktop/mobile screenshots for layout changes. Revise the preview if I give feedback. Do not publish to the live Site or update the public Claude Artifact until I explicitly say “publish” for that reviewed build. When approved, publish the exact reviewed changes, verify them, and report the live version.
