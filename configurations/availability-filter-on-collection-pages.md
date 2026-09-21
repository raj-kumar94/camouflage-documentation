---
description: >-
  Code snippets that extend Camouflage's "Hide sold-out products from collection
  pages" setting: tick the in-stock filter on page load, add the filter to search
  forms, and skip specific collections.
---

# 🔍 Availability filter on collection pages

{% hint style="warning" %}
**This page is for theme developers / agencies.** Most merchants never need it - if Camouflage isn't working on your theme, open the in-app chat or email raj@codecrux.dev and our team will set it up for you.
{% endhint %}

Most stores only need the built-in setting: in Camouflage go to **Setup > Advance Setup > Where Camouflage runs** and turn on **Hide sold-out products from collection pages**. Add the **Availability** filter in Shopify's **Search & Discovery** app first. Camouflage then adds Shopify's native availability filter (`filter.v.availability=1`) to collection links, so shoppers land on in-stock products.

The snippets below are useful when that default is not enough:

* **Tick the in-stock filter on page load** - your theme doesn't use collection links the usual way (for example, shoppers arrive from ads or an external menu), so the filter should be ticked on the collection page itself.
* **Add the filter to search forms** - you also want search results to show in-stock products only.
* **Skip specific collections** - some collections (for example "Pre-order" or "Archive") should keep showing sold-out products.

## Where to add these snippets

Send the snippet to our team via in-app chat or raj@codecrux.dev and we'll add it to your store. The CSS selector in the last section is set by our team.

## Tick the in-stock filter on page load

```javascript
document.addEventListener('hoos:script2loaded', () => {
  if (typeof window.CAMOUFLAGEE?.setInStockFilterOnLoad !== 'function') return;
  if (!window.location.search.includes('filter.v.availability')) {
    window.CAMOUFLAGEE.setInStockFilterOnLoad();
  }
});
```

`setInStockFilterOnLoad()` looks for the theme's `input[name="filter.v.availability"]` for about 4 seconds and clicks it once it appears.

## Add the availability filter to search forms

Update the selectors on the first line of the function to match your theme's search inputs.

```javascript
document.addEventListener('DOMContentLoaded', () => {
  const inputs = document.querySelectorAll('#SearchInput--mobile, #SearchInput--desktop, form.search-form .input-holder input[type="search"]');
  for (const input of inputs) {
    const form = input.closest('form');
    if (form && !form.querySelector('input[name="filter.v.availability"]')) {
      const newInput = document.createElement('input');
      newInput.name = 'filter.v.availability';
      newInput.value = '1';
      newInput.type = 'hidden';
      form.appendChild(newInput);
    }
  }
});
```

## Skip specific collections

By default every link containing `/collections/` gets the filter. To leave some collections out, use a CSS selector that excludes them (replace `collection1` and `collection2` with your collection handles):

```css
a[href*='/collections/']:not([href*='/collections/collection1']):not([href*='/collections/collection2'])
```

Send this selector to our team and we'll apply it to your store. If you are calling Camouflage from your own code instead, pass it to `setAvailabilityFilterInCollectionLinks`:

```javascript
document.addEventListener('hoos:script2loaded', () => {
  window.CAMOUFLAGEE.setAvailabilityFilterInCollectionLinks({
    selectorStr: "a[href*='/collections/']:not([href*='/collections/collection1'])",
    collection_link_delay: 500 // optional, in milliseconds
  });
});
```

Need help? Open the in-app chat or email raj@codecrux.dev.
