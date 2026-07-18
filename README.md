# FunnelIQ Static Multi-Page Demo Site

This is a real multi-page static website for testing FunnelIQ.

Use it when you want to test:

- normal browser page loads
- referrers between pages
- page view events on each HTML document
- form submit events
- button click events
- custom events for pricing, checkout, failure, and trial success

## Add your tracking key

Replace `ft_live_REPLACE_WITH_YOUR_PROJECT_KEY` in every HTML file:

```bash
rg "ft_live_REPLACE_WITH_YOUR_PROJECT_KEY"
```

Pages:

- `index.html`
- `features.html`
- `pricing.html`
- `demo.html`
- `signup.html`
- `checkout.html`
- `success.html`

## Run

From this folder:

```bash
python3 -m http.server 8088
```

Open:

```text
http://localhost:8088
```

## Suggested funnel

```text
Homepage viewed
→ Pricing viewed
→ Plan selected
→ Checkout started
→ Trial started
```

Suggested conditions:

| Step | Condition |
| ---- | --------- |
| Homepage viewed | Page path contains `/index.html` or page URL equals `http://localhost:8088/` |
| Pricing viewed | Page path contains `/pricing.html` |
| Plan selected | Custom event `pricing_plan_selected` |
| Checkout started | Custom event `checkout_started` |
| Trial started | Custom event `trial_started` |

Optional drop-off/friction event:

```text
checkout_failed
```

## Tip

If you previously loaded the demo with the placeholder key, clear old queued
placeholder events:

```js
Object.keys(localStorage)
  .filter((key) => key.includes('funneliq:ft_live_REPLACE_WITH_YOUR_PROJECT_KEY'))
  .forEach((key) => localStorage.removeItem(key));
```
