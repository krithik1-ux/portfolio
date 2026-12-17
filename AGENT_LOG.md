# Agent log

## Prompt

```text
Build my portfolio website for employers. Plain HTML/CSS/JS, no build step, hosted on GitHub Pages from main.

Style: modern, sleek, minimal. Clean sans-serif font, one accent color, lots of white space.

Pages:
- Home: my name, a one-line tagline, and a grid of project cards. Each card has an image, title, one-line summary and a tag (Data project, Writing, or Creative).
- About: who I am and how to contact me.
- One page per item.
- Navigation that works on a phone. No sideways scrolling.

About me:
- Name: Krithi Kandury
- Program: MS in Business Analytics, University of Illinois Urbana-Champaign
- Background: I am a full-time Master's student at the University of Illinois Urbana-Champaign studying Business Analytics. I have a background in Behavioral Neuroscience and Psychology, with a minor in Data Science. I use Python (pandas), SQL and Jupyter notebooks in my coursework and personal projects.
- Interests: I'm interested in data analytics and using AI tools to automate analysis. I'm looking for full-time roles in data analytics or business analytics where I can turn data into business decisions.
- Contact: https://www.linkedin.com/in/krithi-kandury, krithikandury8@gmail.com

First item: College-Town Home Sales Analysis (Data project). An interactive site analyzing 35,442 home sales near 11 college campuses in 18 cities, built with Claude Code. Link the live site https://krithik1-ux.github.io/campus-home-sale/ and repo https://github.com/krithik1-ux/campus-home-sale. Credit the dataset: College-town home sales dataset, version 1.0 (2026). University of Illinois-Deloitte Foundation Center for Business Emerging Technologies.

I'll add more items later: data projects, blog posts about past jobs, and a nail art gallery. Only show items that exist; no placeholder text or empty cards.

Create AGENT_LOG.md with this prompt. Open a pull request into main; don't merge.
```

## Decisions

- Accent color: deep green (`#2f6f5a`) on white, with a system sans-serif font stack and no external fonts.
- Plain static files only: `index.html`, `about.html`, `projects/college-town-home-sales.html`, `css/style.css`, `js/nav.js`, and `assets/college-town-home-sales.svg`.
- Card image: no photo was supplied, so the project card uses a simple SVG chart illustration (no text).
- Navigation: on screens 640px and narrower, the links collapse into a Menu button that opens a vertical list. Without JavaScript, the links stay visible.
- Only the College-Town project exists, so the home grid has one card. No placeholder cards were added.
- Dataset credit uses the affiliation from the second version of the prompt (University of Illinois-Deloitte Foundation Center for Business Emerging Technologies).
- The site does not state any findings from the analysis, since none were provided.

## 2026-12-17: Round 2: College-Town project page

### Prompt

```text
PR #1 is merged. Start a new branch from main.

Improve the College-Town Home Sales page:
- Use the attached screenshots instead of the illustration (first one on the card).
- Add what the site answers: 10 business questions about prices, days on market and property taxes, with charts.
- Add key features: filters, interactive map, side-by-side comparison, sortable table, dark mode, phone layout.
- Add what I did: directed Claude Code over 11 pull requests and checked every answer against an independent calculation.
- Add key facts: 35,442 sales, 18 cities, 11 campus areas, $410,000 median sale price.

Add to AGENT_LOG.md. Open a pull request into main; don't merge.
```

### Decisions

- Replaced the SVG illustration with the attached screenshots. The first screenshot is the card image and the project page's lead image. The second (filters and map) and third (dark mode) are on the project page with captions.
- The ten questions are copied from the project site's own question headings (`index.html` in campus-home-sale), so the wording matches the live page.
- Key facts are the four numbers the prompt gave: 35,442 sales, 18 cities, 11 campus areas, $410,000 median sale price (valid prices, all cities).
- Feature list follows the prompt, with filter detail taken from the project README.
- The build note states the prompt's claims (11 pull requests, independent check) without adding numbers beyond those.
- The data citation and collection date (March 2026) come from the project README.

## 2026-12-17: Round 3: Graduation Rates and Instagram Engagement project pages

### Prompt

```text
PR #2 is merged. Start a new branch from main.

Add two project pages from the attached PDFs:

1. Graduation Rates Analysis (Data project), BADM 554 (Enterprise Database Management). Team project; work was divided among four of us. My role: integrator. I built the data warehouse, combining all four team members' Parquet files into one warehouse, and updated it to be idempotent and rebuildable.

2. Instagram Engagement Analysis (Data project), BDI 513 (Data Storytelling). Team project; work was split evenly across phases. My role: I shared the manual data collection for LinkedIn, created the preliminary slide deck for the round 1 presentation, and made the charts on slides 5–9 of the final presentation.

For each page: the goal, the data, the approach, key findings, my role, and the most important charts from the PDF, labeling the ones I made. Credit it as a team project. Use only what's in the PDFs and my notes above; don't make anything up. Rewrite slide bullets into short, clear paragraphs. Add a card for each on the home page.

Don't add the PDFs to the repo. Add to AGENT_LOG.md. Open a pull request into main; don't merge.
```

### Decisions

- Both pages were built from the two attached PDFs, which are not in the repo. Their slides were rendered to images and saved as WebP files in `assets/`.
- Each page follows the College-Town page layout: hero, key facts, goal, data, approach, key findings, recommendations or limits, my role, and charts with captions.
- Graduation Rates: the team credit lists the four team members from the title slide. The warehouse diagram is shown with a caption. No chart is labeled "Made by me" because the notes don't say which charts I made.
- Instagram Engagement: the page title follows the prompt. The deck compares LinkedIn and Instagram, so the lede and summary say both.
- Instagram charts: slides 5 to 9 (location, posting day, caption length and hashtags, faces, scale) are labeled "Made by me", as the prompt says. Slides 3 and 4 (achievement and the overall comparison) are labeled "Team chart", because the notes don't say who made them.
- Team members for the Instagram project are not named, because the deck doesn't name them.
- The graduation approach mentions the team's AI use (Claude and ChatGPT for code, documentation and SQL review), taken from the deck's AI attribution slide.
- Home cards: the card image ratio changed from 16:10 to 16:9, so the wide slide images are not cropped at the sides.
- Statistics and quotes on both pages come from the PDF slides. Nothing was added beyond the slides and the prompt's notes.

### Update: names, project title and chart labels

Requested after review, on the same branch:

- Graduation Rates page: removed teammates' names. The team credit reads "Team project with three teammates." In the Data section, ACS Census is marked as my source and the other three sources as teammates' sources.
- Renamed "Instagram Engagement Analysis" to "Social Media Engagement: LinkedIn and Instagram" in the page title, heading, home card, file name (`projects/social-media-engagement.html`) and chart asset names. The prompt quoted above keeps its original wording.
- Social Media page: changed the "Made by me" chart labels to "Chart by me". Added a sentence to My role about the staged workflow and that the charts were built from teammates' prepared data and analysis.

## 2026-12-18: Round 4: image alignment and team line

### Prompt

```text
PR #3 is merged. Start a new branch from main.

Fix two things:
1. On all project pages, the main image at the top is stuck to the left edge of the screen on wide screens (1600px+). Align it with the title and text column, like the rest of the page. Check at 1280, 1600 and 2400px wide.
2. Graduation Rates page: the team line repeats "Team project". Change it to: "Team project with three teammates, BADM 554 Enterprise Database Management."

Add to AGENT_LOG.md. Open a pull request into main; don't merge.
```

### Decisions

- Cause of the image problem: the `.project-figure` rule set `margin: 48px 0 0`, which overrode the `auto` side margins that `.wrap` uses to center the column. The fix is `margin: 48px auto 0`.
- Checked in a headless browser on all three project pages. The image's left edge matches the title and text column at 320, 1280, 1600 and 2400px, with no sideways scrolling.
- The team line now reads exactly as the prompt asks.

## 2026-12-18: Round 5: Avicenna and STAT 432 project pages

### Prompt

```text
PR #4 is merged. Start a new branch from main.

Add two project pages:

1. Avicenna Community Health Center: Community Needs Analysis (Data project), IS 457. Client project for Avicenna, a free community health clinic in Champaign-Urbana. Team project with three teammates. My role: [your role].
Use the attached slide screenshots. Avicenna needed community-level data to strengthen grant applications. Privacy (HIPAA) blocked access to patient data, so we built a population-comparison dashboard from public sources (CUPHD Health Atlas, CHNAs, IDPH Community Map, ACS/Census, CDC PLACES). Key findings: 88% of Champaign County's 8,266 uninsured people are ages 19–64; part-time/gig workers are uninsured at 8.2% vs. 2.5% for full-time workers; men are about 1.5x more likely to be uninsured; about 3.5% of county residents (~8K) are uninsured; cost is the #1 reason people are uninsured. Show the dashboard slide.

2. Predicting Pediatric Appendicitis with Machine Learning (Data project), STAT 432. Team project with two teammates. My role: [your role].
Use the attached PDF report: goal, the Regensburg Pediatric Appendicitis dataset (782 patients, 53 variables; credit Marcinkevičs et al., 2024), preprocessing, the 4 models, the results table, the top predictors, and the feature importance chart. Don't mention ROC-AUC (no AUC values were reported). For length of stay, say linear regression was numerically unstable instead of showing its numbers.

Use only what's in the files and my notes; don't make anything up. Remove all teammate names. Don't use photos of people. Add a card for each on the home page. Don't add the PDF to the repo.

Add to AGENT_LOG.md. Open a pull request into main; don't merge.
```

### Decisions

- My role: the prompt left "[your role]" as a placeholder, and the notes don't say what my role was. Neither page has a "My role" section. Add the role for each project to fill this in.
- Feature importance chart: the report describes feature importance in text (the top predictors) but has no feature importance chart. The report's only charts are the confusion matrix and the diagnosis distribution. Only those two charts are shown.
- ROC-AUC: not mentioned, as the prompt asked. The report's wording about "highest AUC" was left out.
- Length of stay: the table shows gradient boosting, random forest and k-nearest neighbors. Linear regression is described as numerically unstable, with no numbers.
- Random forest: the report's description of random forests repeats its gradient boosting wording. The page uses a plain description of random forests as an ensemble of decision trees.
- Results table: on phones each row is stacked as label and value, because six narrow columns broke words mid-word.
- Team credit: both pages say "Team project with" the number of teammates, with no names. The report's author list and instructor are left out.
- Avicenna dashboard: the card and page use the dashboard slide. The problem statement and key insights slides are summarized in the text, not shown.
- STAT 432 charts: the confusion matrix (also the card image) and the diagnosis distribution are the report's own figures, embedded in the PDF. The matrix image is placed on a white 16:9 frame so it fits the card layout.
- The Avicenna page has no photos of people. The dashboard includes the Avicenna logo, not a photo.

### Update: roles and one finding

Requested after review, on the same branch:

- Added a My role section to each page. STAT 432: "I built the machine learning models and helped write the final synthesis." Avicenna: "I collected the data and helped build the final presentation."
- Avicenna page: the last finding now reads "Avicenna's target population. About 3.5% of county residents, around 8K people, are uninsured. These are the residents Avicenna exists to serve."

## 2026-12-18: Round 6: Two Writing posts

### Prompt

```text
Start a new branch from main.

Add two blog posts (tag: Writing), each 400–600 words, in first person, using only my notes below. Don't invent numbers, results or details. Add a card for each on the home page.

1. Title: "Triage Under Pressure: What Auto Claims Taught Me About Decision-Making"
[notes: State Farm property/casualty auto claims unit; Express Claims Specialist intern, then full-time Claims Injury Specialist; typical day; escalation rules; 8–10 claims a day; include a flowchart; end with analytics]

2. Title: "Making Messy Data Fit: Lessons from Building Education Reports"
[notes: Data Analyst at LinkIt!; data uploads; Excel, Python and SQL; Navigation reports; missing fields; no district names, student data or internal details]

Add to AGENT_LOG.md. Open a pull request into main; don't merge.
```

### Decisions

- Both posts are in `blog/` and have cards on the home page with the "Writing" tag. Each post is between 400 and 600 words.
- The triage post's flowchart checks the rules in the order they appear in the notes (two or more cars, injury, total loss, otherwise Express). The notes don't say which rule takes priority when a claim meets more than one, so the flowchart shows the order in the notes only.
- The two posts include some first-person reflection that goes beyond the notes, for example about consistency and what the analytics takeaways are. The facts, numbers and examples come only from the notes. One sentence was removed because it claimed a personal habit the notes don't mention.
- No district names, student data or internal details are included.
- Card images: the escalation flowchart (triage post) and a simple SVG showing messy bars becoming an even grid (data post).

### Update: removed details not in the notes

Requested after review, on the same branch:

- Triage post: removed "Before I worked with data full-time" and "the core of what I do now", and the closing paragraph that repeated them. Changed "Those years of claims work" to "My claims work", then removed that paragraph. Removed "Writing the rules down made the decisions consistent" and the sentence after it. Changed the daily-routine sentence to "Much of my day was reaching out to people." Changed the flowchart caption to "The checks I used to route each claim."
- Data post: removed the sentences about not leaving a field out or filling it in without a basis, and "be clear about what is missing". Kept only that I found a way to produce a clean result with the information I had.
- Also removed other details not in the notes: how each claim was checked, the claim that each rule pointed to a next step, the file-by-file reading of district data, the claim that the reports' graphs make results easy to scan, and the claim that uploads had to succeed.
- The company name stays "LinkIt!", as in the notes. The bracketed choice in the request ([LinkIt! / Linkit!]) was not resolved.
- Word counts after the update: triage post 312, data post 291. Both are below the 350-word minimum requested, because the notes don't contain enough material to reach it without adding content. Left as is pending the user's decision.

### Decisions after review

- Both posts stay at their current length. The triage post is 312 words and the data post is 291, below the 350-word minimum from the earlier request.
- The company name is "LinkIt!", as in the notes. This confirms the bracketed choice in the earlier request.

## 2026-12-18: Design round 1

### Prompt

```text
Start a new branch from main.

Design round 1: make the site cleaner, more uniform and more polished, while staying minimal.

1. Color: change the accent color from green to navy blue everywhere (buttons, links, tags, highlights). Keep everything else neutral: white, light gray, and dark gray text.
2. Card covers: replace the chart images on the home-page cards with matching minimal covers. Each cover is a simple SVG in the same style: a soft neutral or light navy background with one simple line icon that fits the item (for example a house for College-Town Home Sales, a graduation cap for Graduation Rates, a chat bubble for Social Media, a heart or clinic for Avicenna, a stethoscope for Appendicitis, a car for Triage, a document for Making Messy Data Fit). Same size, layout and colors for every cover. Keep the real screenshots and charts on the project pages.
3. Typography: use a clean Google Font (Inter or Manrope).
4. Home page: add one short intro sentence under my tagline (from my About page), and section headings "Data projects" and "Writing" above the cards. Make all cards the same height.
5. Navigation: add a Contact link that goes to the contact section of the About page.
6. Add subtle hover effects on cards and buttons, and a visible keyboard focus.

Check at 375, 1280 and 1600px. Add to AGENT_LOG.md. Open a pull request titled "Design round 1"; don't merge.
```

### Decisions

- Accent: navy (`#1f3a5f`), with a darker navy for hover (`#172c49`) and a pale navy tint for tags and highlights (`#e8edf5`). The SVG graphics (the triage flowchart and the messy-data illustration) were recolored to match. Text, borders and backgrounds stay neutral.
- Covers: seven SVG covers in `assets/covers/`. Each has the same size (16:9), a light navy background (`#eef2f7`) and one navy line icon: house, graduation cap, chat bubble, heart, stethoscope, car and document. The home-page cards use these covers. The project pages keep their screenshots and charts, and the blog post figures are unchanged apart from the color.
- Typography: Inter from Google Fonts, loaded on every page.
- Home page: the About page's sentence "I am a full-time Master's student at the University of Illinois Urbana-Champaign studying Business Analytics." sits under the tagline. Two sections: "Data projects" (five cards) and "Writing" (two cards). All cards are the same height, set by a shared minimum body height.
- Navigation: a Contact link on every page goes to `about.html#contact`. The Contact heading on the About page has that anchor.
- Hover and focus: cards lift slightly with a soft shadow on hover. Buttons darken and lift slightly. Keyboard focus is a 3px navy outline on links, buttons and cards. Motion is turned off for users who prefer reduced motion.
- Checked at 375, 1280 and 1600px: no sideways scrolling, no broken images, all cards the same height on the home page, and the project images still line up with the page text.
- The five data cards sit in a 2-column layout at 375px and 3 columns at 1280px and above, which leaves one empty slot in the last row at desktop widths.

## 2026-12-18: Round 7: Writing post on directing an AI coding agent

### Prompt

```text
Start a new branch from main.

Add a blog post (tag: Writing), first person, 300–500 words, using only my notes below. Don't invent details or numbers. Add a card for it on the home page.

Title: "What I Learned Directing an AI Coding Agent"

[notes: two websites built with Claude Code; the home sales site took 11 pull requests; pandas, SQL and Jupyter experience; preference for working with the agent; surprise at direct repository edits and pull requests; BADM 554 approach of using an agent to help instead of lead, with each step approved and logged; examples: "the table" prompt and the "shale price" typo, the 403 error and the Claude GitHub App, the "API KEY REQUIRED" watermark and the switch to OpenStreetMap, the stuck project images on the portfolio, and the Python check script; lessons on specific prompts, checking the live result, verifying numbers and responsibility]

For the cover, use the same minimal style as the other cards (a simple line icon, such as a chat bubble with a code bracket).

Add to AGENT_LOG.md. Open a pull request into main; don't merge.
```

### Decisions

- The post is in `blog/directing-an-ai-coding-agent.html`, tagged Writing. It is 447 words, within the 300–500 range.
- Every fact and example comes from the notes. The post uses the same header, footer and styles as the other posts.
- Cover: `assets/covers/agent.svg`, the same size, background and navy line style as the other covers, showing a chat bubble with a code bracket. The card sits in the Writing row on the home page.
- The notes don't say whether the agent kept the table prompt, or how the 403 error was resolved beyond installing the app. The post states only what the notes say.

## 2026-12-17: Round 8: Design round 2

### Prompt

```text
Start a new branch from main.

Design round 2:
1. Make About the first page people see: the site's home page (index.html) should show my About content, and the project grid moves to its own Work page (work.html). Navigation order: About, Work, Contact. Update every link, card and "All work" back link to match, so nothing breaks.
2. Work page grid: 3 columns on desktop, 2 on tablet, 1 on phone, so no section has an empty slot that looks off. Keep the "Data projects" and "Writing" sections.
3. About page: add an "Experience" section with:
   - Data Analyst, LinkIt! (education software company)
   - Claims Injury Specialist, State Farm (converted from Express Claims Specialist intern)
   and an "Education" section: MS in Business Analytics, University of Illinois Urbana-Champaign; background in Behavioral Neuroscience and Psychology with a minor in Data Science.
   Add a "Tools" line: Python (pandas), SQL, Excel, Jupyter notebooks, Claude Code.
   Link each job to its blog post. Add a clear "View my work" button near the top.
4. Footer on every page: email, LinkedIn, and GitHub (https://github.com/krithik1-ux).
5. At the bottom of each project and blog page, add a "Next" link to the next item, so visitors can browse without going back.

Don't add dates or details that aren't listed here. Check every link works, and check at 375, 1280 and 1600px. Add to AGENT_LOG.md. Open a pull request titled "Design round 2"; don't merge.
```

### Decisions

- **Home page:** `index.html` now holds the About content: intro, a "View my work" button, Experience, Education, Tools, Interests, Looking for, and Contact. The two sentences that repeated the intro and Education, and the line about coursework tools, were removed; the Education and Tools sections cover them.
- **Work page:** `work.html` holds the Data projects and Writing sections. The grid is 3 columns on desktop (900px and up), 2 on tablet (640px to 899px), and 1 on phone.
- **Empty slots:** five projects leave one slot in a 3-column grid. The fifth card spans two columns on desktop and the full row on tablet, with its image on the left. The third Writing card spans the full row on tablet. Card bodies share one minimum height, so all cards match.
- **About page:** `about.html` is now a redirect to the home page. It keeps the `#contact` anchor, so old links still land on the contact section.
- **Experience links:** each job links to its blog post. LinkIt! links to "Making Messy Data Fit", and State Farm links to "Triage Under Pressure". No dates were added.
- **Footer:** every page has Email, LinkedIn and GitHub links.
- **Next links:** each project and blog page ends with a Next link. The order follows the Work page: five projects, then three posts. The last post, "What I Learned Directing an AI Coding Agent", has no Next link.
- **Back links:** "All work" now points to `work.html`, with `#work` for projects and `#writing` for posts.
- **Checks:** all internal links and anchors resolve, each page has the three footer links, and there is no horizontal overflow or broken image at 375, 1280 or 1600px. Card heights match across each page at each width.

## 2026-12-17: Round 9: Design round 3 (final polish)

### Prompt

```text
Start a new branch from main.

Design round 3 (final polish):
1. Work page: don't stretch any card across two columns. Keep every card the same size, and center the last row when it isn't full.
2. Home page: add more space between the intro sentence and the "View my work" button. On desktop, use the empty right side well, for example by putting Experience and Education in two columns, without adding new content.
3. Add a simple favicon: my initials "KK" in navy.
4. Give every page a clear browser-tab title and a short meta description.
5. Proofread every page for typos, inconsistent capitalization, and leftover placeholder or agent text.

Check at 375, 768, 1280 and 1600px. Add to AGENT_LOG.md. Open a pull request titled "Design round 3"; don't merge.
```

### Decisions

- **Base branch:** round 2 (PR #9) is not merged yet, so this branch starts from `claude/design-round-2`, not `main`. The PR into `main` therefore also includes the round 2 changes.
- **Work page:** the grid is now a wrapping flex row with one fixed card width (3 per row on desktop, 2 on tablet, 1 on phone), with the last row centered. The spanning cards from round 2 are removed.
- **Home page:** the button sits 40px below the intro. Experience and Education are side by side on desktop (900px and up) and stack below that. Tools, Interests, Looking for and Contact stay in the narrow column. No content was added.
- **Favicon:** `assets/favicon.svg` is a navy "KK" on white. `assets/favicon-180.png` is the Apple touch icon. Every page links both.
- **Titles and descriptions:** every page has a title and a meta description. The longest descriptions were shortened to about 150 characters or less.
- **Proofreading:** no typos, inconsistent capitalization or placeholder text were found. The AI post had one sentence not in the notes ("The agent's tests couldn't load map tiles, so it never saw the problem."), which was removed.

### Correction (Design round 3)

- Restored the sentence "The agent's tests couldn't load map tiles, so it never saw the problem." in the AI post. It was in my notes, and I was wrong to remove it.

## 2026-12-17: Round 10: Visitor README

### Prompt

```text
Start a new branch from main.

Rewrite README.md for visitors: my name and a one-line description, a prominent link to the live site https://krithik1-ux.github.io/portfolio/, a short list of what's on the site (About, 5 data projects, 3 blog posts), how it was built (plain HTML/CSS/JS on GitHub Pages, built by directing Claude Code over several pull requests, with AGENT_LOG.md as the log), and the folder layout. Don't add anything that isn't on the site.

Add to AGENT_LOG.md. Open a pull request into main; don't merge.
```

### Decisions

- The README starts from `main`, which already includes Design rounds 2 and 3.
- It lists the five data projects and three blog posts by their page titles, and describes the About page as the home page.
- The "How it was built" section says each round was a branch and a pull request into `main`. It does not claim every pull request was reviewed.
- The folder layout lists the top-level files and folders. It does not describe anything else on the site.

## 2026-12-17: Round 11: Design round 4, warm and elegant style

### Prompt

```text
Start a new branch from main.

Design round 4: make the site more elegant and warm, inspired by the attached screenshot. Use it for style direction only; don't copy its text, images, or layout details. Don't add new content or pictures.

- Background: warm off-white or cream everywhere (for example #F7F3EE) instead of bright white. Cards and cover backgrounds in a slightly darker warm tone.
- Fonts: an elegant serif for headings and my name (Cormorant Garamond from Google Fonts, self-hosted under assets/fonts/ if needed). Keep a clean, light sans-serif for body text.
- Navigation: small, uppercase, letter-spaced links, like the reference.
- Buttons: soft and understated (a light warm fill or thin navy outline, small uppercase letter-spaced text), not bold pills.
- Keep navy blue as the accent color. Make sure text still has strong contrast on the warmer background.
- Card covers: keep the navy line icons on the new warm background.
- More generous white space, especially on the home page.

Check every page at 375, 1280 and 1600px. Don't change any text. Add to AGENT_LOG.md. Open a pull request titled "Design round 4: warm, elegant style"; don't merge.
```

### Decisions

- **Reference screenshot:** the screenshot did not arrive with the message and is not in the upload folder, so the direction was taken from the written brief.
- **Colors:** the page background is #F7F3EE. Cards are a slightly darker #EFE8DE, and cover backgrounds are #E8DFD2 (the cover SVGs were changed to match). The text is warm near-black, and the muted text is #6A6259, which keeps at least 4.5:1 contrast on the cards. Navy #1F3A5F stays the accent.
- **Fonts:** Cormorant Garamond (weights 500, 600 and 700) is self-hosted in `assets/fonts/` and used for the name, page titles, section headings, card titles, job titles and the Next links. Inter, loaded from Google Fonts, stays for body text.
- **Navigation and buttons:** nav links are small, uppercase and letter-spaced. Buttons are thin navy outlines with small uppercase text and square corners. The solid navy button is gone.
- **Spacing:** more space above and below sections, especially on the home page.
- **Text:** no HTML changed. Only `css/style.css` and the cover SVGs changed, plus the new font files.

### Font license (Design round 4)

- Added `assets/fonts/OFL.txt`, the SIL Open Font License 1.1 text for Cormorant Garamond, which is self-hosted in the same folder.

## 2026-12-17: Round 12: Design round 5, matching body font

### Prompt

```text
Start a new branch from main.

Design round 5: the body text font (Inter) looks generic and doesn't match the Cormorant Garamond headings. Change all body text, descriptions, captions, card text, lists and tables to EB Garamond (self-hosted from npm under assets/fonts/, with its OFL license file). Use a slightly larger body size (about 18px) so it stays easy to read, especially on phones. Keep the small uppercase letter-spaced labels (nav, buttons, tags) consistent with the new look. Remove Inter if nothing uses it anymore.

Don't change any text. Check readability at 375, 768, 1280 and 1600px. Add to AGENT_LOG.md. Open a pull request titled "Design round 5: matching body font"; don't merge.
```

### Decisions

- **Base:** `main` includes Design round 4, so this branch starts from it.
- **Font:** EB Garamond weights 400 (normal and italic), 500 and 600, self-hosted in `assets/fonts/`. Its license is `assets/fonts/EB-Garamond-OFL.txt`.
- **Body size:** 18px (1.125rem). Lists, paragraphs and intro text use 18px. Card descriptions, entry meta and team lines use about 17px. Captions, tables and footer text were raised slightly for the smaller Garamond x-height.
- **Labels:** nav, buttons, tags and footer links keep small uppercase letter-spaced styling, at slightly larger sizes so they match the new body font.
- **Inter:** removed. The Google Fonts links were removed from every page's head. No visible text changed.
- **Card heights:** the larger text made some cards taller than the old minimum, so the card body's minimum height rose to 20rem. All cards on each page stay the same height.
- **Text:** no visible text changed. The only HTML changes are the removed font links in the head.

## 2026-12-17: Round 13: Home tagline and intro

### Prompt

```text
Start a new branch from main.

On the home page, replace the tagline and intro sentence with:
Tagline: "Data with a human side."
Intro: "I studied how people think, then learned how to measure it. Now I'm finishing my Master's in Business Analytics at the University of Illinois, turning messy data into decisions people can act on."
Don't change anything else. Add to AGENT_LOG.md. Open a pull request into main; don't merge.
```

### Decisions

- Only the tagline and intro paragraph on `index.html` changed, using the text from the request. Nothing else on the page changed.
- The intro's new wording replaces the earlier sentence about being a full-time Master's student. The change is text only, so the existing styles and classes still apply.
- Checked at 375, 768, 1280 and 1600px: no horizontal scrolling.

## 2026-12-17: Round 14: Spacing fix

### Prompt

```text
Start a new branch from main.

Fix spacing across the whole site:
1. Images and charts that come after a text section have about 200px of empty space above them (College-Town, Graduation Rates, Social Media, Appendicitis, and the Triage post). Reduce it so the gap above a figure matches the normal gap between sections (about 48px on desktop, 32px on phones).
2. Home page: the gap between the intro and "Experience" is about 320px. Reduce it to match the other section gaps.
3. Social Media page: "Work was split evenly across phases" appears twice. Remove it from the top line so it only appears in My role.

Measure the gaps on every page at 375 and 1440px afterward, and confirm no gap between content blocks is over about 100px. Don't change any other text. Add to AGENT_LOG.md. Open a pull request into main; don't merge.
```

### Decisions

- **Cause:** each page section had its own padding, and figures had an extra top margin, so the space added up to about 200px above figures and about 320px on the home page.
- **Fix:** sections no longer add their own vertical padding. Every block in `main` now has a 48px gap above it on desktop and 32px on phones, and the page has 64px (48px on phones) of space before the footer. The figure's extra top margin is gone.
- **Margins:** the `.wrap` and `.project-figure` rules set only left and right margins, so the spacing rule can set the top margin.
- **Duplicate sentence:** "Work was split evenly across phases." was removed from the Social Media top line. It remains in My role. No other text changed.
- **Measurement:** the gap between content blocks was measured at 375 and 1440px on all ten pages. Every gap is 48px or less on desktop and 56px or less on phones, except one 90px gap on the home page at 1440px. That gap is under the Education column, which is shorter than Experience. The two columns are side by side, so the shorter column ends higher.

## 2026-12-17: Round 15: Intro wording

### Prompt

```text
Start a new branch from main.

On the home page intro, change "Now I'm finishing my Master's in Business Analytics" to "Now I'm pursuing my Master's in Business Analytics". Don't change anything else. Add to AGENT_LOG.md. Open a pull request into main; don't merge.
```

### Decisions

- Only the phrase "finishing" was changed to "pursuing" in the home page intro. Nothing else changed.
