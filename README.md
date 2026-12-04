# PRIMAL

## The Carnivore Diet Under the Microscope

Shahid Shaikh · Northeastern University · ENGW 3302 · Fall 2026

Professor Abbie DeCamp · Major Assignment #4 — Self-Guided Project

PRIMAL is a single-page public science exhibit about what research can tell us about the carnivore diet. Firelit rock, handprints, engravings, and excavation artifacts give the evidence a museum setting. The cave is a visual metaphor.

Major Assignment #2, *The Carnivore Diet: Reported Benefits, Nutritional Risks, and the Limits of Current Research*, informed the literature and evidence sections. Major Assignment #3, *Tracking Cardiovascular Risk Factors in Adults Following a Carnivore Diet*, informed the final research proposal and measurement schedule. The proposed study has no results.

## Research expansion

The revised exhibit retains the original five papers and adds Klement and Matzat’s exploratory study, Goldman and colleagues’ narrative review, Burén and colleagues’ controlled ketogenic feeding trial, and Reynolds and colleagues’ reviews of fiber and carbohydrate quality. The new cholesterol chart uses a shared zero-based scale and labels the paired samples for each marker. The evidence disclosures are organized by study method and the Works Cited keeps numbered links to all nine papers.

The exhibit also adds a short first-person connection between the literature review and research proposal, written from the author’s supplied description. The proposal’s eligibility criteria, outcomes, and follow-up schedule are unchanged. See SOURCES.md for the source checks and the HbA1c wording decision.

## Run locally

Open `index.html` in a modern browser, or run this command from the project directory:

```sh
python3 -m http.server 8000
```

Visit [localhost:8000](http://localhost:8000/).

## Deploy to GitHub Pages

1. Put the contents of this project folder in the root of a GitHub repository.
2. Open **Settings → Pages** and choose **Deploy from a branch**.
3. Select your default branch and **/ (root)**, then save.
4. Open the URL GitHub Pages provides. No build step or environment variables are required.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Exhibit copy, figures, study disclosures, quiz prompts, and references |
| `styles.css` | Responsive layouts, palette, typography, and motion |
| `script.js` | Navigation progress, microbiome switch, and quiz feedback and reset |
| `assets/` | Original local SVG illustrations and procedural textures |
| `SOURCES.md` | Bibliography, claim mapping, and verification notes |

The exhibit uses HTML, CSS, vanilla JavaScript, and SVG. It has no backend, analytics, accounts, or external runtime dependencies. Quiz answers stay in the current page and reset when the visitor leaves it.

## Interaction and accessibility

Use the section navigation or skip directly to the exhibit. Native disclosures reveal limitations, nutrient roles, evidence artifacts, claims, and proposal details. The microbiome control switches between observations and limitations. The quiz provides immediate feedback, progress, and reset. Charts have readable labels and captions, keyboard controls have visible focus, and the site respects reduced motion.

The microbiome sections are both readable without JavaScript. Quiz answer explanations remain available as disclosures in that mode. External academic publications require internet access. The hero uses a system display font, so its appearance can vary across platforms.

## Edit the exhibit

Edit the visible text and disclosure content in `index.html`. Keep citation links such as `#ref-1` aligned with the corresponding bibliography IDs and update `SOURCES.md` when a claim changes. Quiz options and answer indices are in each fieldset. The `data-answer` attribute uses a zero-based index. Update the explanations in HTML and the hints in `script.js` when changing questions. Chart bar widths are proportional to the displayed values and should be updated with them.

## AI-assisted development

OpenAI Codex assisted with the design, original SVG artwork, implementation, public-facing copy, source checks, and browser QA. Shahid Shaikh supplied the academic framing, research brief, and proposed study details.
