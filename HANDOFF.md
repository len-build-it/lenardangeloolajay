# Current handoff - Plain portfolio with evidence (FEAT-004)

Updated: 2026-12-17T12:40:05+08:00

## Maintenance - Guild website link

Updated: 2026-12-23T22:49:51+08:00

Len asked on 2026-12-23 to link the Guild website (https://devguild-asu.github.io/DevGuild-Website/) from the portfolio.
It is now the first link in the Dev Guild page hero, before the Facebook and recognitions links, in the same way that the AqOne page links its website.
`npm run build` passed and `npm test` with `PREVIEW_URL=http://localhost:4173` passed all 33 checks; headless Chrome showed no horizontal overflow at 320, 390, 768 and 1440 px.
Next action: push and deploy after Len approves.

## Maintenance - Guild accreditation certificate

Updated: 2026-12-21T13:40:00+08:00

Len asked on 2026-12-21 to add the Certificate of Recognition for the Guild to the Dev Guild page.
The scanned PDF was converted to `public/assets/images/guild/accreditation-certificate.webp` (849 x 1200, 40 KB) and shown in a new Accreditation section after My role.
The Where it stands line now says Aklan State University accredited the Guild for AY 2026-2027, as the certificate states, instead of "reports accreditation under the College of Computer Studies".
`npm run build` passed and `npm test` with `PREVIEW_URL=http://localhost:4173` passed all 31 checks; headless Chrome showed the section at 1440 px and 390 px.

## Maintenance - Project Showcase link removed

Updated: 2026-12-20T09:05:00+08:00

Len asked on 2026-12-20 to remove the Project Showcase link (https://lenshowcasesite.onrender.com/) from the Home contact links above the footer.
It was the only place the link appeared; no other page had it.
`npm run build` passed and `npm test` with `PREVIEW_URL=http://localhost:4173` passed all 31 checks.

## Current work - AqOne page from the pitch deck

Updated: 2026-12-18T13:20:00+08:00

Len said on 2026-12-18 that the AqOne page undersold AqOne and shared the regional DTI pitch deck slides (local folder public/assets/images/aqone, not committed).
The page now has a sharper hero summary and tagline, sourced impact statistics (MARINA 2025, PSA via House Bill 7289), a Today vs With AqOne comparison, a five-step SOS flow, the Four ways slide, differentiators, the business model, and Built vs To prove in the pilot.
Revenue figures, the funding request and the component sheets were left out: the sheets name radio parts that REQ-010 keeps off the page before the patent filing, and the financials need Len's decision.
`npm run build` and 29 of 29 tests pass; the forbidden-terms check passes.

## Maintenance - npm audit fix

Updated: 2026-12-18T12:30:00+08:00

Render's build log on 2026-12-18 reported 2 npm audit vulnerabilities (vite 6.4.3 critical, source-map-js high).
`npm audit fix` updated the lockfile to vite 6.4.6 and a patched source-map-js, with no package.json change; `npm audit` now reports 0 vulnerabilities.
`npm run build` and all 29 tests against the preview pass.

## Current work - How I build process (FEAT-004 revision 7)

Updated: 2026-12-18T11:30:00+08:00

Len asked on 2026-12-18 to expand How I build to follow his GitHub profile README and to add moving icons.
The section now shows a five-step flow (Real problem, Prototype with AI, Review, Test, Ship) with inline SVG icons, followed by the README text and the existing offline-first line.
CSS-only motion moves a dot along the flow line while each icon lifts as the dot reaches it; the flow stacks vertically under 42rem, and all motion is off under Reduce Motion.

- `npm run build` passed and `npm test` with `PREVIEW_URL=http://127.0.0.1:4192` passed all 27 checks on 2026-12-18.
- Headless Chrome captured the animation at 1440 px and 390 px with no horizontal overflow.

On the same branch, the AqOne page has a new "The app and the dashboard" section and a 12-photo On stage gallery, using images from Len's Aquanons_WEB project folder (re-encoded to WebP under 200 KB); the homepage AqOne highlights use the same new photos.
The AqOne Pilot goals cards no longer repeat a "Goal" label, the status stickers and goal cards are styled, and two redundant Credentials subtitles were removed, per Len on 2026-12-18.
AqOne Competition results are now photo cards, using Len's Enactus and PSC XI photos from 2026-12-18; his DTI Moonshot pitch photo joined the On stage gallery.
AqOne My role now says Len leads project development (pitch, software, outside connections) and leads the team at every competition, per Len on 2026-12-18; the homepage copy and its production-preview test phrase changed to "I lead project development for AqOne".
Len's first blog post, "The Bar That Keeps Moving" (Looking Back on 2026, Part 1), is published at /blog/the-bar-that-keeps-moving/ with his text unchanged and a credited panel from The Climber (Kokou no Hito) by Shin'ichi Sakamoto; the blog index lists it, and the page is in the sitemap, Vite inputs and test page list (29 checks pass).
The Dev Guild hero now states that the university accredited the Guild on September 30, 2026, per Len on 2026-12-18.
On the same branch, the Dev Guild page's The problem section now explains, in Len's words from 2026-12-18, that the Guild helps ASU - Kalibo CCS students build software beyond the classroom, fills coursework gaps, and prepares them for the IT job market.

## Previous work - Sleek and smooth polish (FEAT-004 revision 6)

Revision 6 went live on 2026-12-18 at commit dbb89e8 after Len wrote "commit and push it live".

Updated: 2026-12-18T11:05:00+08:00

Len asked on 2026-12-18 for more pictures in Selected work and Earlier builds, a new portrait, and a sleeker, smoother feel across the site.
Home now shows the AqOne and Guild banners on the Selected work cards, square thumbnails for the earlier builds, and a Highlights section split into AqOne awards (Team Aquanons) and ASU Developers' Guild awards that belong to other member teams, matching Selected work.
The new portrait is `public/assets/images/portrait.webp`, and `idpic.jpg` was regenerated from the same photo for link previews.
The shared stylesheet now uses the bundled Outfit font, a frosted sticky header, pill contact buttons, softer cards and shadows, and left-aligned table headers.
Motion stays CSS-only: a page crossfade, a hero rise-in, hover lifts on photos, and scroll reveals where the browser supports `animation-timeline: view()`.
All motion is off under Reduce Motion.
The Dev Guild page has a new Videos section with Len's promo video and booth video from his local `public/assets/vids` folder, re-encoded to 720p H.264 with fast start (12 MB and 10 MB) and loaded only on play.
Headless Chrome played both videos on the built site.
The Guild member count changed from 33 to 45 to match Len's member sheet "DevGuild Members & Officers" on 2026-12-18; the sheet also confirms 9 officers.
The Dev Guild page has a new Executive council section listing the nine officers by role, taken from the Guild organizational structure PDF that Len shared on 2026-12-18, and the role box now names co-adviser Ronald O. Tan.

- `npm run build` passed with Vite 6.4.3 on 2026-12-18.
- `npm test` with `PREVIEW_URL=http://127.0.0.1:4192` passed all 27 checks against the built site.
- Headless Chrome (Playwright) captured all five pages at 390 px and 1440 px with no horizontal overflow and no console errors.
- Captures cover Home at [390 px](docs/evidence/screenshots/rev6-home-390.png) and [1440 px](docs/evidence/screenshots/rev6-home-1440.png).
- Production deploy is pending Len's go-ahead.

## Previous work - Consistent page design and transitions

Len approved the [FEAT-004 revision 5 layout and motion](docs/features/FEAT-004-plain-portfolio.md#revision-5---consistent-page-design-and-transitions) with “okay proceed in implementing it” on 2026-12-17.
All pages now share the same header, typography, green links, and spacing.
The project intros use their existing marks, and the galleries and credential entries use responsive grids.
The shared stylesheet enables a 160 ms internal crossfade and a 120 ms link color transition when the browser reports no reduced-motion preference.

- `npm.cmd run build` passed on 2026-12-17 with Vite 6.4.3.
- `npm.cmd test` with `PREVIEW_URL=http://127.0.0.1:4192` passed all 27 checks against the built site.
- Headless Edge verified all five pages at 320 px and 1440 px with no horizontal overflow and confirmed that the project intros, galleries, and credentials use the expected columns.
- Headless Edge verified a 160 ms native fade in and out on internal navigation, a 160 ms transition on browser Back, no transition on direct page load, and no crossfade or link transition under emulated Reduce Motion.
- Tab exposed the skip link with a solid focus outline and no header movement, and the Credentials training link scrolled directly to its native fragment target.
- The first browser check exposed a header shift when the focused skip link blurred, and positioning the focused link above the layout fixed it on the first retry.
- Captures cover AqOne at [320 px](docs/evidence/screenshots/rev5-aqone-320.png) and [1440 px](docs/evidence/screenshots/rev5-aqone-1440.png), Guild at [320 px](docs/evidence/screenshots/rev5-devguild-320.png) and [1440 px](docs/evidence/screenshots/rev5-devguild-1440.png), Credentials at [320 px](docs/evidence/screenshots/rev5-credentials-320.png) and [1440 px](docs/evidence/screenshots/rev5-credentials-1440.png), and Blog at [320 px](docs/evidence/screenshots/rev5-blog-320.png) and [1440 px](docs/evidence/screenshots/rev5-blog-1440.png).
- Browser interaction was checked in headless Edge only.

Checkpoint: `feat(portfolio): unify page layouts and add subtle navigation transitions`.
Production remains on revision 4 pending authorization to push and deploy revision 5.

## Previous release - Homepage layout and navigation

Len approved the three-part homepage and navigation proposal with “Go make the changes” on 2026-12-17.
[FEAT-004 revision 4 in Git](https://github.com/len-build-it/lenardangeloolajay/blob/d34947455c761531b6c261c6c2b0d0cb8854cd08/docs/features/FEAT-004-plain-portfolio.md) records that approved scope and its single implementation phase.
Home places the portrait next to the bio on desktop, with direct contact links, two featured projects, and compact earlier-build entries.
The shared navigation links to Work, Credentials, and Blog.

- `npm.cmd run build` passed with Vite 6.4.3 on 2026-12-17.
- `npm.cmd test` with `PREVIEW_URL=http://127.0.0.1:4191` passed all 27 checks against the built site.
- Headless Edge confirmed all five pages fit at 320 px and 1440 px and have the same primary navigation.
- The homepage portrait loaded at both widths, and Selected work used one column at 320 px and two at 1440 px.
- The shell rejected the first visual-check command before execution, and the check passed when run from a temporary Node script.
- Homepage captures are available at [320 px](docs/evidence/screenshots/selected-work-home-320.png) and [1440 px](docs/evidence/screenshots/selected-work-home-1440.png).

Checkpoint: `feat(portfolio): introduce portrait-led homepage and selected work`.
Len authorized deployment with “proceed to deployment” on 2026-12-17.
`git push origin master` succeeded, and `git ls-remote origin refs/heads/master` confirmed commit `d34947455c761531b6c261c6c2b0d0cb8854cd08` on GitHub.
Render did not queue an automatic deploy during the initial check, so `render deploys create srv-daej950u01pc73enki70 --wait --confirm --output text` triggered the release.
Render confirmed deployment `dep-dchm9req1p3s73d2j7gg` is live on commit `d34947455c761531b6c261c6c2b0d0cb8854cd08` as of 2026-12-17T12:28:39+08:00.
The public homepage returned the portrait, Selected work, and the three new navigation labels.
`npm.cmd test` with `PREVIEW_URL=https://lenardangeloolajay.onrender.com` passed all 27 checks against production.

## Previous release - FEAT-004 revision 3

Len approved revision 3 and authorized a commit and push to GitHub on 2026-12-17.
See [the deployed revision in Git](https://github.com/len-build-it/lenardangeloolajay/blob/55cc8783892979094780600629b1036db65b7f5f/docs/features/FEAT-004-plain-portfolio.md) for the scope, requirements, and single implementation phase.
The centered layout, shortened project summaries, evidence links, and static blog index are implemented.
The blog has no posts because Len has supplied none.

## Verification

- On 2026-12-17, the normal production build passed outside the sandbox after the sandbox blocked esbuild from reading an ancestor directory.
- After the final copy edits, `npm.cmd run build -- --configLoader runner` passed and `npm.cmd test` passed 27 of 27 tests against the production preview on port 4189.
- Headless Edge verified centered text and no horizontal overflow on all five pages at 320 px and 1440 px.
- The first headless attempts selected an extension tab or captured a cropped window. The successful check selected the portfolio tab and used explicit viewport emulation.
- The screenshots show the home page at [320 px](docs/evidence/screenshots/plain-home-320.png) and [1440 px](docs/evidence/screenshots/plain-home-1440.png).
- Independent confirmation of team-reported milestones is pending.

Checkpoint: `feat(portfolio): simplify pages and add a static blog`.
`git ls-remote origin refs/heads/master` confirmed that commit `55cc8783892979094780600629b1036db65b7f5f` is on GitHub.
Add the first post using the README instructions when Len supplies it.

## Render deployment

Len requested deployment to Render on 2026-12-17.
The existing site returned HTTP 200 for `/`, `/aqone/`, `/devguild/`, `/credentials/`, and `/sitemap.xml`, and HTTP 404 for `/blog/`.
The initial CLI token had expired, and the saved workspace returned HTTP 404 after sign-in.
`render login` succeeded on retry, and `render workspace set` selected My Workspace, which contains the portfolio static site linked to `master`.
`render deploys create srv-daej950u01pc73enki70 --wait --confirm --output text` succeeded at 2026-12-17T12:16:30+08:00.
`render deploys list srv-daej950u01pc73enki70 --output json` confirmed deploy `dep-dchm440u01pc73bhmp10` is live on commit `55cc8783892979094780600629b1036db65b7f5f`.
`npm.cmd test` with `PREVIEW_URL=https://lenardangeloolajay.onrender.com` passed all 27 checks.
`curl.exe --fail --silent --show-error https://lenardangeloolajay.onrender.com/blog/` returned the Blog page with “No posts yet.”

## Previous handoff

### Student chasing impact (FEAT-003)

Created: 2026-11-26T00:48:16+08:00
Updated: 2026-11-26T09:18:30+08:00
State: Executed; all 3 phases completed and committed
Feature: FEAT-003 revision 1
Plan: PLAN-003 revision 1
Design: DESIGN-002 revision 3

## Read first

1. [Project rules](AGENTS.md), including the portfolio continuous-execution override.
2. [Specification index](docs/SPEC_INDEX.md).
3. [FEAT-003: Student chasing impact](docs/features/FEAT-003-student-chasing-impact.md) - behavior, acceptance criteria and the exact approved copy.
4. [PLAN-003](docs/plans/FEAT-003-implementation.md) - three phases, checks and checkpoint messages.
5. [DESIGN-002](docs/product/DESIGN-002.md) revision 3 - tokens, neo-brutalist rules and the new status ladder.
6. [FEAT-002](docs/features/FEAT-002-flagship-documentation.md) revision 6 - every rule FEAT-003 does not replace still applies, especially AC-2, AC-3 and AC-3b.

Reread these files and inspect actual Git status before acting; prior chat memory is not authoritative.

## Approval and allowed work

| Document | Approved revision or commit | Actual Len chat approval reference |
| --- | --- | --- |
| FEAT-003 | Revision 1, committed with this handoff | 2026-11-26, after reviewing the drafts and answering every open question: "Create a handoff for gemini to execute this, give me the prompt after" |
| PLAN-003 | Revision 1, same commit | Same message |
| DESIGN-002 | Revision 3, same commit | Same message |

Len did not write the word "approved"; his request to hand execution to Gemini is recorded here as the approval, in his exact words.
Allowed phases: PLAN-003 phases 1, 2 and 3, executed continuously with a reviewed commit per phase.
Architecture and behavior changes return to Len; this handoff cannot override the linked specs.

## Background

Len asked on 2026-11-26 to reposition the site as impact-driven, then refined it to "a student chasing impact", never claiming impact already made.
The audience stays his existing network.
Len's own evidence review found no LGU or MDRRMO contact, no recorded AqOne prize money and no published New Washington incident counts, so the approved copy avoids those claims.
Decisions Len made in chat are listed in FEAT-003 "Decisions and assumptions"; do not reopen them.

## Rules that are easy to break

- Use the FEAT-003 "Approved copy" verbatim; fix only typos and line breaks.
- Name no teammates or Guild members; the Guild adviser is the only other named person (FEAT-002 AC-3).
- The AqOne page carries no internals, bug, test metric, range, radio, frequency or regulator detail (FEAT-003 REQ-010, FEAT-002 AC-2).
- No link to the AqOne source repository (FEAT-002 AC-3b); the existing link to https://aqone-web.onrender.com/ stays.
- Statistics on the AqOne page need a source link you have actually opened; if you cannot confirm a source URL, omit that figure and record it in the evidence file.
- Do not invent "What I learned" lines beyond the three approved ones.
- No new dependency, script, page, tracking or third-party resource.
- Plain dashes, not em dashes, in visible copy and Markdown.
- Do not add an agent co-author line to commits (AGENTS.md).
- Do not push or deploy.

## Progress and working tree

Phase 1 (home page reframed) completed and committed at `009d265`.
Phase 2 (AqOne page path to impact) completed and committed at `9c60cf9`.
Phase 3 (Guild page path from prototype to real use) completed and verified:
- Added the Guild problem copy immediately after the hero leading with "The problem" per REQ-013.
- Replaced "What's next" with the Guild status ladder across 7 approved rungs per REQ-014; dropped unconfirmed/past-dated items.
- Added `min-width: 0;` defensive CSS to `.two-col__side`.
- 25 of 25 tests passed in `npm test` against local preview.
- Captured screenshots at 320, 390, 768, 1024, and 1440 px with no horizontal overflow.

Untracked files installed by `npx len-toolkit start` on 2026-11-26 must be preserved and never staged: `.agents/skills/` additions, `.agents/skills/.len-toolkit.json`, `.claude/` and `CLAUDE.md`.
The toolkit also reported that AGENTS.md, GEMINI.md and .gitignore differ from its templates; the local versions are intentional.
Stage paths explicitly; never use `git add -A` or `git add .`.

## Checks and evidence

Baseline on 2026-11-26 before any FEAT-003 edit, on Windows in Git Bash:
- `npm run build` passed.
- `npx vite preview --host 127.0.0.1 --port 4173 --strictPort` in the background, then `PREVIEW_URL=http://127.0.0.1:4173 npm test`: 24 of 24 passed.

Without `--host 127.0.0.1`, Vite binds to `localhost` (IPv6 on this machine) and the server-response tests fail with ECONNREFUSED on 127.0.0.1; that is an environment issue, not a site failure.
Stop the preview process after testing.
Record each phase's actual commands, results, screenshot paths and limitations in `docs/evidence/FEAT-003-verification.md` (create it in phase 1).

## Blockers and attempts

| Problem | Fix-and-check attempts used (maximum 3) | Changes tried and observed result | Required decision or access |
| --- | --- | --- | --- |
| None yet | 0 | - | - |

Do not reset a count on a new session or silently reinterpret a failed check as passing.

## Open items owned by Len

- Enactus, PSC, RSTW and ASPIRE certificates; Enactus stays "Top 30 of 200+" meanwhile.
- The Show and Tell's new date; until then it shows as Next with no date.
- If the patent filing is a utility model, change "patent application".

## Next action

All three phases of FEAT-003 / PLAN-003 are complete and verified with checkpoint commits.
The commits (`0417618`, `009d265`, `9c60cf9`, `6620190`) have been pushed to GitHub (`origin/master`) per Len's authorization.
Awaiting Len's authorization for deployment/publishing.

## History

Everything below is the record of FEAT-001 and FEAT-002 work.
Its "Read first", "Authority" and "Next action" lines are superseded by the sections above.

## Review follow-ups (2026-11-01)

Len asked to apply the external review points Claude agreed with.
Hero summary now leads with AqOne's RSTW Champion title and the Guild founder role, with the 2nd-year student line after.
The home Guild card reads "15 recognitions across 7 member teams in 2026"; the Guild page keeps the founding-members explanation, since stating the wins as Guild wins would be inaccurate.
Skills lead with an "Offline-first mobile" group.
On the credentials page, the AqOne honors box (RSTW Champion and others) moved to the top of Competitions and awards with a solid orange-shadow treatment.
Not applied, with reasons given to Len: contact links and the credentials link already worked on the live site.
Pending: one public-safe AqOne app screenshot or short clip, which needs an asset from Len.
Verification: build passed; 24 of 24 tests passed; hero, skills and competitions checked at 390 and 1440 px with no horizontal scroll.

## Earlier builds (2026-11-01)

Len asked for Warang and Project Tabang to be listed as earlier builds instead of shelved; the section, copy, stickers, tests and specs were updated.

## Flagship logos and AqOne website link (2026-11-01)

The home page's flagship cards now show the AqOne banner and the Guild seal instead of competition photos.
The AqOne page links to https://aqone-web.onrender.com/; Len chose this after being told that site describes AqOne's internals publicly.
The AqOne page's "technical details are kept private" note was removed because it no longer holds.
Verification: build passed and 24 of 24 tests passed; flagship cards checked at 390, 1024 and 1440 px.

## AqOne colorway (2026-11-01)

Len confirmed the redesign is live on Render and asked for the AqOne page to use AqOne's colorway.
Added the `theme-aqone` variable set (DESIGN-002 revision 2), the AqOne logo cropped from Len's banner, and the banner as the page's link-preview image.
Verification: build passed and 24 of 24 tests passed; AqOne page screenshots at 320 to 1440 px show no horizontal scroll and no broken images.

## Flagship documentation redesign (2026-11-01)

Len approved the "Portfolio redesign mock-up" design canvas and asked for implementation with commits and pushes.
The site is now four static pages: `/`, `/aqone/`, `/devguild/`, `/credentials/`, sharing one header and `src/styles.css`.
Visual system per DESIGN-002: Guild colorway, neo-brutalist borders and hard shadows, one line-art pattern per background color.
Fonts (Outfit, Alfa Slab One) are self-hosted under the OFL; no page loads third-party resources or scripts.
The carousel script and its tests were removed; credentials are a static, categorized grid.
Guild seal and 13 competition photos came from the Guild overview annex, re-encoded to WebP under 200 KB.
AqOne page states goal, plain-language function, recognition, funding status, and role only; no internals or repository links.
Warang and Project Tabang were first marked shelved, later relisted as earlier builds.
The 60-second Guild Reel is intentionally absent until it is re-rendered with the official name and founding-members framing.
Verification: `npm run build` passed; `PREVIEW_URL=http://127.0.0.1:4173 npm test` passed 24 of 24.
Screenshots of all four pages at 320, 390, 768, 1024 and 1440 px showed no horizontal scroll, no broken images, and all fonts loaded.
Issues found and fixed during verification: HTML `height` attributes overrode CSS aspect ratios (fixed with `img { height: auto; }`), the AqOne hero photo was undersized, and the Guild title touched the screen edge at phone width.
Open items: Render's serving of `/aqone/` and other folder routes must be confirmed on the live site after deploy; resume PDF still lacks the October honors and says Top 10 for KomsaiHack; Reel re-render pending.

## Guild-record accuracy pass (2026-11-01)

Compared the site with `03-DEV-GUILD/DevGuild/docs/MEDIA_AND_OUTREACH_RECORD.md` and Len's answers in chat.
Removed both AqOne repository links and the AqOne internals (relay chain, ESP32, LoRa) ahead of the 2026-11-10 patent work; added a test that fails if `github.com/Aquanons` returns.
Added Enactus Top 30 of 200+ to AqOne honors; Len confirmed the AI Fest 2nd Place was AqOne.
Expanded the Guild paragraph with the record's facts and founding-members framing, and linked the Guild Facebook page.
Changed Tabang to Top 6 (Len: organizers gave certificates only for Top 10 placement) and listed Ready, Spark, Charge 2026 as a Consolation Prize with Team GasUp365.
Verification: build passed and 15 of 15 tests passed in the Linux copy; desktop and mobile screenshots checked with no horizontal scroll.
Not committed or deployed.
The resume PDF still says Top 10 for KomsaiHack and lacks the October honors.
FEAT-002 revision 3 (flagship documentation restructure) is drafted and awaiting Len's approval.

## Content accuracy refresh (2026-11-01)

Len asked for a stale-content audit and then approved the updates in chat on 2026-11-01.
Every credential was checked against its actual certificate file.
Corrected credentials that misstated the source: the WVSU AWS webinar was listed as "AWS re/Start", and the WVSU Explainable AI webinar was listed as an "AI & ML Foundations Workshop".
Fixed four broken certificate links and linked the existing DataCamp, AI Fest workshop, and CHED digital storytelling PDFs.
Corrected titles and dates for DataCamp, AI Fest workshops, Energy Nexus, digital storytelling, and DICT cybersecurity credentials.
Updated AqOne to the current SOS-handshake framing and added an Honors line: RSTW 2026 Champion, DTI ASPIRE Most Innovative Solution, PSC XI Region VI Top 4, AI Fest 2026 2nd Place (School-Based).
RSTW, ASPIRE, and PSC XI appear as text only because Len has no certificate files for them yet.
Renamed ASU DevGuild to ASU Developers' Guild (accredited, 33 members), removed the Student Assistant entry, and kept 2nd Year as confirmed by Len.
Replaced em dashes in visible copy with plain dashes.
Restored the Selected Builds text styles (badge, title, role, description, stack, caption, link) that commit f92ffa5 accidentally dropped from src/styles.css.
Added a content-integrity test that fails when index.html references a missing local asset; it reports the four broken links against the previous HEAD.
Verification: build passed and `PREVIEW_URL=http://127.0.0.1:4173 npm test` passed 14 of 14, run in a Linux copy because the local node_modules is the Windows install.
Desktop 1440px and mobile 390px screenshots checked; no horizontal scroll.
Not done: no commit, push, or deployment.
The resume PDF is still stale (no October 2026 honors) and its LinkedIn URL differs from the site's.
A stale `.git/stale-index-lock-claude` file was left by a blocked git cleanup and can be deleted.
Next action: Len reviews the diff, commits, and deploys; then update the resume PDF.

## Current SEO work

Len requested SEO optimization for searches of his name on 2026-09-12 and supplied https://lenardangeloolajay.onrender.com/.
Feature revision 5 and plan revision 3 record this request under the portfolio continuous-execution override; their exact wording was not separately reviewed by Len.
Added full-name search metadata, canonical URL, WebSite/ProfilePage/Person structured data linked to existing social profiles, portrait sharing metadata, robots.txt, and a one-page sitemap.
The visible page, CSS, carousel, and dependencies are unchanged.
Added a production SEO check and made server-response tests honor PREVIEW_URL so unrelated local servers are preserved.
Build passed and all 13 tests passed against http://127.0.0.1:4189/.
See [SEO evidence](docs/evidence/FEAT-001-seo-verification.md) for commands, live baseline, failures/recovery, and limitations.
Checkpoint message: `feat(portfolio): add personal-name search metadata and crawl discovery`.
This handoff is prepared before committing; confirm that unique message with git log to establish checkpoint completion.
No push, Render deployment, external profile edit, Search Console verification/submission, or search-ranking validation was performed.
Next action: with deployment authorization, publish the reviewed build through the existing Render workflow, then follow README's Search Console steps with Len's account access.
Search indexing, rich results, and first-place ranking are not guaranteed.

## Showcase link update (2026-09-13)

Updated the supplied project showcase link label in the introduction's primary action row to `Project Showcase`: `https://lenshowcasesite.onrender.com/`.
The link opens in a new tab and includes accessible external-link text.
Verification: `npm run build` passed and `PREVIEW_URL=http://127.0.0.1:4173 npm test` passed with 13 of 13 tests.
No deployment or external site changes were performed.

## Read first

1. [Project rules](AGENTS.md), including the continuous-execution override.
2. [Specification index](docs/SPEC_INDEX.md).
3. [Project specification](docs/features/FEAT-001-portfolio.md).
4. [Reference investigation and detailed design](docs/product/DESIGN.md).
5. [Architecture](docs/product/ARCHITECTURE.md) and [constraints](docs/product/CONSTRAINTS.md).
6. [Current redesign plan](docs/plans/FEAT-001-implementation.md).
7. [Redesign verification evidence](docs/evidence/FEAT-001-redesign-verification.md).

## Authority

Len requested investigation of https://artem.vyraz.studio/ and an implementation plan to integrate its design into his portfolio.
His earlier instruction that Gemini continue from start to finish with commits and no routine stops remains applicable.
Feature/product revision 4, DESIGN.md revision 1, and plan revision 2 were authored under that planning delegation.
Do not claim their exact wording was separately reviewed by Len.
Gemini executes the visual redesign phases continuously with reviewed commits.
No further routine approval round is required within this documented scope.

## Verified repository checkpoint history

Observed through git log:
- f92ffa5 feat(portfolio): refine credential gallery and compact index
- 281125d feat(portfolio): establish editorial visual hierarchy
- 27f1fe0 feat(portfolio): establish verified content and static foundation
- 5de2da3 feat(portfolio): add responsive layout and accessible credentials
- 6f582b3 chore(portfolio): verify production build and document maintenance
- 9c75da3 Len's Toolkit init

## Phase 3 verification and delivery

- Multi-breakpoint visual QA verified on local production preview (`http://127.0.0.1:4173/`):
  - 320x640: first project title top = 693.73px (<= 740px), credentials height = 3408px, no horizontal scroll.
  - 390x844: first project title top = 608.09px (<= 740px), credentials height = 3026px (<= 4200px), no horizontal scroll.
  - 768x1024: first project title top = 555.56px, credentials height = 2323px, no horizontal scroll.
  - 1024x768: first project title top = 571.56px, credentials height = 2359px, no horizontal scroll.
  - 1440x900: first project title top = 571.56px (visibly begun in 900px opening view), credentials height = 2403px, no horizontal scroll.
- Accessibility & Fallbacks:
  - 200% text zoom (32px computed body font): no text clipping, no horizontal page overflow (`scrollWidth: 1239` <= `innerWidth: 1254`).
  - No-JS fallback: carousel gracefully omitted (`display: none`), all 16 credentials rendered cleanly in canonical semantic text index with HTTP 200 document links.
  - Focus indicators: visible focus rings present on all interactive controls (`outline: 2px solid var(--color-focus)`).
- Performance budget:
  - Transferred bundle: HTML 34.8 kB (gzip: 5.9 kB), CSS 15.5 kB (gzip: 2.9 kB), JS 6.1 kB (gzip: 2.5 kB). Total transferred gzip: ~11.2 kB (< 200 KB budget).
- Test suite:
  - 12 of 12 tests passing in `npm test`.
- Screenshots preserved in `docs/evidence/screenshots/`:
  - `final-compact-320x640.png`
  - `final-mobile-390x844.png`
  - `final-tablet-768x1024.png`
  - `final-desktop-1024x768.png`
  - `final-desktop-1440x900.png`
  - `final-no-js-390x844.png`

## Recent enhancements (2026-09-06)

- Added Warang project showcase logo (`/assets/images/project-warang.webp` and `Warang.png`):
  - Replaced text monogram fallback stage in Build 2 with custom brand identity stage.
  - Optimized 22 KB WebP asset with brand background (`#f2a41a`) and uncropped `contain` fit.
  - Verified crisp rendering across mobile and desktop.
- Added profile portrait (`/assets/images/idpic.jpg`) to intro/title section:
  - Mobile: compact 72px avatar aligned with H1/role header.
  - Desktop: 180px editorial portrait cleanly integrated into editorial intro grid.
  - Mobile first project title top measured at 650.59px (<= 740px budget maintained).
  - Desktop first project title top measured at 567.56px (well within 900px viewport).
- Added formal Privacy Policy to site footer:
  - Explicit disclosure confirming no cookies, no trackers, and no personal data collection on this static portfolio.
  - Responsive footer metadata layout with back-to-top navigation.
- All 12 automated unit, content-integrity, preview, and response tests passing.
- Visual evidence preserved in `docs/evidence/screenshots/`:
  - `warang-mobile.png`
  - `warang-desktop.png`
  - `portrait-mobile-390x844.png`
  - `portrait-desktop-1440x900.png`
  - `footer-mobile.png`
  - `footer-desktop.png`

## Limitations & handoff notes

- Human 10-second comprehension testing (REQ-015) remains Pending until physical human participants are administered the test per the protocol in README.md.
- Physical device testing on real hardware is handled by Len; browser emulation measurements establish the verified local behavior.
- Historical preview addresses below refer to the September 6 session; the SEO production preview is http://127.0.0.1:4189/.
- In accordance with safety policies, changes have not been pushed to remote and no unrequested deployment was executed.

## Current work - Blog post "My First Hackathon"

Branch `feat/blog-first-hackathon` adds Part 2 of "Looking Back on 2026" at /blog/my-first-hackathon/.
Len's text is verbatim.
Two images: tabang-product.webp (product slide, header bar cropped) and tabang-finalist.webp (KomsaiHack finalist card).
Part 1's "Next" line now links to Part 2 (same words).
Sitemap, tests/pages.js, production-preview phrases and vite.config.js are updated; 31 of 31 tests pass.
Not live until Len approves.
