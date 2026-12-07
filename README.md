# TracKing website

The marketing site for TracKing, served at https://trackingreps.com by GitHub Pages (Jekyll).

## Pages

| Path | File |
| --- | --- |
| `/` | `index.html` |
| `/privacy/` | `privacy.md` |
| `/terms/` | `terms.md` |
| `/support/` | `support.md` |
| `/delete-account/` | `delete-account.md` |
| `/thanks/` | `thanks.md` (after a form is sent) |

Shared pieces live in `_includes/` (head, header, footer) and `_layouts/default.html`. Styles are in `assets/css/site.css`; fonts are self-hosted in `assets/fonts/`.

## Preview locally

```sh
gem install jekyll
jekyll serve
```

Then open http://localhost:4000.

## Forms

The beta and contact forms post to FormSubmit, which emails each submission to brandonburnsdev@gmail.com. The first submission sends a one-time confirmation email to that address; click it to turn the forms on.

## Keep in sync with the app

- The legal pages started as copies of `legal/` in the app repo. Change both together.
- The app's `LegalLinks.swift` should point at `https://trackingreps.com/terms/`, `/privacy/` and `/support/`.
- When the app is live, swap the "Join the beta" buttons for the App Store badge and add the Smart App Banner tag in `_includes/head.html`.

## Private notes

`private/` is in `.gitignore` and never gets pushed.
