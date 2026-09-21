---
description: >-
  Hide sold-out and hidden variants inside your theme's quick view pop-ups, not
  just on product pages, by switching on Apply to Quick View under Setup >
  Advance Setup > Where Camouflage runs. Works on free Shopify 2.0 themes such
  as Dawn and Refresh; paid themes may need our team's help.
---

# 👀 Hide sold-out variants from quick views

Many themes let shoppers open a product in a **quick view** pop-up from a collection or home page, without leaving the page. If Camouflage only runs on product pages, the quick view still shows sold-out and hidden variants, so a shopper can pick a size there that you hid everywhere else. Turning Camouflage on for quick views keeps the pop-up consistent with your product pages.

Real-world scenarios:

* **"Quick add" on collection pages.** A shopper opens a T-shirt quick view and picks XL, which is sold out. With quick views covered, XL is hidden there too.
* **Hidden seasonal colors.** You always-hide "Christmas Red"; it no longer appears in the quick view either.

## Before you start

1. Make sure Camouflage is set up on your theme. See [Step 1](../camouflage-setup-guide/basic-configuration.md).
2. Your theme has a quick view (sometimes called "quick shop" or "quick add").

## Turn on Camouflage in quick views

1. Open Camouflage from your Shopify admin (**Apps > Camouflage**) and go to **Setup**.
2. Open the **3. Advance Setup** tab.
3. In **Where Camouflage runs**, switch on **Apply to Quick View**.
4. Click **Save** in Shopify's save bar.
5. On your storefront, open a quick view for a product with a sold-out variant and check it is hidden. Changes can take 2-5 minutes to appear because of Shopify caching.

{% hint style="info" %}
**Which themes work out of the box?** Free Shopify 2.0 themes such as Dawn and Refresh work as soon as you switch this on. Paid and custom themes build quick views in their own way and may need our help. If variants still show in the quick view, open the in-app chat or email [raj@codecrux.dev](mailto:raj@codecrux.dev) with a link to a collection page, and our team will set it up for you.
{% endhint %}

## Related pages

* [Hide sold-out color swatches from collection pages](hide-sold-out-color-swatches-from-collection-pages.md)
* [Filter sold-out products from collection pages](filter-sold-out-variants-from-collection-pages.md)

## For theme developers

{% hint style="warning" %}
**This section is for theme developers / agencies.** Most merchants never need it - if Camouflage isn't working on your theme, open the in-app chat or email raj@codecrux.dev and our team will set it up for you.
{% endhint %}

Every theme opens quick views differently, so Camouflage can't always detect when one opens or which product it shows. Call this function when a quick view button is pressed or the quick view has rendered:

{% code overflow="wrap" lineNumbers="true" %}
```javascript
// call this when a quick view opens
window.CAMOUFLAGEE.initCamouflageQuickViewUsingProductHandle({
    product_handle: "actual-product-handle", // or productHandle
    quick_view_variants_container: ".actual-quick-view-container",
    is_quick_view_cached: false, // optional
    selected_or_first_available_variant_id: null, // optional
});
```
{% endcode %}

* `product_handle` (or `productHandle`) and `quick_view_variants_container` are required.
* `product_handle` / `productHandle` is the product's handle. A product URL also works; Camouflage takes the last part of the path.
* `quick_view_variants_container` is a CSS selector that uniquely identifies the variant picker inside this product's quick view. You can use `{product_id}` and `{product_handle}` placeholders in the selector.
* `is_quick_view_cached`: set to `true` if your theme keeps a quick view in the page after closing it, so Camouflage doesn't set it up twice.

Switch on **Apply to Quick View** (steps above) as well. You can call the function from your theme code, or send the details to our team (in-app chat or raj@codecrux.dev) and we will add it to your store. More options are on the [Quick View configuration page](../configurations/quick-view.md).

## Still stuck?

Open the in-app chat from your Camouflage dashboard, or email [raj@codecrux.dev](mailto:raj@codecrux.dev) and our team will set it up for you.
