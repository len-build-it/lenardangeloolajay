# FEAT-004 - Plain portfolio with evidence

Created: 2026-12-17T11:32:05+08:00
Updated: 2026-12-17T12:36:44+08:00
Revision: 5
Status: Len approved the revision 5 layout and motion draft on 2026-12-17 with “okay proceed in implementing it”.

## Scope

Apply a plain layout to Home, AqOne, ASU Developers' Guild, Credentials, and Blog, with a dedicated introduction and work layout on Home.
Keep the existing static HTML pages, shared stylesheet, Vite build, public routes, and contact and resume links.
Use static HTML for the blog index and individual posts.
Retain the AqOne disclosure limits and naming rules from FEAT-002 and FEAT-003.
This revision would replace the visual rules in DESIGN-002 and the exact-copy requirements in FEAT-003 for these pages.

## Reference

Use the short introduction, compact text navigation, and brief project entries on [Andrian Lloyd Maagma's portfolio](https://andrianllmm.dev/) as references for how much information to put on the home page.
Start with Len's name and one sentence about his studies, followed by his main links.
Give AqOne and the Guild a short entry each with Len's role, current status, and a link to the existing project page.
Use a short list for earlier projects and link to Credentials for the full record.
Use Len's existing pages and content for the site structure.

## Requirements

- REQ-001. Use a centered content area with left-aligned text, a white background, dark text, system fonts, and underlined links.
  Use the responsive groups in REQ-007 on Home and in REQ-009 on the other pages.
  Stack sections in normal page flow and allow the navigation to wrap.
  Remove decorative backgrounds, card effects, badges, and custom font loads.
  A reader can use every page at 320 px and 1440 px without horizontal scrolling or JavaScript.
- REQ-002. Use short sentences, active voice, common words, and one main point per sentence.
  Keep official names and technical terms where they identify something precisely.
  Apply the same wording rules to page titles, descriptions, and social previews.
  Use ASD-STE100 as a writing reference. [Official ASD-STE100 FAQ](https://www.asd-ste100.org/faq.html)
- REQ-003. Put the evidence link next to the claim it supports.
  Use a repository to show code, an issuer's record to show a result, and a certificate to show a credential.
  A project page can explain the work in Len's own words.
  Identify self-reported roles, test updates, and filing updates as such when public evidence is unavailable.
  Omit promotional or numeric claims with no usable source where they add little context.
- REQ-004. Separate completed work, current status, and plans with plain headings or labels.
  Describe AqOne as a prototype and the pilot as planned.
  Use dates for confirmed milestones and omit stale plans whose status is unknown.
  Keep public credentials and their documents accessible through the Credentials page.
- REQ-005. Put Len's name and a one-sentence summary of what he does at the top of Home.
  Present each featured project with its name, one sentence about Len's contribution, a short status line, and a descriptive link.
  A visitor can identify what Len studies and what he does on both featured projects from Home without opening another page.
  Keep project background and detailed updates on the existing project pages.
- REQ-006. Add a Blog link to the main navigation on every page and a blog index at `/blog/`.
  List posts by date, newest first, with linked titles and publication dates.
  Each post has its own URL and a link back to the index.
  If there are no posts, show “No posts yet.”
  Publish only writing Len supplies or approves.
  Keep the direct style for the portfolio and allow Len's own voice in blog posts.
- REQ-007. Use [Micah Carroll's homepage](https://micahcarroll.github.io/) as a layout reference for Home.
  Put the name, short bio, and links to Résumé, GitHub, LinkedIn, and Email beside the existing portrait on desktop and stack them on phones.
  Show AqOne and the ASU Developers' Guild side by side on desktop and stack them on phones.
  Keep each featured project's role, status, and notes link visible together.
  Show Project Tabang and Warang as separate compact rows underneath.
- REQ-008. Use Work, Credentials, and Blog as the primary navigation on the five pages, and link the site name to Home.
  Work targets the existing `/#builds` anchor, where visitors can reach both project pages.
  Preserve the existing `/#how-i-build` and `/#contact` targets for incoming links.

## Sample home copy

> I study software engineering at Aklan State University.
>
> I lead software development for AqOne and founded the ASU Developers' Guild.

### AqOne

> AqOne is a prototype for fishers who need to send a distress alert without cell service.
>
> I lead software development on the project.
>
> The team plans a pilot in New Washington, Aklan.

Use an “AqOne project notes” link for the project description and status.
Use an organizer's result or certificate for any award shown next to it.

### Earlier projects

> I built the backend for Project Tabang, a map for community flood reports.
>
> I built Warang, an app that plots photos on a map.

Place the relevant repository link below each description.

## Revision 3 implementation plan

Make one reviewed phase across the existing pages, the blog index, the shared stylesheet, and the Vite page entries.
Map claims to existing public evidence before rewriting the HTML.
Update automated checks tied to the retired copy or styling and preserve route, accessibility, metadata, and privacy coverage.
Run the production build and test suite, inspect every page at phone and desktop widths, and record the results in the handoff before committing.

## Revision 4 implementation plan

Implement REQ-007 and REQ-008 and the Home exception to REQ-001 in one phase using the existing static pages and shared stylesheet.
Update the shared navigation assertions, build the site, and run the full suite against production preview.
Verify the shared navigation and horizontal fit at 320 px and 1440 px, capture Home at both widths, and record the evidence in the handoff before committing.

## Revision 5 - Consistent page design and transitions

- REQ-009. Extend the homepage's left-aligned typography, green links, thin dividers, and shared header to AqOne, ASU Developers' Guild, Credentials, and Blog.
  Use the existing logo or seal beside each project introduction on wider screens and stack it on narrow screens.
  Use responsive grids for the existing project photos and credential entries, and keep article text in a comfortable reading column.
  Keep the Blog index compact while it has no posts.
  Preserve existing copy, evidence links, addresses, headings, and navigation destinations.
- REQ-010. Use a 160 ms opacity crossfade for internal page navigation in browsers that support native cross-document CSS view transitions.
  Use short color transitions for interactive links while preserving immediate keyboard focus indicators.
  Respect `prefers-reduced-motion` by disabling animation and link transitions in that mode.
  Direct page loads and unsupported browsers display the page immediately through standard navigation.
  Keep fragment destinations, scrolling, and browser history native.
  Keep the site usable without JavaScript or new dependencies.

### Revision 5 implementation plan

Share the homepage's existing layout styles and add only the project, credential, and blog styles needed for the new layouts.
Add the motion rules to the shared stylesheet and keep route and disclosure checks in place.
Run the production build and existing suite against preview.
Verify all five pages at 320 px and 1440 px, capture the changed pages, and check internal navigation, back navigation, keyboard focus, and reduced motion in the browser.
Record the evidence and commit the reviewed phase.
