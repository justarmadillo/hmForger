# Forger

`7.0.0_0/` is the extension folder. Edit and load it directly. It contains `manifest.json` and does not require a build step.

## Load the extension

1. Open `brave://extensions` in Brave, `chrome://extensions` in Chrome, or `edge://extensions` in Edge.
2. Turn on **Developer mode**, choose **Load unpacked**, and select `7.0.0_0/`.
3. After changing the code, click **Reload** on the Forger extension card. Refresh any open Amazon tabs to pick up changes to the research tools.

## Dashboard

Use **New research** to prepare keywords and filters. **Current research** shows the open search and its results at full width. **Saved research** lists previous runs. **Settings** holds keyword exclusions, search filter management and the database folder button. Switching views keeps draft keywords and result filters in the open tab.

The dashboard restores the last run you opened or started. If that run is unavailable, it opens the newest saved run. Paused scans stay paused.

**Repeated words** shows words found in at least two filtered listings across all pages. A title and brand containing the same word count as one listing. Click a word to filter out those listings, or click an excluded term to restore it. Searching this word list leaves the products unchanged.

Apply your filters and sort order, then click **View images** or a thumbnail. The viewer saves the current shirt and filters as you browse. Click **Resume images** to return to that shirt. Each run remembers a separate position for every combination of filters and sort order. The counter shows your position in the current results, so removing shirts or changing ranks can change it.

On Windows, run `./windows/install-folder-helper.ps1` in PowerShell once per user to enable **Open local database folder**. The installer builds the helper in `%LOCALAPPDATA%\Forger\FolderHelper` and registers it for Brave, Chrome and Edge under the current user. Allow native messaging when you first click the button.

The helper opens Forger's `Local Extension Settings` directory in Explorer. It uses standard browser data locations and asks for a profile if several contain Forger data. The browser manages these files. Avoid editing them directly.

## Visual review with Codex

1. Reload the extension and refresh the dashboard. Apply the desired filters and click **Export for Codex**. Save the ZIP in `AI Review\Incoming` inside this project. If your browser downloads automatically, move it there. Keep the dashboard open until the export finishes.
2. Open this project in Codex Desktop and type **Review latest**. The review uses local Python 3 with Pillow and the images in the ZIP. Large batches can resume from the saved progress. See [review instructions](<AI Review/Instructions.md>).
3. Open the same run and click **Import AI Results**. Choose the completed JSON from `AI Review\Results`. Long Tail opens automatically. Switch the AI review filter to Manual Review, Excluded or All listings. Counts reflect the other active filters. Reviews accumulate within a run and importing again updates the included ASINs.

Run `python "AI Review/test_workflow.py"` for the offline integration test. It uses Chrome, Playwright and Pillow with sample data.

## Find the research code

- `7.0.0_0/dashboard.js` and `7.0.0_0/dashboard-results.js` handle dashboard runs and results.
- `7.0.0_0/research-page.js` parses Amazon search cards. `7.0.0_0/research-search.js` and `7.0.0_0/research-range.js` handle research on Amazon pages.
- `7.0.0_0/research-keyword-skips.js` handles title and brand matching.

The `*.bundle.js` files are formatted for easier reading. They still contain bundled modules and shortened variable names.
