---
description: >-
  A MutationObserver snippet that re-runs
  window.CAMOUFLAGEE.startCamouflageProductGrid() when new product cards are
  added by AJAX pagination, "Load more" buttons or infinite scroll, so sold-out
  swatches are hidden on those cards too.
icon: grid
---

# Product Grid Pagination

{% hint style="warning" %}
**This page is for theme developers / agencies.** Most merchants never need it - if Camouflage isn't working on your theme, open the in-app chat or email raj@codecrux.dev and our team will set it up for you.
{% endhint %}

Camouflage hides sold-out swatches on the product cards that are on the page when it runs. If your collection page loads more products without a full page reload (infinite scroll, a "Load more" button, or AJAX pagination), the new cards arrive after Camouflage has finished, so their sold-out swatches stay visible.

This snippet waits for Camouflage's first grid run (`hoos:grid_executed`), then watches the product grid and runs Camouflage again whenever new cards are added.

## Where to add it

Send this code to our team via in-app chat or raj@codecrux.dev and we'll add it to your store.

## Re-run Camouflage when new product cards load

Replace `.product-grid` on the first line with the CSS selector of the element that directly contains the product cards.

```javascript
document.addEventListener('hoos:grid_executed', () => {
  const gridCSSSelector = '.product-grid'; // TODO: immediate container of the product cards
  const target = document.querySelector(gridCSSSelector);
  if (!target || target.dataset.camouflageObserved) return;
  target.dataset.camouflageObserved = 'true';

  const observer = new MutationObserver((mutationsList) => {
    const itemsAdded = mutationsList.some((mutation) =>
      mutation.type === 'childList' &&
      [...mutation.addedNodes].some((node) => node.nodeType === Node.ELEMENT_NODE)
    );
    if (itemsAdded) {
      window.CAMOUFLAGEE.startCamouflageProductGrid({});
    }
  });

  observer.observe(target, {
    childList: true, // observe direct children
    subtree: false   // IMPORTANT: do not observe deeper levels
  });
});
```

The `data-camouflage-observed` guard matters: `hoos:grid_executed` fires again after every re-run, and without the guard each run would add another observer.

Need help? Open the in-app chat or email raj@codecrux.dev.
