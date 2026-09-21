---
description: >-
  Reference for every hoos:* event Camouflage dispatches on document, when each
  one fires and what event.detail contains, with a copy-paste listener for each.
---

# 🤝 Events

{% hint style="warning" %}
**This page is for theme developers / agencies.** Most merchants never need it - if Camouflage isn't working on your theme, open the in-app chat or email raj@codecrux.dev and our team will set it up for you.
{% endhint %}

{% hint style="info" %}
**All events are dispatched on `document`, and their data is in `event.detail`.** Every event name starts with `hoos:`.
{% endhint %}

Listen to these events when your theme needs to react to Camouflage, for example to disable the Add to cart button when every variant is sold out, or to restart Camouflage after your theme re-renders something. Send the code to our team via in-app chat or raj@codecrux.dev and we'll add it to your store.

## Overview

| Event | When it fires | `event.detail` |
| --- | --- | --- |
| `hoos:scriptloaded` | Product page script loaded, `window.initCamouflage` is available | `{ currentTime }` |
| `hoos:script2loaded` | Global script loaded, `window.CAMOUFLAGEE` grid / quick view / filter functions are available | `{ currentTime }` |
| `hoos:camouflage_params_built` | Product page parameters built, just before Camouflage starts | the parameters object |
| `hoos:prepared` | Camouflage found the variant picker | `hoosObj` |
| `hoos:executed` | Camouflage finished hiding variants in a picker | `hoosObj` |
| `hoos:alldisabled` | No variant of the product can be selected | `hoosObj` |
| `hoos:variantchanged` | Camouflage updated the selected variant | `{ currentVariant, hoosObj }` |
| `hoos:optionclicked` | Camouflage clicked an option to select an available variant (some picker types) | `{ clickedElem, hoosObj }` |
| `hoos:labelhideshow` | An option was hidden or shown | `'hide'` or `'show'` |
| `hoos:collection_swatch_executed` | Swatches on one collection product card were processed | `{ productGridItem, camouflageProductGridConfig, handle, swatches, availableVariants, product }` |
| `hoos:grid_executed` | A whole collection product grid was processed | `{ product_cards, product_grid }` |
| `hoos:collection_filter_checked` | Camouflage ticked the theme's in-stock filter | the availability filter input element |
| `hoos:quickview` | Not dispatched by Camouflage - you fire it after registering it with `startQuickViewFromEvent` | see [Global Functions & Events](README.md) |

## hoos:scriptloaded

```javascript
document.addEventListener('hoos:scriptloaded', (event) => {
  const { currentTime } = event.detail;
});
```

## hoos:script2loaded

```javascript
document.addEventListener('hoos:script2loaded', (event) => {
  const { currentTime } = event.detail;
  // window.CAMOUFLAGEE.startCamouflageProductGrid etc. can be called from here
});
```

## hoos:camouflage\_params\_built

Run Camouflage with the same parameters (for example on a second picker):

```javascript
document.addEventListener('hoos:camouflage_params_built', (event) => {
  const camouflageParams = event.detail;
  window.initCamouflage(camouflageParams);
});
```

## hoos:prepared

```javascript
document.addEventListener('hoos:prepared', (event) => {
  const hoosObj = event.detail;
});
```

## hoos:executed

```javascript
document.addEventListener('hoos:executed', (event) => {
  const hoosObj = event.detail;
});
```

## hoos:alldisabled

Disable the Add to cart button when nothing can be bought:

```javascript
document.addEventListener('hoos:alldisabled', (event) => {
  const hoosObj = event.detail;
  const addBtn = hoosObj.mainContainer.querySelector('[name="add"]') || document.querySelector('[name="add"]');
  if (addBtn) {
    addBtn.disabled = true;
  }
});
```

## hoos:variantchanged

```javascript
document.addEventListener('hoos:variantchanged', (event) => {
  const { currentVariant, hoosObj } = event.detail;
});
```

## hoos:optionclicked

```javascript
document.addEventListener('hoos:optionclicked', (event) => {
  const { clickedElem, hoosObj } = event.detail;
});
```

## hoos:labelhideshow

```javascript
document.addEventListener('hoos:labelhideshow', (event) => {
  const action = event.detail; // 'hide' or 'show'
});
```

## hoos:collection\_swatch\_executed

```javascript
document.addEventListener('hoos:collection_swatch_executed', (event) => {
  const { productGridItem, camouflageProductGridConfig, handle, swatches, availableVariants, product } = event.detail;
});
```

## hoos:grid\_executed

```javascript
document.addEventListener('hoos:grid_executed', (event) => {
  const { product_cards, product_grid } = event.detail;
});
```

## hoos:collection\_filter\_checked

```javascript
document.addEventListener('hoos:collection_filter_checked', (event) => {
  const availabilityInput = event.detail;
});
```

Need help? Open the in-app chat or email raj@codecrux.dev.
