[简体中文](https://github.com/chengshu228/chengshu228.github.io/blob/main/README.md)　|　[**English**](https://github.com/chengshu228/chengshu228.github.io/blob/main/README.en.md)

# Shu Cheng · Robotics and applied machine learning

This bilingual portfolio brings together service robot demonstrations, research papers, code and engineering notes. It serves static HTML, CSS and JavaScript.

[English site](https://chengshu228.github.io/en/) · [Chinese site](https://chengshu228.github.io/) · [Projects](https://chengshu228.github.io/en/projects/) · [Papers](https://chengshu228.github.io/en/papers/) · [Articles](https://chengshu228.github.io/en/articles/) · [GitHub profile](https://github.com/chengshu228)

## Three places to start

| Topic | Live example | Source |
| --- | --- | --- |
| Humanoid balance and control | [A dance sequence on the Unitree G1](https://chengshu228.github.io/en/projects/g1/) | [Project pages](projects/g1/) |
| Robot perception and manipulation | [Detecting, locating and picking up discarded objects](https://chengshu228.github.io/en/projects/arm/) | [Project pages](projects/arm/) |
| Water infrastructure | [Leak detection review and supplementary tables](https://chengshu228.github.io/en/papers/review/) | [Paper pages](papers/review/) |

## Where to edit

- [entries.js](entries.js) holds bilingual entries and research content. [app.js](app.js) renders the views and handles navigation and interaction.
- [index.html](index.html) is the landing page. [style.css](style.css) controls responsive layouts. [icons.js](icons.js) and [assets](assets/) supply icons and media.
- [Experience](experience/), [projects](projects/), [papers](papers/) and [articles](articles/) have dedicated page directories. English pages live under [en](en/).

## Preview the existing site

Run the following command in the repository root. This preview requires only Python.

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Open the [local site](http://127.0.0.1:8000/), switch languages and test a narrow screen. Follow a direct link to a detail page to check videos, images and external references.

## Rebuild both languages

After editing entries or shared layouts, run the [builder](scripts/build.cjs) to regenerate the pages, preview cards and [sitemap](sitemap.xml), then run the [site checks](scripts/check.cjs).

```bash
npm ci
npx playwright install chromium
npm run build
npm run check
```

If Chrome is already installed, set `CHROME_PATH` to its executable and skip the browser download. Check the [Chinese homepage](index.html), the [English homepage](en/index.html) and direct links to the updated pages before publishing.
