# Krithi Kandury

Portfolio of Krithi Kandury, a Master's student in Business Analytics at the University of Illinois Urbana-Champaign, with data analytics projects and writing.

**Live site: [krithik1-ux.github.io/portfolio](https://krithik1-ux.github.io/portfolio/)**

## What's on the site

- **About:** the home page, with experience, education, tools and contact details.
- **Work:** five data projects, each with its own page:
  - College-Town Home Sales Analysis
  - Graduation Rates Analysis
  - Social Media Engagement: LinkedIn and Instagram
  - Avicenna Community Health Center: Community Needs Analysis
  - Predicting Pediatric Appendicitis with Machine Learning
- **Writing:** three blog posts:
  - Triage Under Pressure: What Auto Claims Taught Me About Decision-Making
  - Making Messy Data Fit: Lessons from Building Education Reports
  - What I Learned Directing an AI Coding Agent

## How it was built

The site is plain HTML, CSS and JavaScript with no build step. GitHub Pages publishes it from the `main` branch.

I built it by directing Claude Code over several pull requests. Each round of changes was made on its own branch and opened as a pull request into `main`. [`AGENT_LOG.md`](AGENT_LOG.md) records each round of work: the prompt, the decisions made, and what was checked.

## Folder layout

```
index.html          Home page (About)
work.html           Work page: data projects and writing
about.html          Redirects to the home page
projects/           One page per data project
blog/               One page per blog post
css/style.css       Styles
js/nav.js           Mobile menu
assets/             Covers, screenshots, charts and the favicon
AGENT_LOG.md        Log of each round of work
```
