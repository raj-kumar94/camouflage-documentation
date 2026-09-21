---
description: >-
  Hide the color swatches of sold-out or specifically hidden variants on product
  cards on your collection and home pages, so shoppers only see colors they can
  buy. Enterprise plan toggle under Setup > Advance Setup > Storefront
  enhancements; our team configures it for your theme.
---

# 🎨 Hide sold-out color swatches from collection pages

Many themes show little color swatches on each product card on collection pages. Shopify shows every color, including sold-out ones and ones you hid with Camouflage. A shopper clicks the "Navy" swatch, lands on the product page, and Navy isn't there. Camouflage can remove those swatches from the product cards so the collection page matches what is actually for sale.

Real-world scenarios:

* **Sold-out colors.** Your hoodie comes in six colors and two are sold out; cards show four swatches.
* **Hidden colors.** You always-hide "Christmas Red" after the season; its swatch disappears from every card too.
* **Filters and "load more".** Swatches stay correct as shoppers filter, sort or scroll through more products.

{% hint style="info" %}
**Plan:** Enterprise. Available under **Storefront enhancements**, which our team sets up for you.
{% endhint %}

## Before you start

1. Make sure Camouflage is set up on your theme. See [Step 1](../camouflage-setup-guide/basic-configuration.md).
2. You are on the **Enterprise** plan (compare plans on the **Upgrade** page in Camouflage).

## Turn on swatch hiding on collection pages

1. Open Camouflage from your Shopify admin (**Apps > Camouflage**) and go to **Setup**.
2. Open the **3. Advance Setup** tab.
3. In **Storefront enhancements (Enterprise)**, switch on **Hide color swatches of sold-out / specifically selected variants from product cards on collection pages**.
4. Click **Save** in Shopify's save bar.
5. Open the in-app chat and send us a link to one of your collection pages. Every theme builds product cards differently, so our team configures swatch hiding for your theme.
6. Once we confirm it is set up, open the collection page and check that sold-out colors no longer show on the cards. Changes can take 2-5 minutes to appear because of Shopify caching.

## Related pages

* [Fix the "From" price on collection pages](fix-the-from-price-on-collection-pages.md) - show the cheapest price shoppers can actually buy.
* [Filter sold-out products from collection pages](filter-sold-out-variants-from-collection-pages.md) - remove products that are fully sold out.

## For theme developers

{% hint style="warning" %}
**This section is for theme developers / agencies.** Most merchants never need it - if Camouflage isn't working on your theme, open the in-app chat or email raj@codecrux.dev and our team will set it up for you.
{% endhint %}

Call `window.CAMOUFLAGEE.startCamouflageProductGrid` when a page with swatches on product cards loads, when a filter is applied, and when paginated results are added to the product list. The full option reference is on [Product Grid - Collection page swatches](../configurations/product-grid-collection-page-swatches.md).

{% code overflow="wrap" lineNumbers="true" %}
```javascript
window.CAMOUFLAGEE.startCamouflageProductGrid({
  "camouflageProductGridConfig": {
     "is_enabled": "yes",
     "grid_container": "all-product-cards-container-css-selector",
     "grid_item_container": "individual-product-card-css-selector",
     "swatch_container": "swatch-container-css-selector",
     "swatch_item": "individual-swatch-css-selector",
     "swatch_data_attribute": "data-value", // attribute on swatch_item that holds the swatch value
     "target_parent": false, // set to true if hiding a swatch leaves an extra gap between the remaining swatches
     "handle_query": "a.product-link", // CSS selector for the element containing the product's handle
     "handle_query_attribute": "href", // attribute that contains the product handle or product link
     "options_to_hide": [ // option names to look for on the card; the first match is used for hiding
       "Color",
       "Colour",
       "Couleur",
       "Farbe"
     ]
  },
  "delay": 100 // delay in ms before hiding swatches
});
```
{% endcode %}

### Example for the Symmetry theme

{% code overflow="wrap" lineNumbers="true" %}
```javascript
window.CAMOUFLAGEE.startCamouflageProductGrid({
  "camouflageProductGridConfig": {
    "is_enabled": "yes",
    "grid_container": ".filter-container",
    "grid_item_container": ".product-block[data-product-id]",
    "swatch_container": ".product-block-options__inner",
    "swatch_item": "span.product-block-options__item",
    "swatch_data_attribute": "data-option-item",
    "target_parent": false,
    "handle_query": "a.product-link",
    "handle_query_attribute": "href",
    "options_to_hide": [
      "Color",
      "Colour",
      "Couleur",
      "Farbe"
    ]
  },
  "delay": 100 // delay in ms before hiding swatches
});
```
{% endcode %}

You can run this from your theme code (for example a `<script>` in `theme.liquid` before `</body>`), or send the configuration to our team (in-app chat or raj@codecrux.dev) and we will add it to your store.

## Still stuck?

Open the in-app chat from your Camouflage dashboard, or email [raj@codecrux.dev](mailto:raj@codecrux.dev) and our team will set it up for you.
