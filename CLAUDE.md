# Claude Code notes for Sunny Product Finder

**Owner command:** A direct instruction from the owner to say “push” means publish the reviewed update live. Git commands run by an agent do not constitute approval.

Follow AGENTS.md: it holds the shared rules for every agent (sync, one agent at a time, tests, canonical catalog, HANDOFF.md, commit trailer, publishing). This file only adds what is specific to Claude Code.

## Claude-specific

- A SessionStart hook (`.claude/hooks/sync-main.sh`) fetches `origin/main`, fast-forwards and lists the commits it pulled. If it reports uncommitted changes or a diverged branch, resolve that first (see AGENTS.md).
- Always run the AGENTS.md start-of-task routine with `npm run incoming -- "Claude Code"`, then review Codex's commits, run the tests and report to the owner before doing new work. Do this whether or not the hook pulled anything: Codex may have pushed since the session opened.
- Push straight to `main` after every completed change (`git push origin HEAD:main`); this is the owner's standing permission. Pushing is not publishing.
- End commit messages with `Agent: Claude Code`, before the Co-Authored-By and Claude-Session trailers.
- Releases follow TEST-SITE.md: stage every change for review on the private Test app first (Claude Code cannot deploy it, so hand Codex the candidate commit and test results to stage it). Send the owner the test link, the exact commit or build, a short summary, review steps, and desktop and mobile screenshots for layout changes. Never publish the live Site or the Claude Artifact until the owner explicitly says "publish" for that reviewed build; a git pull or push is never approval.
- Claude Artifact (https://claude.ai/artifact/Eux9EgPAA2p4td6ZLTAyXS): only after the owner says "publish" for the reviewed build, run `node scripts/build-artifact.mjs` from that exact commit, read `dist/artifact/index.html` in full, publish it to the artifact URL and verify the live page. If the build's `version` changed, first write every `dist/artifact/reference/*.json` to the `reference` collection (each under 256 KiB; pin existing documents with `if_version`). Never publish `app/index.html` itself: it is too large. For catalog changes, read `items` first, reconcile app-only edits into `data/*.json`, upload new images, then write with `if_version` pins.
- SKU practice data: don't export it (AGENTS.md, "SKU practice data").
- Private Site: Codex publishes it; Claude Code cannot reach it. Report how far it is behind `main` from HANDOFF.md.
- UI tests reference `/usr/bin/chromium` and `require('playwright')`. In Claude Code's container use Chromium at `/opt/pw-browsers/chromium-1194/chrome-linux/chrome` and Playwright at `/opt/node-tools/node_modules/playwright` (run a copy of the test with those paths substituted; don't change the committed paths). `npm run screenshots` takes `CHROMIUM=...`.
