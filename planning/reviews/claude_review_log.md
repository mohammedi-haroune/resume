# Claude Review Implementation Log

Tracks every item from `claude_review.md`. Ordered by section/severity.

---

## Section 1 — Cross-locale factual consistency

### [High] Section 1 — BigMama Health Monitoring end date drift (Jun vs Jul 2019)
**File(s):** `site/locales/en.mjs`, `site/locales/fr.mjs`, `site/locales/ar.mjs`
**Change:** Updated BigMama Health Monitoring end date from Jul 2019 to Jun 2019 in all three site locales (EN, FR, AR), aligning with the PDF source and eliminating the one-month overlap with the next role. PDFs were already correct.
**Status:** ✅ Done

---

### [High] Section 1 — Database skills drift: Django (site) vs FastAPI (PDF)
**File(s):** `site/locales/en.mjs`, `site/locales/fr.mjs`, `site/locales/ar.mjs`
**Change:** Replaced Django with FastAPI in the "Databases & APIs" skills tags in all three site locales, aligning with the PDF sources (which already had FastAPI).
**Status:** ✅ Done

---

### [High] Section 1 — HomeLab project stack drift (site vs PDF)
**File(s):** `site/locales/en.mjs`, `site/locales/fr.mjs`, `site/locales/ar.mjs`
**Change:** Updated HomeLab project stack in all three site locales from Proxmox/Ansible/Python/Linux to Proxmox/TrueNAS/Nginx/VPN, aligning with the PDF sources.
**Status:** ✅ Done

---

### [Medium] Section 1 — FR PDF Languages subsection commented out
**File(s):** `cv/resume_fr.tex`
**Change:** Uncommented the Languages subsection (Python · Scala/Akka · SQL · Java · Shell) that was commented out, restoring the category that exists in the EN PDF and all three site locales.
**Status:** ✅ Done

---

### [Medium] Section 1 — Skills Languages set differs site vs PDF (Java absent from site)
**File(s):** `site/locales/en.mjs`, `site/locales/fr.mjs`, `site/locales/ar.mjs`
**Change:** Removed Java from `cv/resume_en.tex:117` and `cv/resume_fr.tex:124`. Both PDFs now list Python · Scala/Akka · SQL · Shell, matching the site locales.
**Status:** ✅ Done

---

### [Low] Section 1 — BigMama MLOps end / Jan vs Apr in AR
**File(s):** `site/locales/ar.mjs:180`
**Change:** No bug found; reviewer confirmed dates and month names are correct.
**Status:** ⏭ Skipped — confirmed no bug by reviewer

---

## Section 2 — Translation quality (FR)

### [Low] Section 2 — "construire from scratch" → "construire de zéro"
**File(s):** `site/locales/fr.mjs:96`
**Change:** Replaced the English idiom "from scratch" with the native French equivalent "de zéro" in the About paragraph.
**Status:** ✅ Done

---

### [Nit] Section 2 — "fort de plus de 7 ans"
**File(s):** `site/locales/fr.mjs:79`
**Change:** Replaced "fort de plus de" with "avec plus de" in `site/locales/fr.mjs:79` for more natural modern French.
**Status:** ✅ Done

---

### [Nit] Section 2 — Month abbreviations
**File(s):** `site/locales/fr.mjs`, `cv/resume_fr.tex`
**Change:** Confirmed correct by reviewer.
**Status:** ⏭ Skipped — confirmed correct by reviewer

---

### [Low] Section 2 — One-page risk in FR PDF Engie bullet 4
**File(s):** `cv/resume_fr.tex:54`
**Change:** No defect today; reviewer flagged as a future print-check concern.
**Status:** ⏭ Skipped — no defect; flagged for future print check only

---

### [Nit] Section 2 — "MEP"/"RUN" without expansion
**File(s):** `cv/resume_fr.tex:54`, `site/locales/fr.mjs:130`
**Change:** Confirmed as correct French recruiter idioms by reviewer.
**Status:** ⏭ Skipped — confirmed correct by reviewer

---

## Section 3 — Translation quality (AR)

### [Medium] Section 3 — Register inconsistency: contactLabel plural → singular
**File(s):** `site/locales/ar.mjs:78`
**Change:** Changed `contactLabel` from `"تواصلوا معي عبر"` (plural/formal) to `"تواصل معي عبر"` (singular), matching `ctaSecondary: "تواصل معي"` on the same hero section.
**Status:** ✅ Done

---

### [Medium] Section 3 — "بمقاييس كبيرة" → "على نطاق واسع" (3 occurrences)
**File(s):** `site/locales/ar.mjs` (meta description, about paragraph, Engie bullet)
**Change:** Replaced all three occurrences of the literal calque `بمقاييس كبيرة` with the idiomatic Arabic phrase `على نطاق واسع` for "large-scale".
**Status:** ✅ Done

---

### [Low] Section 3 — "قائمة حالياً" → "جارية"
**File(s):** `site/locales/ar.mjs:296`
**Change:** Replaced `قائمة حالياً` with the more natural `جارية` for the ongoing PhD degreeNote.
**Status:** ✅ Done

---

### [Low] Section 3 — "لحظي" → "في الوقت الفعلي" (2 occurrences)
**File(s):** `site/locales/ar.mjs` (Quadratic bullet, BigMama Health bullet)
**Change:** Replaced `لحظي` with the standard MENA tech term `في الوقت الفعلي` for "real-time" in both the Quadratic pipeline description and the BigMama Health Monitoring platform description.
**Status:** ✅ Done

---

### [Nit] Section 3 — Western Arabic numerals / MENA months / Arabic comma / arrows / English tech vocabulary
**File(s):** `site/locales/ar.mjs`
**Change:** All confirmed correct by reviewer.
**Status:** ⏭ Skipped — confirmed correct by reviewer (multiple nits)

---

### [Low] Section 3 — Mixed-direction parenthesis around English tokens
**File(s):** `site/locales/ar.mjs:188-190, 211-213`
**Change:** Reviewer flagged as a possible Firefox rendering issue; no code defect identified. Needs visual browser check on live `/ar/` page.
**Status:** ⏭ Skipped — reviewer flagged as question for visual check, not a code defect

---

## Section 4 — Positioning discipline

### [Medium] Section 4 — "MLOps" as Skills subsection header in PDFs
**File(s):** `cv/resume_en.tex`, `cv/resume_fr.tex`
**Change:** Removed the `MLOps:` subsection label and its contents (MLflow · Seldon Core · Jupyter) from the Skills column in both PDFs. MLflow and Seldon Core are already named in the BigMama MLOps experience bullets; removing the standalone Skills section prevents MLOps from appearing as a top-level category alongside Data Engineering and Cloud.
**Status:** ✅ Done

---

### [Low] Section 4 — MLOps in contact sub-copy (en/fr/ar)
**File(s):** `site/locales/en.mjs`, `site/locales/fr.mjs`, `site/locales/ar.mjs`
**Change:** Removed MLOps from the contact section sub-copy in all three locales. EN: "…data architecture, MLOps, or distributed systems" → "…data architecture or distributed systems". FR and AR updated consistently.
**Status:** ✅ Done

---

## Section 5 — RTL / CSS correctness

### [Nit] Section 5 — Horizontal logical properties
**File(s):** `site/css/styles.css`
**Change:** Confirmed all use logical equivalents by reviewer.
**Status:** ⏭ Skipped — confirmed correct by reviewer

---

### [Low] Section 5 — transform-origin: left override
**File(s):** `site/css/styles.css:787-792`
**Change:** Reviewer noted modern browsers support logical keywords for transform-origin; override could be simplified in future. Not a defect.
**Status:** ⏭ Skipped — not a defect; flagged as future cleanup

---

### [Low] Section 5 — .scroll-label sideways-rl Arabic rendering risk
**File(s):** `site/css/styles.css:544`
**Change:** Existing `TODO(ar)` comment already flags this. Needs visual check on live AR page.
**Status:** ⏭ Skipped — flagged for visual check, no code defect

---

### [Nit] Section 5 — Mobile menu transform, tl-bullets content, tl-dot transform, justify-content flex-start
**File(s):** `site/css/styles.css`
**Change:** All confirmed correct by reviewer.
**Status:** ⏭ Skipped — confirmed correct by reviewer (multiple nits)

---

## Section 6 — Build + template correctness

### [Medium] Section 6 — Hardcoded aria-label="Email" in contact section
**File(s):** `site/template.mjs:391`
**Change:** Replaced the hardcoded English `aria-label="Email"` with the localized `aria-label="${t.hero.socials.email}"`, consistent with how every other `aria-label` in the template uses a locale string.
**Status:** ✅ Done

---

### [Medium] Section 6 — aria-label used as both title and tooltip text
**File(s):** `site/template.mjs:197-231`
**Change:** Reviewer confirmed no defect; locale values are intentional.
**Status:** ⏭ Skipped — confirmed no defect by reviewer

---

### [Low] Section 6 — No og:image / twitter:image
**File(s):** `site/template.mjs:80-83`
**Change:** Created `site/public/og-banner.png` (1200×630, generated from SVG matching the site's design tokens). Added `og:image`, `og:image:width/height/alt` to the OG block and `twitter:image`, `twitter:image:alt` to the Twitter block in `site/template.mjs`. Upgraded `twitter:card` from `summary` to `summary_large_image`. Banner is served at `https://haroune.me/og-banner.png` (absolute URL, locale-independent).
**Status:** ✅ Done

---

### [Low] Section 6 — JSON-LD jobTitle concatenation
**File(s):** `site/template.mjs:112`
**Change:** Reviewer confirmed no bug.
**Status:** ⏭ Skipped — confirmed no bug by reviewer

---

### [Low] Section 6 — Locale strings in HTML attributes without escaping
**File(s):** `site/template.mjs:57-83`
**Change:** Reviewer flagged as a risk for future translators but not a current defect. Comment at file top documents the trade-off.
**Status:** ⏭ Skipped — flagged only; no current defect

---

### [Nit] Section 6 — AR cvFile reuses EN PDF (double-copy in build)
**File(s):** `build.mjs:149-157`, `site/locales/ar.mjs:46`
**Change:** Reviewer confirmed harmless.
**Status:** ⏭ Skipped — confirmed harmless by reviewer

---

### [Nit] Section 6 — Hreflang / x-default / canonical / sitemap
**File(s):** `build.mjs`, `site/template.mjs`
**Change:** All verified correct by reviewer.
**Status:** ⏭ Skipped — confirmed correct by reviewer

---

## Section 7 — JS (main.js)

### [Medium] Section 7 — prefers-reduced-motion only gates packet spawning, not RAF loop
**File(s):** `site/js/main.js:135`
**Change:** Wrapped the recursive `requestAnimationFrame(draw)` call in a `if (!reducedMotion)` guard so users with reduced-motion preference get a single static frame rather than continuous node movement.
**Status:** ✅ Done

---

### [Medium] Section 7 — Education section scroll-spy UX gap
**File(s):** `site/js/main.js:144-165`
**Change:** Replaced the `querySelectorAll("section[id]")` glob with a derived set of sections filtered to only those with a matching `href="#<id>"` link in the nav, so scrolling into the unlisted Education section no longer unhighlights all nav items.
**Status:** ✅ Done

---

### [Nit] Section 7 — Section ID contract, no locale strings in main.js
**File(s):** `site/js/main.js`, `site/template.mjs`
**Change:** Confirmed correct by reviewer.
**Status:** ⏭ Skipped — confirmed correct by reviewer

---

## Section 8 — LaTeX (PlushCV.cls + resume_*.tex)

### [Medium] Section 8 — Arabic class option scaffold will fail to compile
**File(s):** `cv/PlushCV.cls:137-149`
**Change:** CLAUDE.md documents this as intentional scaffold; reviewer flagged for awareness. No fix needed until AR PDF ships.
**Status:** ⏭ Skipped — documented as scaffold; no fix needed yet

---

### [Low] Section 8 — \runsubsection MakeUppercase + Arabic
**File(s):** `cv/PlushCV.cls:201-207`
**Change:** Reviewer noted this is "not a defect today"; flagged for the AR LaTeX work.
**Status:** ⏭ Skipped — not a defect today; captured for future AR PDF work

---

### [Low] Section 8 — Path resolution depends on `cd cv` in Makefile
**File(s):** `cv/PlushCV.cls:80,86,103`, `Makefile:36`
**Change:** Reviewer confirmed working as intended per existing comments.
**Status:** ⏭ Skipped — working as intended

---

### [Nit] Section 8 — \today language-aware, one-page constraint
**File(s):** `cv/resume_{en,fr}.tex`
**Change:** Confirmed correct by reviewer.
**Status:** ⏭ Skipped — confirmed correct by reviewer

---

## Section 9 — SEO / metadata / accessibility

### [Low] Section 9 — og:locale ar_AR specificity
**File(s):** `site/locales/ar.mjs:45`
**Change:** Reviewer explicitly flagged as a question, not a defect. `ar_AR` is functional per the OG spec; no change made.
**Status:** ⏭ Skipped — reviewer confirmed functional; flagged as question only

---

### [Low] Section 9 — FR meta description at 167 chars (Google truncates at ~155-160)
**File(s):** `site/locales/fr.mjs:21-22`
**Change:** Shortened the FR meta description from ~167 chars to ~143 chars by tightening the closing clause: "au croisement de l'expertise technique et de l'impact business" → "expertise technique et impact business". All key facts preserved.
**Status:** ✅ Done

---

### [Nit] Section 9 — html lang/dir, sitemap, JSON-LD Person schema
**File(s):** `site/template.mjs`, `build.mjs`
**Change:** All confirmed correct by reviewer.
**Status:** ⏭ Skipped — confirmed correct by reviewer

---

## Section 10 — CI / deploy

### [Nit] Section 10 — Workflow correctness
**File(s):** `.github/workflows/pages.yml`
**Change:** All items confirmed correct by reviewer.
**Status:** ⏭ Skipped — confirmed correct by reviewer

---

## Section 11 — Repo hygiene

### [High] Section 11 — README repo layout omits ar.mjs
**File(s):** `README.md:43`
**Change:** Updated `locales/{en,fr}.mjs` to `locales/{en,fr,ar}.mjs` to match the three shipped locales.
**Status:** ✅ Done

---

### [Medium] Section 11 — NOTICE inconsistency: explicit .tex files vs directory-level locales
**File(s):** `NOTICE:24-26`
**Change:** Collapsed `cv/resume_en.tex, cv/resume_fr.tex` to `cv/resume_{en,fr}.tex` and expanded `site/locales/` to `site/locales/{en,fr,ar}.mjs` so both lists are equally explicit and ar.mjs is named.
**Status:** ✅ Done

---

### [Nit] Section 11 — .gitignore covers LaTeX intermediates and dist/
**File(s):** `.gitignore`
**Change:** Confirmed correct by reviewer.
**Status:** ⏭ Skipped — confirmed correct by reviewer

---

### [Low] Section 11 — .gitignore missing .vscode/
**File(s):** `.gitignore`
**Change:** Added `.vscode/` to the editor/OS noise section. Note: `.vscode/settings.json` is already tracked by git (confirmed via `git ls-files`); the gitignore entry prevents future untracked additions but does not retroactively untrack the existing file.
**Status:** ✅ Done

---

### [Low] Section 11 — package.json scripts mirror Makefile only partially
**File(s):** `package.json:7-13`
**Change:** Reviewer confirmed "not a bug, just an asymmetry." No fix needed.
**Status:** ⏭ Skipped — not a bug; asymmetry is acceptable per reviewer
