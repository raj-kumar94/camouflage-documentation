---
description: >-
  Connect Camouflage to a theme's quick view popup so sold-out variants are
  hidden there too: the initCamouflageQuickViewUsingProductHandle function, the
  window.hide_oos_quick_view configuration, and examples for popular themes and apps.
---

# ⚡ Quick View

{% hint style="warning" %}
**This page is for theme developers / agencies.** Most merchants never need it - if Camouflage isn't working on your theme, open the in-app chat or email raj@codecrux.dev and our team will set it up for you.
{% endhint %}

{% hint style="info" %}
**For merchants:** turn on **Apply to Quick View** in Camouflage under **Setup > Advance Setup > Where Camouflage runs**. It works on free Shopify 2.0 themes (Dawn, Refresh). Paid themes may need our help - chat with us.
{% endhint %}

A quick view is the popup variant picker that opens from a product card on collection pages. Camouflage needs to know when a quick view opens and which product it belongs to. Use one of the two methods below. The **Apply to Quick View** setting must be on for Camouflage to run on quick views.

{% hint style="info" %}
**Property name:** <mark style="color:blue;">**quick\_view**</mark>

Global property name: <mark style="color:blue;">`window.hide_oos_quick_view`</mark>
{% endhint %}

## Where to add the code

Send the configuration or code to our team via in-app chat or raj@codecrux.dev and we'll add it to your store.

## Method 1: Call Camouflage when the quick view opens

Call this function whenever a quick view opens or its trigger button is pressed:

```javascript
if (typeof window.CAMOUFLAGEE?.initCamouflageQuickViewUsingProductHandle === "function") {
  window.CAMOUFLAGEE.initCamouflageQuickViewUsingProductHandle({
    product_handle: '<current product handle or link>', // eg: iphone-15
    quick_view_variants_container: '<css selector for the quick view>' // eg: #quickview-product-123456789
  });
}
```

**Where**

`product_handle` (or `productHandle`) - The product's handle or URL.

`quick_view_variants_container` - CSS selector or element that uniquely identifies the quick view for this product. The tokens `{product_id}` and `{product_handle}` are replaced with the product's values.

`is_quick_view_cached` - Optional. If `true`, Camouflage runs only the first time a quick view opens for a product. Use it when the theme keeps the quick view in the page after closing it.

You can also pass `hide_oos_query_selectors` and `hide_oos_extras` when the quick view's picker is structured differently from the product page (see the Boost example below).

## Method 2: Configure Camouflage with window.hide\_oos\_quick\_view

Set `window.hide_oos_quick_view` and Camouflage watches for clicks on the quick view button by itself.

```javascript
window.hide_oos_quick_view = {
  "is_enabled": "yes",
  "quickview_body_container": "body",
  "quickview_elem_selector": "button.js-quick-add",
  "quick_view_variants_container": "quick-add-drawer",
  "product_handle_from_quick_elem": "",
  "product_handle_attribute": "data-product-url",
  "is_quick_view_cached": false
};
```

**Where**

`is_enabled` - If set to `yes`, Camouflage hides variants in quick views.

`quickview_body_container` - CSS selector of the element that contains all quick view buttons. Usually `body`.

`quickview_elem_selector` - CSS selector of the button or link that opens the quick view.

`product_handle_from_quick_elem` - Leave empty if the quick view button itself holds the product handle or URL. Otherwise, a JavaScript expression that finds the element holding it, where `quickTriggerElem` is the clicked button. Eg: `quickTriggerElem.closest('product-item').querySelector('a.product-title')`

`product_handle_attribute` - The attribute that holds the product's handle or URL. Eg: `href` or `data-product-url`

`quick_view_variants_container` - CSS selector of the quick view popup where the variant picker is. Supports `{product_id}` and `{product_handle}`.

`is_quick_view_cached` - See Method 1.

## Quick view configuration examples by theme

The JSON examples below are values for `window.hide_oos_quick_view` (Method 2). Theme versions change their HTML, so check the selectors against your theme.

### Symmetry

```json
{
  "is_enabled": "yes",
  "quickview_body_container": "#content",
  "quickview_elem_selector": "a.quickbuy-toggle",
  "quick_view_variants_container": ".product-block[data-product-id='{product_id}'] .quickbuy-container",
  "product_handle_from_quick_elem": "",
  "product_handle_attribute": "href",
  "is_quick_view_cached": false
}
```

### Turbo

```json
{
  "is_enabled": "yes",
  "quickview_body_container": "body",
  "quickview_elem_selector": "button.quick_shop",
  "quick_view_variants_container": "#quickshop",
  "product_handle_from_quick_elem": "",
  "product_handle_attribute": "data-url",
  "is_quick_view_cached": false
}
```

### Showcase

```json
{
  "is_enabled": "yes",
  "quickview_body_container": "body",
  "quickview_elem_selector": "a.cc-quick-buy-btn",
  "quick_view_variants_container": "#quick-buy-modal",
  "product_handle_from_quick_elem": "",
  "product_handle_attribute": "href",
  "is_quick_view_cached": false
}
```

### Enterprise

```json
{
  "is_enabled": "yes",
  "quickview_body_container": "body",
  "quickview_elem_selector": "button.js-quick-add",
  "quick_view_variants_container": "quick-add-drawer",
  "product_handle_from_quick_elem": "",
  "product_handle_attribute": "data-product-url",
  "is_quick_view_cached": false
}
```

### Palo Alto

```json
{
  "is_enabled": "yes",
  "quickview_body_container": "body",
  "quickview_elem_selector": "a[data-button-quick-view]",
  "quick_view_variants_container": ".popup-quick-view__wrapper",
  "product_handle_from_quick_elem": "",
  "product_handle_attribute": "href",
  "is_quick_view_cached": false
}
```

### Influence

```json
{
    "is_enabled": "yes",
    "quickview_body_container": "collection-grid, .section-collection-grid",
    "quickview_elem_selector": "armada-modal-open button",
    "quick_view_variants_container": "armada-modal[data-modal-id^='quick-view--{product_id}--template']",
    "product_handle_from_quick_elem": "quickTriggerElem.closest('product-card').querySelector('a')",
    "product_handle_attribute": "href",
    "is_quick_view_cached": false
}
```

### Avone

```json
{
  "is_enabled": "yes",
  "quickview_body_container": "body",
  "quickview_elem_selector": "a.quick-view",
  "quick_view_variants_container": "#content_quickview",
  "product_handle_from_quick_elem": "",
  "product_handle_attribute": "href",
  "is_quick_view_cached": false
}
```

### Impulse

```javascript
document.addEventListener('quickview:open', function(evt) {
    const productId = evt.detail.productId;

    const productHandleElem = document.querySelector(`.grid__item[data-product-id="${productId}"]`);
    if (!productHandleElem) {
        return;
    }

    const productHandle = productHandleElem.getAttribute('data-product-handle');

    window.CAMOUFLAGEE.initCamouflageQuickViewUsingProductHandle({
        productHandle,
        quick_view_variants_container: document.getElementById(`QuickShopModal-${productId}`),
        is_quick_view_cached: true
    });
});
```

### Be Yours

Be Yours places the variant picker right next to the quick view button, so the container is found from the clicked element with a click handler instead of a config object.

```javascript
document.addEventListener('DOMContentLoaded', () => {
  const container = document.querySelector('#ProductGridContainer') || document.body;

  container.addEventListener('click', (event) => {
    const quickTriggerElem = event.target.closest('quick-view-drawer .quick-view__summary');
    if (!quickTriggerElem) return;

    const productHandleElem = quickTriggerElem.parentElement.querySelector('.quick-view');
    const productUrl = productHandleElem?.getAttribute('data-product-url');
    if (!productUrl) return;

    window.CAMOUFLAGEE.initCamouflageQuickViewUsingProductHandle({
      productHandle: productUrl.split('/').pop().split('?')[0],
      quick_view_variants_container: productHandleElem.parentElement,
      is_quick_view_cached: false,
    });
  });
});
```

### Woodstock

```json
{
    "is_enabled": "yes",
    "quickview_body_container": "#content",
    "quickview_elem_selector": "button.quick-add__submit",
    "quick_view_variants_container": "#QuickAddDrawer",
    "product_handle_from_quick_elem": "",
    "product_handle_attribute": "data-product-url",
    "is_quick_view_cached": false
}
```

### Reformation

```json
{
    "is_enabled": "yes",
    "quickview_body_container": "body",
    "quickview_elem_selector": "quick-view.product-card--add-to-cart-button",
    "quick_view_variants_container": "#Product-Drawer",
    "product_handle_from_quick_elem": "",
    "product_handle_attribute": "data-product-handle",
    "is_quick_view_cached": false
}
```

### Shella

```json
{
    "is_enabled": "yes",
    "quickview_body_container": "body",
    "quickview_elem_selector": "a.button-quick-view",
    "quick_view_variants_container": ".popup-quick-view",
    "product_handle_from_quick_elem": "quickTriggerElem.closest('.product-collection__wrapper').querySelector('.product-collection__title a')",
    "product_handle_attribute": "href",
    "is_quick_view_cached": false
}
```

### Stiletto

```json
{
    "is_enabled": "yes",
    "quickview_body_container": "#content",
    "quickview_elem_selector": "button[data-quick-shop-trigger='quick-view']",
    "quick_view_variants_container": ".quick-product--wrap",
    "product_handle_from_quick_elem": "",
    "product_handle_attribute": "data-product-url",
    "is_quick_view_cached": false
}
```

## Fire your own quick view event from the theme

Useful when your theme opens quick views with its own JavaScript and has no event Camouflage can listen for.

### Step 1: Dispatch an event where the theme opens the quick view

```javascript
// inside the theme's quick view open handler (evt is the click event)
const camouflageProductHandle = evt.target.closest('.grid-product')?.getAttribute('data-product-handle');
const camouflageProductId = evt.target.closest('.grid-product')?.getAttribute('data-product-id');
const camouflageVariantContainer = document.getElementById(`QuickShopModal-${camouflageProductId}`);
document.dispatchEvent(new CustomEvent('camouflage:theme-quickview-open', {
  detail: { productHandle: camouflageProductHandle, variantsContainer: camouflageVariantContainer }
}));
```

### Step 2: Start Camouflage when the event fires

```javascript
document.addEventListener('camouflage:theme-quickview-open', (event) => {
  const { productHandle, variantsContainer } = event.detail;
  if (!variantsContainer || !productHandle) return;
  if (typeof window.CAMOUFLAGEE?.initCamouflageQuickViewUsingProductHandle === 'function') {
    window.CAMOUFLAGEE.initCamouflageQuickViewUsingProductHandle({
      productHandle: productHandle,
      quick_view_variants_container: variantsContainer,
      is_quick_view_cached: false
    });
  }
});
```

{% hint style="info" %}
Use your own event name as above. `hoos:quickview` is handled by Camouflage in a different way (see [Global Functions & Events](../fundamentals/events/README.md)).
{% endhint %}

## App integrations

### qikify Quick View Popups

qikify renders its quick view with a dropdown, so the selectors are passed with the call.

```javascript
const qikifySelectors = {
  "selector_type": "select",
  "input_selector": "select",
  "field_selector": ".qview-variants .qview-fields select",
  "mainContainer": "body"
};

document.addEventListener('qview-after-open', (event) => {
  window.CAMOUFLAGEE.initCamouflageQuickViewUsingProductHandle({
    productHandle: event.detail.handle,
    quick_view_variants_container: '.qview-variants .qview-fields',
    is_quick_view_cached: false,
    hide_oos_query_selectors: qikifySelectors
  });
});
```

### qikify quick view opened from the navigation menu

Same as above, but the quick view buttons are on product cards (`.qview-button`) and in the menu (`.tmenu_product_quickview`), so the handle is read from the clicked element.

```javascript
const startCamouflageQikify = (buttonSelector, linkSelector, handleAttribute) => {
  document.querySelectorAll(buttonSelector).forEach((button) => {
    button.addEventListener('click', (event) => {
      const handleItem = event.target.closest(linkSelector);
      if (!handleItem) return;
      window.CAMOUFLAGEE.initCamouflageQuickViewUsingProductHandle({
        productHandle: handleItem.getAttribute(handleAttribute).split('?')[0].split('/').pop(),
        quick_view_variants_container: '.qview-variants .qview-fields',
        is_quick_view_cached: false,
        hide_oos_query_selectors: {
          "selector_type": "select",
          "input_selector": "select",
          "field_selector": ".qview-variants .qview-fields select",
          "mainContainer": "body"
        }
      });
    });
  });
};

document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    startCamouflageQikify('.qview-button', '.card__inner', 'data-href'); // product cards
    startCamouflageQikify('.tmenu_product_quickview', 'a.tmenu_item_link', 'href'); // navigation menu
  }, 1000);
});
```

### Boost app

```javascript
document.addEventListener('DOMContentLoaded', () => {
  document.body.addEventListener('click', (event) => {
    let mainContainer = ".boost-sd__quick-view-product-info";
    let quickTriggerElem = event.target.closest('button.boost-sd__btn-quick-view');
    if (!quickTriggerElem) {
      quickTriggerElem = event.target.closest('button.boost-sd__button');
      if (quickTriggerElem && quickTriggerElem.textContent?.trim()?.toLowerCase() === 'select options') {
        mainContainer = ".boost-sd__popup-select-option-container";
      } else {
        return;
      }
    }
    const productHandle = quickTriggerElem.closest('a.boost-sd__product-link')?.href;
    if (!productHandle) return;

    if (typeof window.CAMOUFLAGEE?.initCamouflageQuickViewUsingProductHandle === "function") {
      window.CAMOUFLAGEE.initCamouflageQuickViewUsingProductHandle({
        productHandle: productHandle,
        quick_view_variants_container: mainContainer,
        is_quick_view_cached: false,
        hide_oos_query_selectors: {
          "selector_type": "radio",
          "input_selector": "radio",
          "field_selector": ".boost-sd__product-swatch",
          "mainContainer": mainContainer
        }
      });
    }
  });
});
```

Need help? Open the in-app chat or email raj@codecrux.dev.
