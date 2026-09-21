---
description: >-
  Some third-party swatch apps (for example Rubik Swatch) render the variant
  picker inside a shadow root, so normal CSS selectors can't reach it. This page
  shows the selector configuration and the getCamouflageProduct hook that point
  Camouflage inside the shadow root.
---

# 🌒 Handling Variant Picker in Shadow Root (Rubik-Swatch)

{% hint style="warning" %}
**This page is for theme developers / agencies.** Most merchants never need it - if Camouflage isn't working on your theme, open the in-app chat or email raj@codecrux.dev and our team will set it up for you.
{% endhint %}

A shadow root hides an app's HTML from the rest of the page, so `document.querySelector` cannot find the swatches inside it. Camouflage needs two things: selectors that describe the swatches, and a hook that hands Camouflage the real container from inside the shadow root.

## Where to add it

Send both parts to our team via in-app chat or raj@codecrux.dev and we'll add them to your store.

## Step 1: Selector configuration for Rubik Swatch

```javascript
window.hide_oos_query_selectors = {
  "selector_type": "radio",
  "input_selector": "radio",
  "field_selector": "fieldset.rubik-swatch__option",
  "mainContainer": "rubik-swatch"
};
window.hide_oos_extras = {
  "disabled": false,
  "observer_selector": "rubik-swatch .rubik-swatch",
  "render_global_hide_script": "yes"
};
```

## Step 2: Point Camouflage inside the shadow root

`getCamouflageProduct` runs before Camouflage looks for the swatches. It swaps `mainContainer` for the element inside the shadow root. The `hoos:executed` listener then moves Camouflage's product page styles next to the picker so they apply inside the shadow root.

```javascript
window.getCamouflageProduct = (product, hoosObj) => {
  hoosObj.mainContainer = document.querySelector('rubik-swatch')?.shadowRoot.querySelector('.rubik-swatch');

  // Rubik Swatch uses option value IDs, so build an ID -> value lookup
  if (product.options_with_values) {
    const options_with_values_flat_keys = {};
    product.options_with_values.map(o => o.values).flat().forEach(item => {
      options_with_values_flat_keys[item.id] = item;
    });
    product.options_with_values_flat_keys = options_with_values_flat_keys;
  }
  return product;
};

document.addEventListener('hoos:executed', (event) => {
  setTimeout(() => {
    const mainContainer = event.detail.mainContainer;
    const style = document.getElementById('camouflage-custom-css-pdp');
    if (style && mainContainer?.parentNode) {
      // add the style just before the variant picker
      mainContainer.parentNode.insertBefore(style, mainContainer);
    }
  }, 200);
});
```

Need help? Open the in-app chat or email raj@codecrux.dev.
