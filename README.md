# Homepage Demos

Demo homepages for local service companies (roofing, cleaning, landscaping, …), built to send prospective clients a live URL.

**Live gallery:** https://sctheise.github.io/homepage_demos/

## Running it locally

```
python -m http.server
```

then open http://localhost:8000

## Making a new demo

In Claude Code, from this folder:

```
/new-demo Client Name — trade and town, e.g. "house cleaning, Cedar Falls"
```

That copies the template, themes it for the trade, adds it to the gallery, pushes, and returns the live URL. See `CLAUDE.md` for the full workflow and rules.
