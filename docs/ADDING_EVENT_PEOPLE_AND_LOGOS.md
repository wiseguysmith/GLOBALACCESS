# Adding hosts, speakers, media profiles, and partner logos

## Current public state
The San Antonio event page includes people and partner sections with deliberate announcement states. There are no invented people, organizations, portraits, speaker counts, or sponsor tiers. Navigation links directly to these sections.

Use “Meet your hosts” as the event-facing group. An approved individual’s title may include “Founder”; this does not create a separate corporate leadership directory.

## Content source
Edit `src/content/event-people.ts`. The arrays hold approved public records as they become available. Add only approved public material to this repository; keep private drafts elsewhere.

### Each person
- Unique `id`, `group` (`hosts`, `speakers`, or `media`), approved public name, professional title, optional organization, and participation role.
- `introduction`: short approved introduction for the card.
- `biography`: approved paragraphs, displayed in a keyboard-accessible native biography disclosure. Optional `statement` preserves an emphasized closing statement.
- Optional `session`: only an approved session title; do not invent times or assignments.
- Optional `website`: a valid HTTPS professional-profile URL.
- Optional `headshot`: local `src`, descriptive `alt`, and optional `position` such as `center 30%`.
- Set both `participationConfirmed` and `publicationApproved` to `true` only when ready for public announcement. Either flag being false keeps the record out of the rendered page.

Store approved optimized portraits under `public/images/people/`. Photos are presented without recoloring or retouching, using consistent 4:5 frames and CSS object-fit cropping. Adjust the focal point with `position`; the original photo content remains unchanged. If a confirmed person has no headshot yet, the layout uses their initials, never a stock person or broken image.

### Each organization
- Unique `id`, approved `name`, `group` (`sponsor`, `exhibitor`, or `media`), optional approved description and HTTPS website.
- Optional `logo`: local `src` and meaningful `alt`. Store approved assets under `public/images/partners/`.
- Both `partnershipConfirmed` and `publicationApproved` must be true to appear publicly.

Logos use contain sizing, preserving original proportions and colors. They are grouped by the actual relationship, with no invented sponsorship tier or entitlement. An approved organization without a logo can appear by name. These are event relationships, not implied long-term GLOBAL ecosystem partnerships.

## Review before publication
Confirm spelling, role, organization, bio approval, portrait/logo usage permission, working profile/website link, and the relationship category. Review portraits on desktop and mobile; check focal points and biography disclosures. Publish using the existing branch/build/deploy workflow.

No registration, pricing, calendar, or payment behavior is changed by this layout.

## Maya and Duránd shared speaker feature

Both speaker records use `sharedFeature: "davis"`; the shared introduction lives in `davisSpeakerFeature`. Each record still requires participation confirmation and publication approval. Add Maya's approved individual biography to her `biography` array when received; the coming-soon message automatically becomes an expandable biography. Portraits use equal 4:5 frames while keeping the source images intact. No joint session is advertised until its details are confirmed.
