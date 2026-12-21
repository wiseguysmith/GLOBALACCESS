# Institutional platform and event update

## Public offer and architecture
- Existing Next.js routes, components, imagery, premium typography, logo, navy/gold palette, responsive behavior, and motion are retained.
- Homepage: exact GLOBAL positioning; flagship San Antonio event below hero; four objectives; five initiatives; active Latin America/Africa and Southeast Asia expansion; strategic partnerships and visitor pathways.
- Public offer source: src/config/event-offers.ts. USD cents: solo 400000, solo + hospitality 500000, team 800000, per-golfer hospitality 100000, Basic Summit 49900, annual GCN 120000. Team totals: 800000/900000/1000000 for 0/1/2 upgrades. Every golf entrant receives Summit admission.
- Hospitality availability is separate from the 40-team/80-golfer capacity. The illustrative selector saves nothing and creates no hold, application, order, payment, or inventory record.
- GCN is a 12-month professional relationship network with four summits beginning with San Antonio; private rooms, discussions, VIP networking, introductions, matchmaking, and ongoing community. Golf/hospitality are separate. No investment or capital outcomes promised.
- New /partnerships page distinguishes ecosystem collaboration from event sponsorship. Inquiry pages add speaker, media, exhibitor, and affiliate routes; Finance Street is explicitly planned.
- GDA adds tokenization and real-estate-backed credit development verticals while retaining readiness and regulated-activity notices. GSA updates Africa to active without project/country disclosures.

## Friendly Sky configuration required
The existing events.globalaccess.live white-label site has now been verified through its public pages. The Basic Summit Pass ($499) and Twosome Package ($4,000 per person / two golfers) have verified default package-group links. Visitors are instructed which named package to select; no unsupported product-level deep links are invented. Solo $4,000, solo hospitality, per-golfer team hospitality, and GCN membership still require provider alignment. Environment overrides are supported:
- FRIENDLY_SKY_SOLO_URL
- FRIENDLY_SKY_SOLO_HOSPITALITY_URL
- FRIENDLY_SKY_TEAM_URL
- FRIENDLY_SKY_SUMMIT_URL
- FRIENDLY_SKY_MEMBERSHIP_URL

The team destination must allow separate hospitality selections for each golfer. Confirm provider ownership, products, inclusions, qualification instructions, availability handling, and approved terms before configuring. No keys are needed in public links. This implementation uses normal outbound navigation to the verified white-label pathway; no iframe, new checkout, or CSP relaxation is introduced. If embedded delivery under a specific GLOBAL subdomain is required, supply the verified hostname/provider instructions first.

For remaining unconnected products, pages clearly state online registration is unavailable and offer email inquiry to the repository's existing public contact (siteConfig.contactEmail). An email inquiry does not reserve admission. Existing inquiry forms appear only when their verified delivery infrastructure is configured. Partnership email drafts request the suggested identity, professional, organization, country, interest, and objectives fields.

## Retired website transaction flow
- /api/event/pay, /api/event/teams, and /api/applications refuse new independent ticketing/application creation.
- /api/event/leads refuses golf/Summit participant applications even when legacy service credentials exist.
- Admin participant approval is disabled; environment settings cannot reopen the old checkout.
- Old payment URLs show provider guidance. The local payment/refund simulator is retired.
- Historical database records, original monetary obligations, and webhook reconciliation remain intact. They are not the current price catalogue. No destructive database migration is included.
- Obsolete payment/admission-invitation emails are suppressed; historical reconciliation and payment-status support remain available.

## Deferred or approval-dependent
- Remaining Friendly Sky product URLs after package alignment, and provider launch/payment-processing confirmation.
- Hospitality allocation, accommodation dates/terms, availability source, and fulfillment details.
- Final Summit venue, tournament format, handicaps, scoring, and official rules.
- Final cancellation/refund/transfer terms; no invented review SLA or split-payment deadline.
- Future summit dates and destinations, confirmed speakers/exhibitors/partners, media guests, outlets, broadcasts, and distribution.
- Customized partnership deliverables/pricing and affiliate contract terms.
- Charitable amount/rules stay behind the existing funding/approval gate; no award structure is changed.
- No spectator pass, leadership profiles, confidential projects, or Forum redesign.

## Validation
Record final test/build and responsive review results in the delivery summary. No live test lead, application, payment, or external message is submitted as part of verification.

## Current purchase links and Summit pricing

The owner approved the golf package-group URL for all three golf cards and the Summit package-group URL for the Basic Summit Pass. After reviewing Friendly Sky, the approved Summit price is USD 499 for one day (February 4 or 5) and USD 800 for both days. This supersedes the earlier two-day USD 499 instruction. See FRIENDLY_SKY_CONNECTION.md for current routing, provider pricing differences, and verification limits.

## Current golf package alignment

The owner requested the golf prices and inclusions match the live Friendly Sky listing. Current packages are Twosome (USD 4,000 per person / USD 8,000 for two), Twosome Stay (USD 5,000 per person / USD 10,000 for two), Individual Golfer (USD 5,000), and Celebrity Pairing (USD 10,000). Each package includes its listed accommodation, food and beverage, awards dinner, two-day Summit access, and closing event; night putting is listed for the two team packages. Twosome Stay uses the explicitly listed shared-room arrangements. This supersedes the old USD 4,000 solo and optional USD 1,000 per-golfer hospitality model. The old calculator and duplicate solo hospitality card are removed. GCN now has the owner-provided Friendly Sky membership destination; see FRIENDLY_SKY_CONNECTION.md.
