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
