# Transfer desk prototype

A clickable prototype of an internal operations tool for handling UK investment transfers in and out (ISA, GIA and SIPP) on behalf of several client platforms.

**Live version:** https://jcjf-source.github.io/transfer-desk-prototype/ (once GitHub Pages is switched on, see below)

Or download the repo and open `index.html` in a browser. There is no build step or server. All platforms, providers, investors and results are made up, and changes are kept only in your browser.

The [plan](docs/PLAN.md) covers the design, the rules researched, the build order and open questions.

## What to try

- **Request 1042:** one request whose ISA, GIA and SIPP move at different speeds.
- **Request 1036:** a SIPP transfer out with amber scam flags that needs a client decision.
- **Request 1031:** a payment that its preparer cannot approve. Change "Working as" to see it.
- **Next working day:** moves the date on, so you can watch both clocks.

## Limits

This is for testing the process, not for real cases. It has no login, server, database or integrations. Regulatory deadlines, scam flags and checks are placeholders until compliance signs them off.

## Test

With [Playwright](https://playwright.dev) and its Chromium browser installed, run `node tests/smoke.js`. It prints `ok` or `FAIL` for each check.

## GitHub Pages

In **Settings → Pages**, under **Build and deployment**, set **Source** to **Deploy from a branch**, choose `main` and `/ (root)`, then **Save**. After that, every push to `main` updates the live version.
