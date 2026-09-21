---
description: >-
  How to hide sold-out variants in featured product blocks on the home page and
  landing pages, including a Dawn example that calls
  initCamouflageQuickViewUsingProductHandle for each block.
---

# 🪶 Featured Product - Variant picker on any page

{% hint style="warning" %}
**This page is for theme developers / agencies.** Most merchants never need it - if Camouflage isn't working on your theme, open the in-app chat or email raj@codecrux.dev and our team will set it up for you.
{% endhint %}

{% hint style="info" %}
**For merchants:** on a standard Shopify 2.0 theme, turn on **Apply to Featured Product blocks** in Camouflage under **Setup > Advance Setup > Where Camouflage runs**. The snippet below is for featured product blocks on custom or unsupported themes.
{% endhint %}

This page is closely related to [Quick View](quick-view.md) - both use the same `initCamouflageQuickViewUsingProductHandle` function. A featured product block is essentially an "always-open quick view" on a landing page, the home page, or any section that promotes a single product outside the main product page.

## Dawn theme example

Send this code to our team via in-app chat or raj@codecrux.dev and we'll add it to your store.

{% code lineNumbers="true" %}
```javascript
document.addEventListener('hoos:script2loaded', () => {
  const startCamouflageQuickView = (productHandle, variantsContainer) => {
    const classToCheck = 'camouflage-added';
    if (!variantsContainer.classList.contains(classToCheck)) {
      window.CAMOUFLAGEE.initCamouflageQuickViewUsingProductHandle({
        productHandle: productHandle,
        quick_view_variants_container: variantsContainer,
        is_quick_view_cached: false,
        is_featured_product: true,
        source: 'quick_view'
      });
      variantsContainer.classList.add(classToCheck);
    }
  };

  // for all the featured product sections
  document.querySelectorAll('.featured-product').forEach(featuredProduct => {
    const productHandle = featuredProduct.querySelector('a.product__view-details')?.href?.split('/')?.pop();
    if (!window.initCamouflage) {
      document.addEventListener('hoos:scriptloaded', () => {
        startCamouflageQuickView(productHandle, featuredProduct);
      });
    } else {
      startCamouflageQuickView(productHandle, featuredProduct);
    }
  });
});
```
{% endcode %}

## Adapting it to another theme

You usually only need to change lines 17 and 18: loop through every featured product block on the page and find the product handle inside each one.

For example, in Dawn each featured product section has the class <mark style="color:blue;">.featured-product</mark>, and each section has a link with the class <mark style="color:blue;">product\_\_view-details</mark> that contains the product URL.

`is_featured_product: true` stops Camouflage from scrolling the page to the variant picker.

Need help? Open the in-app chat or email raj@codecrux.dev.
