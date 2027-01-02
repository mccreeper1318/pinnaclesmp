# Pinnacle SMP Website

The official [Pinnacle SMP site](https://www.pinnaclesmp.org/) uses plain HTML, CSS and JavaScript. No build step is required.

## Local development and review

Run `python3 -m http.server 8000` at the repository root and open [localhost:8000](http://localhost:8000/). Keep internal links and image paths relative so they work in a subdirectory too.

When you open a pull request, `.github/workflows/pr-preview.yml` publishes a temporary copy under `/pr-preview/pr-<number>/`. Check the preview link on the PR. Test both themes, narrow screens, gallery navigation and a shared profile link. Pushes to `main` deploy the production site through `.github/workflows/deploy-pages.yml`.

## Site content

- Edit the shared navigation and footer in `assets/theme.js` and both color themes in `assets/theme.css`.
- Add an article as a standalone HTML page and prepend its entry to `assets/js/news.js`. The home page shows the first three stories. Edit upcoming events in `index.html`.
- Edit Help articles, FAQ flags and plugin versions in `assets/js/help-topics.js`. Keep IDs stable for shared links. After adding topics or articles or changing titles, run `node scripts/help-pages.mjs` and commit the generated pages. Existing FAQ and Plugin Wiki URLs redirect to Help.
- Season 11 and 12 galleries use Cloudinary. The gallery links to the full archives. The Links page explains the temporary SquareMap outage.
- Server status on the Members and Season 12 pages uses `assets/major-content.js`. The footer clock uses Eastern time.

## Members and PinnacleStats

Edit `assets/js/members.js` to update names, roles, aliases and head filenames. Image names in `assets/player_heads/` are case-sensitive. The roster count includes de-whitelisted players and excludes banned players. Select the Banned filter to see them separately.

Share a link like [McCreeper1318](members.html#members/McCreeper1318) to open the profile over the roster. Existing links such as `profiles/index.html?player=McCreeper1318` still open the same player. The dialog and statistics tabs are in `assets/js/profile-stats.js` and `assets/profiles.css`.

PinnacleStats maintains `assets/player-stats/`. The viewer reads published player JSON, keeps the embedded snapshot as a fallback, and flags records older than 14 days. For a published filename with different capitalization, set the member's `statsName` to the exact player name. Members without records still have profiles.

## Restore the standard logo after New Year 2027

In `assets/branding.js`, change `brandName` from `'pinnacle-new-year-2027'` to `'pinnacle-logo'`. This switches the home and About images, header, footer and browser icon together. Keep both WebP originals in `assets/images/` and the matching PNG sizes in `assets/images/brand/`.

Pinnacle SMP is not affiliated with or endorsed by Mojang Studios or Microsoft.
