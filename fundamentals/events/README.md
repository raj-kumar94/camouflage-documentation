---
description: >-
  Camouflage's public JavaScript API for theme developers: the hoos:* events it
  dispatches on document (with their event.detail payloads) and the global
  functions and hooks you can call or override.
---

# 🛠️ Global Functions & Events

{% hint style="warning" %}
**This page is for theme developers / agencies.** Most merchants never need it - if Camouflage isn't working on your theme, open the in-app chat or email raj@codecrux.dev and our team will set it up for you.
{% endhint %}

Camouflage announces what it is doing through `hoos:*` events, and lets you change its behaviour through global functions. Use them when your theme needs to react to Camouflage (for example, disable the Add to cart button when every variant is sold out) or feed it data it can't find on its own.

* All events are dispatched on `document`, and their data is in `event.detail`.
* Every event name starts with `hoos:`. A listener for `executed` without the prefix never fires.
* For functions and hooks, see [Global functions](global-functions.md).

## Where to add listeners

Send the code to our team via in-app chat or raj@codecrux.dev and we'll add it to your store.

## Loading events

<details>

<summary>hoos:scriptloaded - the product page script has loaded</summary>

Fires once the main variant picker script is ready and `window.initCamouflage` exists.

{% code lineNumbers="true" %}
```javascript
document.addEventListener('hoos:scriptloaded', (event) => {
  const { currentTime } = event.detail; // timestamp in milliseconds
});
```
{% endcode %}

</details>

<details>

<summary>hoos:script2loaded - the global script has loaded</summary>

Fires once the global script (collection grids, quick views, featured products, availability filter) is ready and its `window.CAMOUFLAGEE` functions exist. Wait for this event before calling `window.CAMOUFLAGEE.initCamouflageQuickViewUsingProductHandle`, `startCamouflageProductGrid` or `setInStockFilterOnLoad`.

{% code lineNumbers="true" %}
```javascript
document.addEventListener('hoos:script2loaded', (event) => {
  const { currentTime } = event.detail; // timestamp in milliseconds
});
```
{% endcode %}

</details>

<details>

<summary>hoos:camouflage_params_built - product page parameters are ready</summary>

Fires on the product page before Camouflage starts, with the parameters it will run with (`event.detail`). You can pass these to `window.initCamouflage` to run Camouflage a second time on another picker, such as a sticky add-to-cart bar.

{% code lineNumbers="true" %}
```javascript
document.addEventListener('hoos:camouflage_params_built', (event) => {
  const camouflageParams = event.detail;
  // e.g. run Camouflage on a second variant picker
  // window.initCamouflage({ ...camouflageParams, hide_oos_query_selectors: { ... } });
});
```
{% endcode %}

</details>

## Product page events

<details>

<summary>hoos:prepared - Camouflage has found the variant picker</summary>

Fires after Camouflage finds the variant picker (`hoosObj.mainContainer`), before it reads the options and hides anything.

{% code lineNumbers="true" %}
```javascript
document.addEventListener('hoos:prepared', (event) => {
  const hoosObj = event.detail; // Camouflage's data for this picker
});
```
{% endcode %}

</details>

<details>

<summary>hoos:executed - Camouflage has finished hiding variants</summary>

Fires once per variant picker after hiding is applied. `hoosObj.mainContainer` is the picker, `hoosObj.product` the product and `hoosObj.selectors` the option elements.

{% code lineNumbers="true" %}
```javascript
document.addEventListener('hoos:executed', (event) => {
  const hoosObj = event.detail;
});
```
{% endcode %}

</details>

<details>

<summary>hoos:alldisabled - every variant is unavailable</summary>

Fires when no variant of the product can be selected. Useful for disabling the Add to cart button.

{% code lineNumbers="true" %}
```javascript
document.addEventListener('hoos:alldisabled', (event) => {
  const hoosObj = event.detail;
  const addBtn = hoosObj.mainContainer.querySelector('[name="add"]') || document.querySelector('[name="add"]');
  if (addBtn) {
    addBtn.disabled = true;
  }
});
```
{% endcode %}

</details>

<details>

<summary>hoos:variantchanged - the selected variant was updated</summary>

Fires when Camouflage updates the selected variant, for example after moving the selection away from a hidden variant.

{% code lineNumbers="true" %}
```javascript
document.addEventListener('hoos:variantchanged', (event) => {
  const { currentVariant, hoosObj } = event.detail;
});
```
{% endcode %}

</details>

<details>

<summary>hoos:optionclicked - Camouflage clicked an option for the shopper</summary>

Fires on some picker types when Camouflage clicks an option label to select an available variant.

{% code lineNumbers="true" %}
```javascript
document.addEventListener('hoos:optionclicked', (event) => {
  const { clickedElem, hoosObj } = event.detail;
});
```
{% endcode %}

</details>

<details>

<summary>hoos:labelhideshow - an option was hidden or shown</summary>

Fires every time Camouflage hides or shows an option.

{% code lineNumbers="true" %}
```javascript
document.addEventListener('hoos:labelhideshow', (event) => {
  const action = event.detail; // 'hide' or 'show'
});
```
{% endcode %}

</details>

## Collection page events

<details>

<summary>hoos:collection_swatch_executed - swatches on one product card were processed</summary>

Fires once per product card after its sold-out swatches are hidden.

{% code lineNumbers="true" %}
```javascript
document.addEventListener('hoos:collection_swatch_executed', (event) => {
  const {
    productGridItem,             // the product card element
    camouflageProductGridConfig, // the grid configuration in use
    handle,                      // product handle
    swatches,                    // the swatch elements found in the card
    availableVariants,           // variants that stay visible
    product,                     // product data
  } = event.detail;
});
```
{% endcode %}

</details>

<details>

<summary>hoos:grid_executed - a whole product grid was processed</summary>

Fires after Camouflage has processed every card in a grid. It fires again each time `startCamouflageProductGrid` runs.

{% code lineNumbers="true" %}
```javascript
document.addEventListener('hoos:grid_executed', (event) => {
  const { product_cards, product_grid } = event.detail; // card elements, grid configuration
});
```
{% endcode %}

</details>

<details>

<summary>hoos:collection_filter_checked - the in-stock filter was ticked</summary>

Fires when Camouflage ticks the theme's availability filter on page load (see [Availability filter on collection pages](../../configurations/availability-filter-on-collection-pages.md)).

{% code lineNumbers="true" %}
```javascript
document.addEventListener('hoos:collection_filter_checked', (event) => {
  const availabilityInput = event.detail; // the filter.v.availability input element
});
```
{% endcode %}

</details>

## Quick view event

<details>

<summary>hoos:quickview - an event you fire to start Camouflage on a quick view</summary>

Unlike the events above, Camouflage listens for `hoos:quickview` instead of dispatching it, and only after you register it with `startQuickViewFromEvent`. Camouflage reads `productHandle` and `mainContainer` from the element the event is dispatched on (`event.target`), so dispatch it from that element with `bubbles: true`.

{% code lineNumbers="true" %}
```javascript
// 1. register once
document.addEventListener('hoos:script2loaded', () => {
  window.CAMOUFLAGEE.startQuickViewFromEvent('hoos:quickview', document);
});

// 2. when your quick view opens
const quickViewElem = document.querySelector('#quick-view-modal'); // TODO: your quick view element
quickViewElem.productHandle = 'my-product-handle';
quickViewElem.mainContainer = quickViewElem; // element or CSS selector holding the variant picker
quickViewElem.dispatchEvent(new CustomEvent('hoos:quickview', { bubbles: true }));
```
{% endcode %}

In most cases calling `window.CAMOUFLAGEE.initCamouflageQuickViewUsingProductHandle` directly is simpler - see [Quick View](../../configurations/quick-view.md).

</details>

Need help? Open the in-app chat or email raj@codecrux.dev.
