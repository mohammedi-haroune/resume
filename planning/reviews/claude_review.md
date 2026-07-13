# 1. Cross-locale factual consistency

**[High] BigMama Health Monitoring end date drifts between site and PDF** — `site/locales/{en,fr,ar}.mjs` vs `cv/resume_{en,fr}.tex`
All three site locales give the Health Monitoring role as ending in **Jul 2019** (`en.mjs:172` "Sep 2017 — Jul 2019", `fr.mjs:185` "Sept. 2017 — Juil. 2019", `ar.mjs:201` "سبتمبر 2017 — يوليو 2019"). Both PDFs give it as ending **Jun 2019** (`resume_en.tex:83` "Sep 2017 -- Jun 2019", `resume_fr.tex:90` "Sept.\ 2017 -- Juin 2019"). The PDF version is the only one internally consistent — the next role (MLOps Senior) starts Jul 2019, so the site creates a one-month overlap of the two BigMama roles. Pick one truth and align the other three sources.

**[High] Database skills drift: Django (site) vs FastAPI (PDF)** — `en.mjs:213`, `fr.mjs:226`, `ar.mjs:241` vs `resume_en.tex:133`, `resume_fr.tex:140`
Site "Databases & APIs" lists `MongoDB, GraphQL, Flask, Django`. Both PDFs list `MongoDB, GraphQL, Flask, FastAPI`. Whichever is actually current in the stack should be the one in both deliverables — Django and FastAPI are pretty different toolchains for a recruiter to read as "the same stack".

**[High] HomeLab project stack drifts visibly between site and PDF** — site `*.mjs` items vs `resume_en.tex:93-94`, `resume_fr.tex:100-101`
Site lists `Proxmox, Ansible, Python, Linux`. PDFs list `Proxmox, TrueNAS, Nginx, VPN`. Stack lists are reader-facing and inconsistent stacks for the same project undermine credibility. If the project genuinely covers both, pick the four most representative for each medium consciously; right now it looks like drift.

**[Medium] FR PDF "Languages" subsection is commented out** — `cv/resume_fr.tex:122-125`
The English PDF lists `Python • Scala/Akka • SQL • Java • Shell` as its first skills group. The French PDF has that same block commented out, so the FR CV silently ships with no Languages category at all. Either an intentional cut for space (then drop the commented lines) or a regression — but it's currently a load-bearing skills item present in three deliverables and missing from one.

**[Medium] Skills "Languages" set differs site vs PDF** — `en.mjs:204`, `fr.mjs:217`, `ar.mjs:232` vs `resume_en.tex:117`
Site lists 4 languages (`Python, Scala, SQL, Shell`); EN PDF lists 5 (`Python, Scala/Akka, SQL, Java, Shell`). `Java` and `Scala/Akka` only appear in the PDF. Decide whether Java belongs in the stated stack and align.

**[Low] BigMama MLOps end / Jan vs Apr formatting in AR** — `ar.mjs:180`
"يوليو 2019 — أبريل 2022" — month names match the MENA standard and the dates match the other locales. No bug; mentioned only to confirm I checked.

---

# 2. Translation quality (FR)

**[Low] "construire from scratch une plateforme MLOps"** — `fr.mjs:96-97`
"From scratch" inside otherwise native French prose reads as a stylistic anglicism in the about paragraph. Tech vocabulary is normally what the convention preserves; "from scratch" isn't tech vocabulary, it's idiom. `"j'ai participé à construire de zéro une plateforme MLOps"` (or `"à partir de zéro"`) would feel native. Not blocking — recruiters will understand it — but it's the one place the FR copy slips out of register.

**[Nit] "fort de plus de 7 ans d'expérience"** — `fr.mjs:79-80`
Fine, but `"avec plus de 7 ans d'expérience"` or `"plus de 7 ans d'expérience"` is the more common pattern in modern French tech CVs. `"fort de"` is correct, just slightly old-school.

**[Nit] Month abbreviations match canonical set** — `fr.mjs` & `resume_fr.tex`
Confirmed: `Févr., Mai, Juin, Juil., Sept., Avr., Janv.` all match the convention. `\` after `Févr.\ ` in LaTeX is the correct trick to avoid abbreviated-period being treated as sentence-ending — good.

**[Low] One-page risk in FR PDF Engie bullet 4** — `resume_fr.tex:54`
The Engie bullet "Pilotage de bout en bout : analyse fonctionnelle, architecture, dev, tests, déploiement (MEP) et support production (RUN) sur infrastructure critique." carries the work of two English bullets fused. It's the densest line in the FR document and the most likely candidate to wrap into an extra line on widow rebuilds. Worth a print check after any future content addition. (No defect today, but flagged per the review scope.)

**[Nit] French uses "MEP"/"RUN" without expansion** — `resume_fr.tex:54`, `fr.mjs:130`
These are real French recruiter idioms ("Mise en production", "Run"), and using them signals fluency in the local tech-ops vocabulary. Confirmed correct, not a defect.

---

# 3. Translation quality (AR)

**[Medium] Register inconsistency: plural vs singular "you"** — `ar.mjs:78` vs `ar.mjs:101`
`contactLabel: "تواصلوا معي عبر"` uses the formal plural (addressing many readers). `ctaSecondary: "تواصل معي"` uses informal singular. Both addresses appear on the same hero. Pick one consistent register — most pan-MENA tech CV sites lean singular ("تواصل معي"), which is the closer analogue to French/English "Get in touch".

**[Medium] "بمقاييس كبيرة" reads as a literal calque for "large-scale"** — `ar.mjs:80, 112, 142`
The idiomatic Arabic for "large-scale" is `"على نطاق واسع"` (literally: "on a wide scope"). "بمقاييس كبيرة" parses but feels translated, especially three times in the same locale. Suggest replacing each occurrence with `"على نطاق واسع"`.

**[Low] "بدوام جزئي، قائمة حالياً"** — `ar.mjs:296`
"قائمة حالياً" for "ongoing" parses but `"جارية حالياً"` or just `"جارية"` is the more natural Arabic for an in-progress academic program. Minor.

**[Low] "خط بيانات لحظي"** — `ar.mjs:166`
"لحظي" for "real-time" is understood but `"في الوقت الفعلي"` is the standard term in MENA tech writing. The same locale uses "لحظي" again at line 207 (`منصة رصد صحي لحظي`). Stylistic, not wrong.

**[Nit] Western Arabic numerals throughout** — confirmed across `ar.mjs`. ✓
**[Nit] MENA-standard month names** — confirmed (`يناير، فبراير، مايو، يوليو، سبتمبر، أبريل`). ✓
**[Nit] Arabic comma `،` used consistently** — confirmed throughout the file. ✓
**[Nit] Inline directional arrows are `←` not `→`** — confirmed (`ar.mjs:151`). ✓
**[Nit] Tech vocabulary stays English** — confirmed (`Databricks, PySpark, MLflow, …`). ✓

**[Low] Mixed-direction parenthesis runs around English tokens** — `ar.mjs:188-190, 211-213`
Examples like `"(Docker، Kubernetes)"` and `"(Firebase، Kafka، Akka)"` use the Arabic comma between Latin-script identifiers. Renders correctly in Chrome/Safari but on some Firefox builds the comma can cluster on the wrong side of the adjacent Latin token. Worth eyeballing in browsers on the live `/ar/` page. (Flag as a question — possibly a non-issue depending on visual check.)

---

# 4. Positioning discipline

**[Medium] "MLOps" appears as a Skills subsection header in both PDFs** — `resume_en.tex:124`, `resume_fr.tex:131`
CLAUDE.md says MLOps must not surface in "hero, tagline, skills pills, or section titles in any locale." The PDF Skills column dedicates a labelled subsection `MLOps:` listing MLflow • Seldon Core • Jupyter. Whether that counts as a "skills pill" is debatable — the PDF layout has no pills — but it is a top-level skills label that promotes MLOps to a parallel category alongside Data Engineering and Cloud, which is exactly the dilution CLAUDE.md warns about. Question, not assertion: was this an intentional carve-out for the PDF medium? If so, document it; if not, fold MLflow/Seldon Core into a single line of the BigMama experience and drop the section.

**[Low] "MLOps" mentioned in the EN/FR/AR contact-section sub-copy** — `en.mjs:301`, `fr.mjs:317`, `ar.mjs:326`
All three contact subs read "Always happy to talk about data architecture, MLOps, or distributed systems" (and equivalents). Contact section isn't in the forbidden list (hero / tagline / skills / section titles), but it is more visible than the About paragraph. Question, not assertion: confirm this leak is intentional or trim MLOps from the conversational list.

Otherwise, positioning holds: confirmed MLOps does not appear in hero, hero stack, skills pills, section titles, meta description, or OG tags in any of `en.mjs`, `fr.mjs`, `ar.mjs`.

---

# 5. RTL / CSS correctness

**[Nit] All horizontal properties use logical equivalents** — `site/css/styles.css`
Spot-checked: `margin-inline-end`, `inset-inline-start`, `padding-inline-start`, `border-inline-start` consistently in nav, timeline, project cards, tags. No stray `margin-left/right`, `padding-left/right`, `left/right` (other than the transform-origin override which is justified). Good.

**[Low] `transform-origin: left;` override at `.project-card::before`** — `styles.css:787-792`
The comment justifies using a `[dir="rtl"]` override because logical keywords aren't universally supported for `transform-origin`. Modern browsers support `inline-start`/`inline-end` for `transform-origin` since Safari 16/Chrome 119/Firefox 124 — depending on the browser-support baseline you target, this override could be simplified to a single declaration. Not a defect, just a future cleanup once browser support is acceptable.

**[Low] `.scroll-label { writing-mode: sideways-rl; }` Arabic rendering risk** — `styles.css:544`
The inline `TODO(ar)` already flags this. `sideways-rl` rotates the Latin word "Scroll" the same direction in both LTR and RTL, but Arabic glyphs in `sideways-rl` can render visually mirrored. The AR locale's `scroll: "للأسفل"` is short, but should be eyeballed on a live AR page. Flag.

**[Nit] Mobile menu `.nav-links` transform override** — `styles.css:229-237`
The `transform: translateX(100%)` + `[dir="rtl"]` override is the right pattern; logical-value transforms don't exist yet. Override is justified by an inline comment. Good.

**[Nit] `.tl-bullets li::before` content override `→ → ←`** — `styles.css:682-692`
Justified — `content` can't be expressed in logical terms. Comment present. Good.

**[Nit] `.tl-dot { transform: translateX(-4px); }` override** — `styles.css:632-636`
Justified — transform offsets are pixel-numeric and direction-sensitive. Good.

**[Nit] `justify-content: flex-start;` on `.nav-links li.nav-lang`** — `styles.css:247`
In flexbox without `flex-direction: row-reverse`, `flex-start` follows writing direction in modern engines, so RTL aligns to the right edge correctly. No issue.

---

# 6. Build + template correctness

**[Medium] Hardcoded `aria-label="Email"` in the contact section** — `site/template.mjs:391`
The email contact link uses a literal English `aria-label="Email"` instead of the localized `t.hero.socials.email` (or equivalent). Every other `aria-label` in the template uses a locale string. For French and Arabic screen-reader users this exposes a single English label. Small fix; bigger principle (no hardcoded strings).

**[Medium] `aria-label="${t.hero.socials.email/linkedin/github}"` used as both `aria-label` and `title`** — `template.mjs:197-231`
The hero socials use the EN value `"Email"` / `"LinkedIn"` / `"GitHub"` from the locale file as both title and aria-label. AR's `socials.email: "البريد"` is correctly localized; EN/FR keep the English. That's fine, but the AR title attribute will be "البريد" while the AR `meta.title` and other long Arabic descriptions still work. No defect, but worth a confirmation that the tooltip text is what you intend in each locale.

**[Low] No og:image / twitter:image** — `template.mjs:80-83`
Twitter `card=summary` and the OG tags ship without an image. Social shares of haroune.me will get a textless preview. Adding a single `og:image` (a 1200×630 banner or even a Person headshot) would materially improve link-preview quality. Not strictly a defect; mentioned because it's a clean miss.

**[Low] `JSON-LD jobTitle` concatenates `roleLine1 + " " + roleLine2`** — `template.mjs:112`
Produces "Senior Data Engineer" (with trailing period stripped). Works in all locales since `roleLine1`/`roleLine2` stay English by design. No bug; just noting that this leaks the template's display structure into structured data.

**[Low] Locale strings inserted into HTML attribute values without escaping** — `template.mjs:57-83`
`t.meta.title`, `t.meta.description`, `t.langSwitcher.label`, `t.nav.toggleMenu` go into `content="..."` and `aria-label="..."` raw. Current values are safe (no `"` characters) and the comment at the top of the file explains the trade-off. Flagging only because a future translator could easily insert a stray quote and break the page; a build-time assertion that no attribute-bound string contains `"` would be a low-cost guard.

**[Nit] AR `cvFile` reuses EN PDF — copy log shows nothing wrong** — `build.mjs:149-157` + `ar.mjs:46`
Iterating `for (const t of locales)` will call `copyIfExists` for `haroune_mohammedi_cv_en.pdf` twice (once for EN, once for AR) and the second call silently overwrites the destination with itself. Harmless; mention because the build log will print "staged haroune_mohammedi_cv_en.pdf" twice and that may look confusing.

**[Nit] Hreflang/x-default/canonical** — verified across `build.mjs` and `template.mjs`
- `<link rel="canonical">` per locale ✓
- `<link rel="alternate" hreflang>` for all locales + x-default ✓
- Sitemap entry per locale with xhtml:link alternates ✓
- og:locale + og:locale:alternate filters out x-default and self ✓

Looks correct.

---

# 7. JS (main.js)

**[Medium] `prefers-reduced-motion` only gates packet spawning, not the canvas RAF loop** — `site/js/main.js:11-13, 82-87, 135`
With reduced motion enabled, nodes still drift around the canvas via `requestAnimationFrame(draw)` — the only thing suppressed is the brighter "packet" particle spawn. A user requesting reduced motion is still served continuous movement. Stronger handling: under `reducedMotion`, render a single static frame and don't recurse `requestAnimationFrame`.

**[Medium] Education section is not in the nav** — `template.mjs:140-144`
The nav lists about / experience / skills / projects / contact. The Education section is rendered (line 351-377) with `id="education"` and the scroll-spy in `main.js:152-161` iterates all `section[id]`. When the user scrolls into the Education section, `cur` becomes "education" and no nav link matches `href="#education"`, so the previously-active link unhighlights and nothing replaces it. UX gap. Either add Education to the nav or filter the scroll-spy to only sections with corresponding nav links.

**[Nit] Section ID contract preserved** — confirmed all of hero/about/experience/skills/projects/education/contact exist with the expected IDs in `template.mjs`. ✓

**[Nit] No locale-specific assumptions in `main.js`** — confirmed; the file only manipulates DOM and never reads text content. ✓

---

# 8. LaTeX (PlushCV.cls + resume_*.tex)

**[Medium] `arabic` class option is wired but will fail to compile** — `cv/PlushCV.cls:137-149`
`\setdefaultlanguage{arabic}` loads polyglossia's arabic module, which requires `\arabicfont` to be set, but the `\arabicfont` definition is commented out (lines 111-113, 141). Anyone running `xelatex -documentclass[arabic]` today will see polyglossia complain about missing fonts. CLAUDE.md correctly documents this is scaffold-only and tells the next maintainer what to do. Flagging because a casual reader might think the AR class option is functional.

**[Low] `\runsubsection{...}` uses `\MakeUppercase`** — `cv/PlushCV.cls:201-207`
Comment notes this is locale-aware via polyglossia. For French this correctly uppercases `É`. For Arabic, polyglossia's case mapping doesn't apply (no concept of uppercase). When `resume_ar.tex` ships, `\MakeUppercase{...}` will need to be neutralized inside the AR setup or section labels will be a no-op pass-through (which is actually fine). Not a defect today; capture for the AR work.

**[Low] Path resolution depends on `cd cv` in Makefile** — `cv/PlushCV.cls:80, 86, 103` vs `Makefile:36`
`\def\pathmainfont {fonts/inter/}` etc. are relative to the working directory, and the Makefile compiles via `cd cv && xelatex ... resume_en.tex`. The PDFs will fail to compile if anyone tries to build with `xelatex cv/resume_en.tex` from the repo root. Working as intended per the comments, but easy to trip over.

**[Nit] `\today` follows the document language via polyglossia** — confirmed. ✓
**[Nit] One-page constraint risk per locale** — addressed under section 2.

---

# 9. SEO / metadata / accessibility

**[Low] `og:locale` value `ar_AR` for Arabic** — `ar.mjs:45`
Facebook's OG locale spec accepts `ar_AR` as the generic Arabic locale code, but `ar_DZ` (Algeria, given the author's background) or a more specific region tag is sometimes preferred. Functional; flag only as a question.

**[Low] Meta description for FR is at 167 chars** — `fr.mjs:21-22`
Google truncates around 155–160 chars on most layouts. The FR description is a hair over and will likely truncate at "…et l'impact…" or similar. Tightening to ~155 chars would preserve the full message in search snippets. Not blocking.

**[Nit] `<html lang>` and `dir` per locale** — confirmed via `template.mjs:53`. ✓
**[Nit] Sitemap completeness** — confirmed all three locales + x-default alternates in `build.mjs:83-101`. ✓
**[Nit] JSON-LD Person schema** — confirmed valid shape, includes `name`, `jobTitle`, `description`, `url`, `address`, `sameAs`, `alumniOf`. ✓

---

# 10. CI / deploy

**[Nit] All clean** — `.github/workflows/pages.yml`
- Node 20 matches `package.json` engines field ✓
- artifact path `./dist` matches build output ✓
- No PDF compilation in CI; relies on committed PDFs ✓
- `permissions` minimal and correct for Pages ✓
- `concurrency: pages / cancel-in-progress: false` is the right policy for a deploy job (don't abandon a half-deploy).

---

# 11. Repo hygiene

**[High] README "Repo layout" section omits the AR locale** — `README.md:43`
```
locales/{en,fr}.mjs      Translation data
```
But `ar.mjs` exists and is documented as shipped in line 3 of the same README ("Site ships in **English**, **French**, and **Arabic**"). Update to `locales/{en,fr,ar}.mjs`.

**[Medium] NOTICE doesn't list `site/locales/ar.mjs` explicitly** — `NOTICE:24-26`
NOTICE bullet 4 lists `cv/resume_en.tex, cv/resume_fr.tex` (no `_ar` — correct, none exists) and `site/locales/` as a directory (which captures `ar.mjs` implicitly). Acceptable, but inconsistent — listing tex files explicitly while collapsing locales to a directory invites future drift. Either expand the locales line or collapse the tex line to `cv/resume_*.tex`.

**[Nit] `.gitignore` covers .build/, dist/, LaTeX intermediates** — confirmed. ✓
**[Low] `.gitignore` doesn't ignore `.vscode/`** — `.vscode/` exists in the working tree (per `ls -la`); whether it's tracked depends on prior commits. Worth a `git ls-files .vscode/` check. Minor.

**[Low] `package.json` scripts mirror Makefile only partially** — `package.json:7-13`
npm scripts expose `build`, `serve`, `pdf`, `all`, `clean`, but not `pdf-en` / `pdf-fr` / `site`. Make is the canonical orchestration per CLAUDE.md, so the npm scripts are convenience only — not a bug, just an asymmetry. The CLAUDE.md statement "package.json exposes the same as npm scripts" slightly overstates this.

---

# Executive summary

Blocker: none. High-severity items: (1) BigMama Health end date drifts Jun (PDF) vs Jul (site, all 3 locales) — the site version creates a one-month overlap with the next role; (2) Databases/APIs skills list drifts between site (`Django`) and PDFs (`FastAPI`); (3) HomeLab project stack drifts between site (`Proxmox, Ansible, Python, Linux`) and PDFs (`Proxmox, TrueNAS, Nginx, VPN`); (4) README repo-layout block omits `ar.mjs` despite the site shipping AR. The single Blocker-ish issue is the date overlap because it makes the resume internally contradict itself for any recruiter who reads carefully — fix that first. The skills/stack drifts (#2, #3) are visible-to-readers and risk credibility. README is documentation, easy fix.
