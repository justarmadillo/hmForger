# Forger

`7.0.0_0/` is the extension folder. Edit and load it directly. It contains `manifest.json` and does not require a build step.

## Load the extension

1. Open `brave://extensions` in Brave, `chrome://extensions` in Chrome, or `edge://extensions` in Edge.
2. Turn on **Developer mode**, choose **Load unpacked**, and select `7.0.0_0/`.
3. After changing the code, click **Reload** on the Forger extension card. Refresh any open Amazon tabs to pick up changes to the research tools.

## Find the research code

- `7.0.0_0/dashboard.js` and `7.0.0_0/dashboard-results.js` handle dashboard runs and results.
- `7.0.0_0/research-page.js` parses Amazon search cards. `7.0.0_0/research-search.js` and `7.0.0_0/research-range.js` handle research on Amazon pages.
- `7.0.0_0/research-keyword-skips.js` handles title and brand matching.

The `*.bundle.js` files are formatted for easier reading. They still contain bundled modules and shortened variable names.
