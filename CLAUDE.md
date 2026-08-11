# Homepage Demos — working rules

Demo homepages for local service companies. One repo, all demos, deployed by GitHub Pages from `main` (root). Live at `https://sctheise.github.io/homepage_demos/<client_folder>/`.

## Architecture rule (the one that matters)

- **Components and their styles live once** in `shared/css/base.css`, exposed as CSS custom properties (tokens) on `:root`.
- **Each client folder contains only** `index.html` (copied from `_template/`, copy customized) and `theme.css` (token overrides: brand colors, fonts, `--hero-image`).
- Never fork component CSS into a client folder. If a demo needs a new component, add it to `shared/css/base.css` and add a preview to `design_system/`.

## Folders

- `_template/` — the master homepage. Improvements that should benefit all future demos go here.
- `design_system/` — one preview HTML per component, first line `<!-- @dsCard group="…" -->`. These sync to the "Homepage Demos" project on claude.ai/design via the DesignSync tool (list_files → finalize_plan → write_files with localPath). Re-sync after changing `shared/css/base.css` or any preview.
- `<client_name>/` — snake_case, matches the URL slug.

## Conventions

- All asset links from client folders are relative: `../shared/css/base.css`, `../shared/js/main.js`.
- Demos are public: fictional-ish placeholder phone numbers `(555) 555-01xx` and no real client private info until a client signs.
- Contact forms are stubs (see `shared/js/main.js`) — they never send data.
- After adding a demo, add its card between `<!-- demo-list:start -->` and `<!-- demo-list:end -->` in the root `index.html`.
- Push to `main` deploys automatically; the URL updates in ~1 minute.

## New demo

Use `/new-demo` (see `.claude/commands/new-demo.md`). It handles copy, theme, gallery, commit, push, and returns the shareable URL.
