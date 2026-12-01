# Launch kit: checklist, A/B tests, tracking

The page lives in `src/App.tsx`, `src/content.ts` and `src/components/`. It builds with `npm run build` into one self-contained `dist/index.html` (CSS, JS and images inlined). Every placeholder is a yellow dashed chip or box, created with `<Ph>` / `<PhBlock>` (search the code for `<Ph`).

## 1. Pre-launch checklist (replace or approve each item)

| # | Placeholder / item | Where | Owner action |
|---|---|---|---|
| 1 | "I reply within **1 working day**" | Hero, How it works step 2 | Confirm she can keep it, or change it |
| 2 | Client testimonial 1 and 2 | Work-you-can-check section | Real quotes with name and job, with permission |
| 3 | "Add 'from £' prices" | Services note, FAQ "How much" | Add prices or delete the chip and keep "quote on request" |
| 4 | Guarantee / policy block | Low-risk section | Approve one real promise (date changes, look approval) |
| 5 | Date-change and cancellation policy | FAQ | Write the real policy |
| 6 | Insurance details | FAQ | Add or remove the question |
| 7 | Address (if a Google Business Profile exists) | Final CTA / contact block | Add the exact GBP address, or keep "no public address" |
| 8 | Hours | Final CTA / contact block | Add days and times |
| 9 | Logo | Header (text wordmark now) | Supply the file |
| 10 | Image credits and permissions | Gallery, services, hero | Written OK from photographers, add credits if required |
| 11 | KSI and Design Museum credits | Credits cards | Confirm she is happy to name them |
| 12 | Instagram "34K" | Proof strip | Check the current number |
| 13 | **Form delivery** | `EnquiryForm.tsx` | Currently opens the visitor's email app addressed to ellielewisartistry@gmail.com. Replace with a form service endpoint so leads do not depend on the visitor's email app |
| 14 | Canonical URL and og:image | `index.html` | Add after the live URL is known |
| 15 | Schema: address, hours, rating | `index.html` JSON-LD | Add only real data. Never add ratings without a real source |
| 16 | Home base (London vs Manchester) | Copy, schema `areaServed` | Confirm; remove Manchester from schema if not served |
| 17 | GA4 / GTM ID | Not installed | Add a container, then publish the events in section 3 |
| 18 | Remove all yellow chips | Whole page | Final visual check before launch |

## 2. A/B test plan (ranked by expected impact)

Small-traffic caveat: with a few hundred visits per month only large changes will be detectable. Run each test for at least 4 weeks, one at a time.

1. **Reply-time promise visible vs hidden in the hero.** Hypothesis: the promise answers the top market complaint (slow or unclear replies) and lifts form starts. Metric: form_submit rate. Variant B: remove "I reply within 1 working day".
2. **Form position: bottom of page vs in the hero (desktop) / directly under the hero (mobile).** Hypothesis: removing the scroll to #enquire increases form_start. Metric: form_start and form_submit.
3. **Proof order: credits (KSI, Design Museum, UMA Expo) directly under the hero vs the current Instagram/location strip.** Hypothesis: named credits build trust faster than follower counts for producers and photographers. Metric: scroll to form + form_submit.

## 3. Tracking plan

The page pushes events to `window.dataLayer` (no third-party script is loaded). Add a Google Tag Manager or GA4 container, then map these events.

| Event | Fires when | Parameters | Mark as key event? |
|---|---|---|---|
| `cta_click` | Any "Check my date" button | `location` (hero, services, proof, sticky_bar) | Yes (micro) |
| `call_click` | Any tap on the phone number | `location` (header, hero, final_cta, nap, sticky_bar, form_success) | **Yes** |
| `email_click` | Tap on the email address | `location` | Yes |
| `form_start` | First focus in the form | `form` | No |
| `form_submit` | Form submitted | `form` | **Yes** |
| `generate_lead` | Same moment as form_submit (GA4 standard name) | `form` | Yes |
| `faq_open` | A question is opened | `question` | No |
| `social_click` | Instagram, TikTok, LinkedIn, Facebook, credit links | `location` | No |
| `portfolio_click` | "See the full portfolio" | `location` | No |

Notes:
- Until the form uses a real endpoint (checklist #13), `form_submit` measures intent. Count real leads from the inbox too.
- Use UTM links on bios: `?utm_source=instagram&utm_medium=bio` and `?utm_source=tiktok&utm_medium=bio`.
- Weekly report: visits, call_click, form_submit, enquiries answered, bookings won. Bookings need manual tracking.

**Conversion-rate benchmark (reference only).**
- All-industry median landing page conversion: **6.6%** (Unbounce Conversion Benchmark Report 2024, 41,000+ pages; as summarised at webtonic.io/blog/landing-page-statistics). Reported industry medians range from 3.8% (SaaS) to 12.3% (entertainment); a secondary summary lists 6.1% for commercial and professional services (searchlab.nl/en/statistics/conversion-optimization-statistics-2026, citing Unbounce).
- Unbounce's sample is dedicated campaign pages, so it likely overstates what a portfolio page gets from social bio traffic.
- **ESTIMATE (not sourced):** 2-5% of visitors making a call or enquiry is a realistic planning range for this page. Treat the first 4 weeks as the baseline.
