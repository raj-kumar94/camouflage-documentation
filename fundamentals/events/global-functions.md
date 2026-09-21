---
description: >-
  Reference for Camouflage's global JavaScript functions (window.initCamouflage
  and window.CAMOUFLAGEE.*) and the window.camouflage* hooks you can define to
  change product data, selectors, quick views, collection grids, prices and
  image hiding.
---

# 🌐 Global functions

{% hint style="warning" %}
**This page is for theme developers / agencies.** Most merchants never need it - if Camouflage isn't working on your theme, open the in-app chat or email raj@codecrux.dev and our team will set it up for you.
{% endhint %}

{% hint style="info" %}
Camouflage's functions are attached either to `window` or to the <mark style="color:blue;">`window.CAMOUFLAGEE`</mark> object.

* **Functions** (for example `window.CAMOUFLAGEE.startCamouflageProductGrid`) are provided by Camouflage - you call them.
* **Hooks** (for example `window.getCamouflageProduct`) are functions you define - Camouflage calls them at a specific moment if they exist.
{% endhint %}

Product page functions exist after `hoos:scriptloaded`. Collection, quick view and filter functions exist after `hoos:script2loaded`. See [Events](README.md).

Send your code to our team via in-app chat or raj@codecrux.dev and we'll add it to your store. Define hooks before Camouflage runs.

## 1. Variant hiders (product page)

### window.initCamouflage

Runs Camouflage on a variant picker. The easiest way to get valid parameters is the `hoos:camouflage_params_built` event; override the selectors to target a second picker:

```javascript
document.addEventListener('hoos:camouflage_params_built', (event) => {
  const camouflageParams = event.detail;
  window.initCamouflage({
    ...camouflageParams,
    hide_oos_query_selectors: {
      "selector_type": "select",
      "input_selector": "select",
      "field_selector": ".sticky-atc select", // TODO: your second picker
      "mainContainer": ".sticky-atc"
    }
  });
});
```

### window.getCamouflageAvailableVariants (hook)

Receives the product and the variants Camouflage will keep visible. Return `{ product, availableVariants }` to change them.

```javascript
window.getCamouflageAvailableVariants = (product, availableVariants) => {
  // keep every variant visible when the whole product is sold out
  if (!product.available) {
    return { product, availableVariants: product.variants };
  }
  return { product, availableVariants };
};
```

### window.getCamouflageProduct (hook)

Runs before Camouflage decides what to hide. Change the product (for example add variants or adjust availability) and return it. It may be `async`.

```javascript
window.getCamouflageProduct = async (product, hoosObj) => {
  // make an API call, add more variants, or apply custom logic
  return product;
};
```

#### Example: combine variants (Product Variant Reloaded integration)

This version is written in a Liquid file, so Liquid prints the product JSON:

```liquid
<script>
  window.getCamouflageProduct = () => {
    const finalProduct = {{ product | json }};
    finalProduct.variants = {{ shsd_product_variants | json }};
    finalProduct.from_function = true;
    return finalProduct;
  };
</script>
```

### window.CAMOUFLAGEE.getHoosObj

Builds Camouflage's data object (`hoosObj`) for a set of parameters without running the hider:

```javascript
document.addEventListener('hoos:camouflage_params_built', (event) => {
  if (typeof window.CAMOUFLAGEE?.getHoosObj !== 'function') return;
  const hoosObj = window.CAMOUFLAGEE.getHoosObj({ ...event.detail, no_hoos_obj: true });
});
```

### window.camouflagePreSelectorsSet and window.camouflagePostSelectorsSet (hooks)

`camouflagePreSelectorsSet` runs when Camouflage hasn't found any option elements yet, so you can fill `hoosObj.selectors` yourself. `camouflagePostSelectorsSet` runs once the option elements are found, just before variants are hidden.

```javascript
window.camouflagePostSelectorsSet = ({ hoosObj }) => {
  // hoosObj.selectors holds the option elements found so far
};
```

### window.setCustomCamouflageSelectors (hook)

Return `{ selectors, enableDisabledSelectorsArr }` to tell Camouflage exactly which elements belong to each product option. See [Additional code configurations](../../configurations/additional-code-configurations.md) for a full example.

### window.camouflagePostEnableDisableSelectors (hook)

Runs after Camouflage enables or disables the options of one product option.

```javascript
window.camouflagePostEnableDisableSelectors = ({ hoosObj, selector }) => {
  // e.g. hide a parent wrapper that Camouflage doesn't target
};
```

### window.camouflageLabelClick (hook)

Runs just before Camouflage clicks an option label to select an available variant.

```javascript
window.camouflageLabelClick = ({ labelToClick, hoosObj }) => {
  // e.g. open a custom dropdown so the click registers
  if (labelToClick.nodeName === 'LI' && labelToClick.previousElementSibling?.nodeName === 'BUTTON') {
    labelToClick.previousElementSibling.dispatchEvent(new MouseEvent('mousedown'));
  }
};
```

### window.camouflageGetRadioValue (hook)

Return the option value for a swatch or radio element when the value isn't in a standard attribute.

```javascript
window.camouflageGetRadioValue = (hoosObj, elem, elemValue) => {
  return elem.getAttribute('data-option-value') || elemValue;
};
```

### window.camouflageDispatchVariantChange (hook)

Runs after Camouflage changes a selection, so you can fire the event your theme listens for.

Use case: Symmetry 6.0.0 listens for `change` on `option-selectors`, not on the input.

```javascript
window.camouflageDispatchVariantChange = ({ selectElem, selectedValue, index, hoosObj }) => {
  if (selectElem && selectElem.nodeName === 'INPUT') {
    const variantPicker = selectElem.closest('option-selectors');
    if (variantPicker) {
      variantPicker.dispatchEvent(new Event('change'));
    }
  }
};
```

### window.CAMOUFLAGEE.observeContainerForRestoringAttributes

Watches a container and restores Camouflage's classes when a theme strips them. See [Mutation Observer for restoring attributes](../../configurations/mutation-observer-for-restoring-attributes.md).

```javascript
document.addEventListener('hoos:executed', (event) => {
  window.CAMOUFLAGEE.observeContainerForRestoringAttributes(event.detail, event.detail.mainContainer);
});
```

## 2. Quick view

### window.CAMOUFLAGEE.initCamouflageQuickViewUsingProductHandle

```javascript
window.CAMOUFLAGEE.initCamouflageQuickViewUsingProductHandle({
  productHandle: productHandle, // or product_handle; a product URL also works
  quick_view_variants_container: '.qview-variants .qview-fields',
  is_quick_view_cached: false
});
```

See [Quick View](../../configurations/quick-view.md) for all options and theme examples.

### window.CAMOUFLAGEE.startQuickViewFromEvent

Starts Camouflage whenever a quick view event fires. Built-in support covers `qview-after-open` (qikify), `quickview:open` (Archetype themes such as Impulse), `quickview:loaded` (Be Yours), `on:quickbuy:after-open` (Enterprise, Symmetry) and `hoos:quickview`; for any other event, use `camouflagePreQuickviewFunction` to supply the handle and container.

```javascript
document.addEventListener('hoos:script2loaded', () => {
  window.CAMOUFLAGEE.startQuickViewFromEvent('quickview:loaded', document);
});
```

### window.camouflagePreQuickviewFunction (hook)

Runs when the quick view event fires. Return the product handle and the quick view container.

```javascript
window.camouflagePreQuickviewFunction = ({ event }) => {
  const productHandle = event.target.productHandle; // TODO: read from your theme's event
  return {
    productHandle: productHandle,
    handle: productHandle, // return both keys with the same value
    quick_view_variants_container: event.target.mainContainer,
  };
};
```

## 3. Filters (collection pages)

These run automatically when **Hide sold-out products from collection pages** is turned on in Camouflage. Call them yourself only for custom setups. See [Availability filter on collection pages](../../configurations/availability-filter-on-collection-pages.md).

### window.CAMOUFLAGEE.setAvailabilityFilterInCollectionLinks

Adds `filter.v.availability=1` to every link matching `selectorStr`. Pagination links, product links and links inside the selectors in `skip_collection_selectors` (comma-separated) are left alone.

```javascript
document.addEventListener('hoos:script2loaded', () => {
  window.CAMOUFLAGEE.setAvailabilityFilterInCollectionLinks({
    selectorStr: "a[href*='/collections/']",
    collection_link_delay: 0, // optional, milliseconds
    skip_collection_selectors: '.facets, #CollectionSidebar' // optional
  });
});
```

### window.CAMOUFLAGEE.setInStockFilterOnLoad

Ticks the theme's `filter.v.availability` filter on the collection page (it looks for the input for about 4 seconds) and fires `hoos:collection_filter_checked`.

```javascript
document.addEventListener('hoos:script2loaded', () => {
  if (!window.location.search.includes('filter.v.availability')) {
    window.CAMOUFLAGEE.setInStockFilterOnLoad();
  }
});
```

## 4. Product grid (collection pages)

### window.CAMOUFLAGEE.startCamouflageProductGrid

Processes the product cards on the page again, for example after AJAX filtering or pagination. Cards that were already processed are skipped.

```javascript
window.CAMOUFLAGEE.startCamouflageProductGrid({ theme_name: '' });
```

### window.CAMOUFLAGEE.getProductConfig

Fetches a product by handle and returns what Camouflage would keep visible. Returns a promise.

```javascript
window.CAMOUFLAGEE.getProductConfig({ productHandle: 'my-product' }).then(({ availableVariants, availableOptions, allOptions }) => {
  // availableVariants: variants that stay visible
});
```

### window.camouflagePreProductGridFunction and window.camouflagePostProductGridFunction (hooks)

Run for each product card, before and after Camouflage hides its swatches. Use the post hook to update prices, images or other card details.

```javascript
window.camouflagePostProductGridFunction = ({
  productGridItem,             // the product card element
  product,
  handle,
  availableOptions,            // { optionName: [available values] }
  allOptions,                  // { optionName: [all values] }
  markedUnavailableOptions,    // { optionName: [values hidden by rules] }
  availableVariants,
  camouflageProductGridConfig, // the grid configuration in use
}) => {
  // your code
};
```

### Price hooks

Used by the collection card price fix (see [Product Grid - Collection page swatches](../../configurations/product-grid-collection-page-swatches.md)):

* `window.camouflagePreFixFromPrice(params, camouflageProductGridConfig)` - runs before the price is calculated.
* `window.camouflagePreFixFromPriceV2(params, { leastAvailablePriceVariant, mostExpensivePriceVariant, priceVaries, currentPriceFormatted, compareAtAmountFormatted, savingsAmount, savingsAmountFormatted, savingsAmountPercentage, camouflageProductGridConfig })` - if defined, you write the price HTML and Camouflage skips its own replacement.
* `window.camouflagePostReplacePrice(productGridItem, priceElem, currentPriceFormatted, { leastAvailablePriceVariant, mostExpensivePriceVariant, priceVaries, product, camouflageProductGridConfig })` - runs after Camouflage replaces the price.

## 5. Image hide and single-option products

### window.camouflagePostImageHideFunction (hook)

Runs early on the product page with the media and available variants, so you can remove sold-out variant images before the page settles. It is also a good place to hide variants of products with one option to avoid a flicker.

```javascript
window.camouflagePostImageHideFunction = ({ hoosObj, mediaObj, availableVariants }) => {
  for (const mediaId in mediaObj) {
    if (mediaObj[mediaId].soldout) {
      // remove the slide and thumbnail for this media ID
    }
  }
};
```

`window.CAMOUFLAGEE.getMediaObj({ hoosObj })` returns the same `mediaObj` if you need it elsewhere. See [Hide sold out variant images on product page](../../configurations/hide-sold-out-variant-images-on-product-page.md) for theme examples.

## 6. Before the global script runs

### window.camouflagePreScriptFunction (hook)

Runs first when the global script starts (collection grids, quick views, featured products, filters), with the active configuration. Change it here before anything runs.

```javascript
window.camouflagePreScriptFunction = ({ camouflage_global_config }) => {
  // e.g. adjust camouflage_global_config.product_grid for one collection
};
```

Need help? Open the in-app chat or email raj@codecrux.dev.
