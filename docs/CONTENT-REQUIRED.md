# BANFF website: sample content to replace before launch

The site is currently filled with **realistic sample content** so every page
looks complete. None of it has been verified. Replace every item below with
BANFF's real details before the site goes live: publishing invented product
specs, company facts or contact details could mislead customers.

In the code, every sample block is marked with a `SAMPLE CONTENT` comment.

## 1. Contact details: `src/data/site.ts`

| Field | Sample value | Notes |
|---|---|---|
| Email | sales@banfftyres.com.au | Uses BANFF's domain; confirm the inbox exists |
| Phone | (03) 5550 4120 | ACMA number reserved for fiction, so it can't reach anyone |
| Address | Melbourne, Victoria | City only, no street address |
| Hours | Mon–Fri 8:00am–5:00pm AEST | |
| Social links | none | Add real URLs to show them in the footer |

Shown in the footer and on the Contact page.

**The contact form does not send email yet.** `src/app/api/contact/route.ts`
only logs enquiries. Connect an email provider and the receiving inbox before launch.

## 2. Product data: `src/data/products.ts`

Real: the names and photos of the 7 models from the original product sheet
(Trail-A/T, Road-H/T, Mud-MT, X-Terrain, Touring L/S, Van-Commercial, Super-Single).

**Entirely sample: 5 extra models added to fill out the ranges:** Urban-SUV,
Sand-Trek, Eco-Drive, Sport-UHP and Drive-HD. Their names, content and specs are
invented. Rename them to real BANFF models, or delete them from
`src/data/products.ts` before launch. They also have no photos yet.

Sample for every model:

- [ ] Summary and overview paragraphs
- [ ] Application split (e.g. "60% on-road, 40% off-road") and vehicle types
- [ ] Key features (4 per model)
- [ ] **Sizes, load indexes and speed ratings.** These are plausible industry sizes, not BANFF's actual size list.
- [ ] **Technical specs: tread depth, construction, sidewall, rim range.**

Any field left empty (`[]`) is hidden on the page, so it's safe to delete
sample data you can't replace yet.

## 3. Homepage: `src/data/home.ts`

- [ ] "About BANFF" intro paragraphs
- [ ] "Why BANFF" headline, description and 4 selling points
      ("Engineered for local roads", "Tested before release",
      "One brand, every vehicle", "Support nationwide")

The stats row (tyre models, ranges, sizes) is counted automatically from the
product data, so it updates when real sizes are added.

## 4. About page: `src/app/about/page.tsx`

- [ ] Brand story: the origin of the BANFF name, the current line-up
- [ ] "BANFF at a glance" facts: **founded 2019**, **20+ years' experience**,
      partner manufacturing, batch quality inspection
- [ ] The four values (Dependability, Honest value, Real support, Always improving)

## 5. Site description: `src/data/site.ts`

- [ ] `description` (used for Google and social sharing) and `footerBlurb`
      describe BANFF as developing tyres "for Australian roads". Confirm the wording.

## 6. Images

Every tyre model now has a studio photo. Prompts for anything still to do are in `docs/IMAGE-PROMPTS.md`.

- [ ] Tread close-ups: only Road-H/T and X-Terrain have one (X-Terrain's is on
      a dark background; a white-background version would match better)
- [ ] Mud-MT and X-Terrain photos without BANFF lettering: improved versions
      were generated but never received as files
- [ ] Hero ute and mud-tyre images are 1408px; upscale 2x for sharper display
- [ ] **AI-generated scenes must be checked or replaced before launch:** the
      warehouse, the workshop (the SUV resembles a Porsche Cayenne) and the
      outback ute (resembles a Ford Ranger). Use real photos where possible.
      Save replacements under new file names so cached copies aren't served.

## 7. Before launch (technical)

- [ ] Connect contact form email delivery (see section 1)
- [ ] Confirm `https://banfftyres.com.au` as the production domain
- [ ] BANFF Wheels: when ready, add wheel products with `kind: "wheel"` in `src/data/products.ts`
