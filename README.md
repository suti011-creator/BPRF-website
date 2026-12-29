# DBPRF website

Source for [dbprf.in](https://dbprf.in/), the website of the Dr. Bindeshwar Pathak Research Foundation.

It is a static site: plain HTML, CSS and JavaScript, with no framework, build step or database.

## Publishing

GitHub Pages serves the site from the `main` branch. **Anything pushed to `main` goes live automatically.**

1. Create a branch from `main`.
2. Make and check your changes.
3. Open a pull request and wait for DBPRF's approval before merging.

Do not delete or edit `CNAME`. It connects the site to the dbprf.in domain.

This repository is public. Do not commit passwords, private documents or personal data.

## Viewing the site locally

Open `index.html` in a browser, or run this in the project folder:

```
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Where things are

| Path | Contents |
|---|---|
| `index.html` | Home page |
| `pages/` | All other pages |
| `pages/theme-*.html` | The six research themes |
| `pages/policies.html` | Policy Library: cards, sanitation chain, contradictions section |
| `pages/policy-*.html` | One page per policy document |
| `css/style.css` | Styles for the whole site, including colours (at the top) |
| `css/policies.css` | Styles for the Policy Library only |
| `js/main.js` | Mobile menu, publication filters, contact form |
| `js/policies.js` | Policy Library search and filters |
| `images/`, `fonts/`, `documents/` | Images, fonts and documents |

## Things to know before editing

- **Menu and footer** are repeated in every HTML file. Change them in all files.
- **Policy titles and essences** appear on the policy's own page, on its card in `policies.html`, and on "Read alongside" cards on other policy pages. Update every copy.
- **Bibliography entries** appear in both `pages/research.html` and `pages/resources.html`, and some are also on the theme pages.

## Editing a policy page

1. Edit `pages/policy-<name>.html`.
2. If the title, issuer, year or essence changed, search the project for the old text and update each card.
3. Check the facts against the official document, and update "Status" and "Summary reviewed" in the side panel.

## Adding a policy page

1. Copy an existing `pages/policy-*.html` file and replace its content, including the `<title>` and description at the top.
2. Copy a card in `pages/policies.html` and update its text and link. Also set:
   - `data-cats`: one or more of `urban`, `rural`, `reuse`, `workers`, `gender`, `innovation`, separated by spaces
   - `data-search`: the words the search box should find, in lower case
3. Update the document count in `policies.html`. The script corrects it in the browser, but the written number is shown if JavaScript is off.
4. Link to the official document and check that the link opens.

## Content approval

"Why it matters for DBPRF's research" and "Read with care" speak for the Foundation. Please get DBPRF's approval before changing them.
