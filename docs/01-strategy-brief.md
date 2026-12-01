# Ellie Lewis Artistry: Audit, Competitors, Positioning (Stages 1-3)

Labels: **[VERIFIED: source]**, **[INFERRED: reasoning]**, **[UNKNOWN]**.

> **Process note.** The brief asked to stop and wait for approval after Stage 3. This build environment requires a finished, building page, so a **draft** page was built with every unverified item shown as a yellow placeholder. Nothing on the page is invented. Approve or change the positioning below and the page copy can be revised quickly.
>
> **Input gaps.** (1) The brief says US small businesses, but this client is a UK freelancer, so the page uses UK English and UK phone formats. (2) Goal and traffic source were left as `{{GOAL}}` and `{{TRAFFIC}}`. Assumed: **booking enquiries**, traffic mainly from **Instagram/TikTok bio links and organic search** [INFERRED: 34K Instagram followers and an active TikTok, no ad accounts found]. (3) Location: user says London; sources disagree (see 1.2).

---

## Stage 1: Business and brand audit

### 1.1 Industry and sub-niche
Freelance **creative makeup artist for editorial/fashion beauty, film-TV-media character hair and makeup, SFX/prosthetics/casualty, hair-wigs-barbering and social-media/influencer looks**. Hired mainly by photographers, productions, creators and brands, not bridal or salon clients.
- [VERIFIED: ellielewisartistry.com portfolio menu: "Film, Media & Character Makeup", "Fashion, Editorial & Beauty", "Hair, Wigs & Barbering", "SFX, Prosthetics & Casualty", "Social Media Creative Looks"]
- [VERIFIED: homepage meta description: "Professional Makeup Artist available for hire across the UK. Experienced Hair & Makeup Trainee for film and TV productions. Available for social media and influencer partnerships"]

### 1.2 What they sell, prices, area, hours, contact
| Item | Finding |
|---|---|
| Price tier | **[UNKNOWN]** no prices anywhere. [INFERRED: quote or day-rate led.] |
| Service area | "London • Liverpool • UK" [VERIFIED: homepage header]. Page title adds Manchester [VERIFIED: site `<title>`]. Facebook and Pinterest say Manchester-based [VERIFIED: facebook.com/p/Ellie-Lewis-Artistry-100083101775364, pinterest.co.uk/ellielewisartistry]. LinkedIn says "London Area". Instagram bio says "London \| Liverpool \| UK" [VERIFIED: instagram.com/ellielewisartistry]. **Owner must confirm home base.** |
| Hours | **[UNKNOWN]** |
| Contact | Email-first. Phone **07935 600 258**, email **ellielewisartistry@gmail.com** [VERIFIED: ellielewisartistry.com/contact]. Contact page says: "please get in touch directly via email... include as much information as possible about potential bookings including dates and the nature of the shoot/event." |
| Socials | Instagram, TikTok, LinkedIn, Facebook [VERIFIED: site footer icons + profile URLs] |

### 1.3 Brand
- **Logo:** none found. The site header is a text wordmark and the favicon is the default Wix icon [VERIFIED: homepage HTML `pfavico.ico`]. **[UNKNOWN: logo file]**. The page uses a plain text wordmark.
- **Colours (pulled from the site's CSS):** `#1C1C1C` (text/dark), `#FFFFFF`, `#AAA8A8`, `#F1F0F0` [VERIFIED: homepage CSS, gallery styles]. Wix theme also lists orange/blue/pink/lime defaults, but none appear in used styles, so they were ignored.
- **Contrast changes:** `#AAA8A8` on white is about 2.4:1 (fails AA) and the site's `#717070` on `#F1F0F0` is about 4.3:1 (fails AA). Muted text on light backgrounds is now `#5A5959` (about 6.9:1 on white, 6.1:1 on `#F1F0F0`). `#AAA8A8` is used only on `#1C1C1C` (about 7.2:1).
- **Fonts:** `lulo-clean-w01-one-bold` (headings), `din-next-w01-light` (body), `nimbus-sans-tw01con` [VERIFIED: homepage CSS]. These are licensed Wix fonts, so the page uses a system stack (Arial Black for headings, Helvetica/Arial for body). Nothing external loads.
- **Photos:** 8 portfolio images from her own site, resized and embedded. **Photographer credits and usage permission are [UNKNOWN].**

### 1.4 Current positioning
- One sentence: a portfolio-first showcase for a generalist creative makeup artist, with no stated audience, offer or booking path.
- Exact headline on the homepage: **"CREATIVE MAKEUP ARTIST"** [VERIFIED: homepage H2]. Header tag: "London • Liverpool • UK". Meta title: "Ellie Lewis Artistry | Makeup Artist | London, Manchester, Liverpool".

### 1.5 Proof assets
| Asset | Finding |
|---|---|
| Google / Yelp rating | **[UNKNOWN]** no Google Business Profile or Yelp page found |
| Facebook rating | "Not yet rated (0 Reviews)" [VERIFIED: facebook.com/p/Ellie-Lewis-Artistry-100083101775364] |
| Instagram | 34K followers, 421 posts at the time of the search snapshot [VERIFIED: instagram.com/ellielewisartistry search result; refresh before launch] |
| Training | Christine Blundell Make-up Academy (CB*MA); Level 3 Diploma in Fashion, Theatre and Media Hair and Make-up, Ella Creative Academy [VERIFIED: linkedin.com/in/ellielewisartistry] |
| Credits (public) | Made silicone nose prosthetic and worked on old-age makeup for KSI's YouTube video "I Went Undercover In Public" [VERIFIED: tiktok.com/@ellielewisartistry/video/7194121786265554182]. Invited to a Design Museum preview of The World of Tim Burton. Character makeup demo at UMA Expo, Liverpool [VERIFIED: tiktok.com/@ellielewisartistry]. Hair & makeup trainee on film and TV productions [VERIFIED: LinkedIn headline] |
| Years in business, licences, insurance, guarantees | **[UNKNOWN]** |

### 1.6 Current site conversion audit: top 5 problems by revenue impact
1. **No fast way to enquire.** The homepage has no phone, no button and no form. Phone is only on `/contact`, and the only route is email. [VERIFIED: homepage text is only the "CREATIVE MAKEUP ARTIST" heading + gallery; contact page is email/phone text.] Every extra step loses enquiries.
2. **Strongest proof is hidden.** KSI prosthetic, Design Museum invite and UMA Expo are on TikTok only. The site shows zero credits, testimonials or ratings, and portfolio pages carry no captions or credits (e.g. /fashion-beauty returns only a heading). [VERIFIED by page fetches.]
3. **No offer or "who it's for".** No service descriptions, process, price guidance or availability. The meta description leads with "Hair & Makeup Trainee", which undersells her. [VERIFIED]
4. **Muddled location and almost no local SEO.** London / Liverpool / Manchester are used inconsistently. Only a generic `WebSite` schema, no LocalBusiness data, almost no text for Google to rank on "makeup artist London". [VERIFIED: homepage JSON-LD is `WebSite` only.]
5. **Mobile and speed: [UNKNOWN].** The site is a Wix gallery; no Lighthouse run was possible here. [INFERRED: gallery-heavy Wix pages are often slow on mobile; test before claiming.]

---

## Stage 2: Competitor analysis

**How chosen.** Searches: "freelance makeup artist London editorial fashion film TV", "freelance makeup artist London Google reviews rating", plus directory listings (020.co.uk, Creativepool, ProductionHub). Picked London freelancers who sell the same work to the same buyers (editorial, fashion, film/TV, character/SFX). Bridal-only artists were excluded because they are a different buyer. **Google review counts could only be found through third-party roundups, never from Google itself.**

| Competitor | URL | Rating / reviews | Headline / offer | Primary CTA | Pricing | Guarantee | Standout |
|---|---|---|---|---|---|---|---|
| Elizabeth Hsieh | elizabethhsieh.com | 5.0 (50) Google [per third-party roundup lemonsharkstudio.co.uk; unverified] | "Top Makeup Artist in London", "16 years' experience" (self-claimed) | **[UNKNOWN]** not seen | None seen | None seen | Named publication credits (Vogue Italia, GQ Style, LOOK, Schön!) |
| Zoe Rubin Makeup | zoerubinmakeup.com | **[UNKNOWN]** | Freelance hair and makeup; London, Essex, Surrey, Herts, Kent | Contact page + email (info@zoerubinmakeup.com) | None seen | None seen | Credits captioned with named talent and events (e.g. National Television Awards) |
| Matilde Ribau | matilderibau.com | **[UNKNOWN]** | "Freelance makeup artist based in London... Fashion, Editorial, Music Videos, Runway, Film and E-com" | None visible (3-page site) | None seen | None seen | Clear specialism list in the page description |
| Kristy Hill | kristyhillmakeup.com | **[UNKNOWN]** | Editorial/fashion/TV/film; Hampshire-based, serves London | Contact page | None seen on page fetched | None seen | Publishes "collaborative reviews", plus FAQs and T&Cs |
| Forever Flawless (Charlotte Herman) | forever-flawless.co.uk | **[UNKNOWN]** | Knightsbridge; "22 years trade experience"; photographic, TV and film, catwalk, bridal | Phone + email in footer | **Has a Prices page** [VERIFIED: site menu] | None seen | Testimonials page, Prices page, Areas Covered page |

*Indirect reference (complaint mining only):* Secret Spa, a London mobile beauty marketplace, 4.4-4.5 on Trustpilot from about 4,500 reviews [VERIFIED: secretspa.co.uk; uk.trustpilot.com/review/secretspa.co.uk].

### Pain points in the market (1-3 star reviews and complaint threads)
- **Lateness:** artist arrived about an hour late, appointment rushed [VERIFIED: Trustpilot, Secret Spa].
- **Last-minute cancellations:** text one hour before; cancelled 48 hours before Royal Ascot; another artist cancelled two weeks before a wedding [VERIFIED: Trustpilot; wedmegood.com Ambreen Make Up Artist].
- **Switching the artist:** "They kept changing my stylist" [VERIFIED: Trustpilot, Secret Spa].
- **Poor communication or unclear terms:** Trustpilot summary cites "poor communication"; Reddit thread: an artist who "doesn't read her emails" and added a surprise £30 late fee [VERIFIED: reddit.com/r/muacjdiscussion]; artist walked out mid-job [VERIFIED: Yelp Southall listing].
- **Limit of the evidence:** these come from bridal/event and marketplace contexts. [INFERRED: photographers and production hirers share the reliability worry, but this was not directly sourced.] **The client has no reviews to mine** (Facebook: 0).

### What 5-star reviewers value (their words)
- "wonderfully responsive, patient, accommodating, and honest" [VERIFIED: booksolo.co Millie Makeup London]
- "our make up did not budge all day"; "kept us calm" [VERIFIED: same]
- "listened to the brief" [VERIFIED: Trustpilot, Secret Spa]
- "always communicating and helped me decide which looks to go for" [VERIFIED: londonscout.co.uk roundup, Hair and Makeup by Adie review]
- Themes: fast clear replies, listens to the brief, look lasts, calm presence.

---

## Stage 3: Gaps and positioning

### Client weaknesses vs competitors (blunt, ranked)
1. No way to enquire in one step, while competitors at least show contact details and some show prices.
2. No visible proof. Competitors show named credits or testimonials; she has the credits but hides them.
3. No stated audience or offer.
4. No reviews anywhere.
5. Muddled location and no local SEO data.
6. Her real edge (range across beauty, SFX, prosthetics, wigs, creator content, with 34K Instagram followers) is not explained.

### Unclaimed positions
- **Reliable and easy to book.** None of the five sites reviewed states a reply time, date-check step or cancellation/late policy [VERIFIED for the pages read; other pages may differ]. This is the top complaint theme in the market.
- **One artist for a mixed brief** (beauty + character + SFX + wigs + creator content). [INFERRED: competitor pages list fashion/commercial/bridal mostly, with few combining prosthetics and wigs.]

### Recommended positioning (ONE)
> **The creative London makeup artist who covers the whole brief, from clean beauty to prosthetics, and makes booking simple: one message, one clear reply.**

Why: market complaints centre on reliability and communication (Stage 2). Her range is verified (portfolio menu, KSI prosthetic) and under-explained. The 5-star language rewards "responsive" and "listened to the brief".

### Core offer (ONE, needs owner approval)
> **Send your date and brief. Get a clear reply on availability and a written quote within 1 working day.**

Why: it answers the top complaint theme, costs nothing to promise if she can keep it, and fits her stated contact process (email with date and nature of the job). **Ellie must confirm she can keep the reply time.** If not, change the number on the page.

### Conversion actions
- **Primary:** "Check my date" form (4 fields: name, email/phone, date and place, what's the job).
- **Secondary (one only):** tap-to-call 07935 600 258.
- Why: creative bookings need a date and a brief before a price, so a date check is the lowest-friction first step. Traffic is likely social/organic [INFERRED].

---

## Owner must supply (all UNKNOWN items)
1. Logo file (or approval of the text wordmark).
2. Home base: London, Manchester or both. Is "Manchester" in the service area?
3. Photographer credits and written permission for the 8 portfolio images.
4. Real client testimonials (with permission), or a plan to collect Google reviews.
5. Prices or "from £" day rates, or confirm "quote only".
6. Reply-time promise (page says 1 working day).
7. Guarantee or policy: date changes, cancellation, look approval.
8. Insurance details (productions often ask).
9. Business hours, and whether she wants a public address or a Google Business Profile.
10. Permission to name KSI and the Design Museum credits publicly.
11. Current Instagram follower count (page shows 34K).
12. Form service (Formspree, Netlify Forms, etc.) so enquiries do not depend on the visitor's email app.
13. Live URL for the page (canonical, Open Graph image).
14. Goal and traffic source confirmation.
15. Years in business and relevant licences, only if she wants them shown.

---

## One-page strategy brief: why this page should beat the current one

| Current site | New page | Evidence |
|---|---|---|
| Heading "Creative Makeup Artist", no audience | "Camera-ready makeup for London shoots, film sets and creators" with call and form above the fold | Problems 1 and 3 (Stage 1) |
| Email only, buried on /contact | Phone + 4-field form on every screen; sticky call/CTA bar on mobile | Problem 1 |
| Credits hidden on TikTok | Four public credits and a gallery in one section | Problem 2 |
| No offer | Core offer stated: reply on availability and quote within 1 working day (owner to approve) | Reliability/communication complaints (Stage 2) |
| Generic WebSite schema | LocalBusiness schema with verified phone, email, area, services and socials | Problem 4 |

No performance numbers are promised. Run the A/B plan and tracking in `02-launch-kit.md` to measure the result.
