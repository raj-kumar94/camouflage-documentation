---
description: >-
  Make the "From $X" price on collection page product cards show the cheapest
  variant shoppers can actually buy, instead of a sold-out or hidden variant's
  price. Enterprise plan toggle under Setup > Advance Setup > Storefront
  enhancements; our team may need to set it up for your theme.
---

# 💲 Fix the "From" price on collection pages

Shopify works out the "From $X" price on a product card from the **cheapest variant of the product**, whether or not that variant is in stock or hidden. So if your $19 size is sold out (or hidden by Camouflage) and the cheapest variant shoppers can buy is $29, the card still says "From $19". Shoppers click through, find a higher price, and feel misled.

Camouflage can replace that price with the price of the **cheapest variant that is actually available**, respecting stock and your hiding rules.

Real-world scenarios:

* **Sold-out entry size.** The 50ml bottle at $19 is sold out; cards should say "From $29" for the 100ml.
* **Hidden discount variant.** You hide a clearance color priced lower than the rest; cards shouldn't advertise its price.

{% hint style="info" %}
**Plan:** Enterprise. Available under **Storefront enhancements**, which our team sets up for you.
{% endhint %}

## Before you start

1. Make sure Camouflage is set up on your theme. See [Step 1](../camouflage-setup-guide/basic-configuration.md).
2. You are on the **Enterprise** plan (compare plans on the **Upgrade** page in Camouflage).

## Turn on the lowest available price

1. Open Camouflage from your Shopify admin (**Apps > Camouflage**) and go to **Setup**.
2. Open the **3. Advance Setup** tab.
3. In **Storefront enhancements (Enterprise)**, switch on **Show the lowest available variant's price instead of product's lowest price**.
4. Click **Save** in Shopify's save bar.
5. Open a collection page on your storefront where a product's cheapest variant is sold out or hidden, and check the card price. Changes can take 2-5 minutes to appear because of Shopify caching.

{% hint style="warning" %}
**Every theme shows prices differently.** If the price on your cards doesn't change, our team needs to configure it for your theme. Open the in-app chat and share a collection page link plus one product where the "From" price looks wrong.
{% endhint %}

## Good to know

* The corrected price also updates as shoppers filter, sort or load more products on the collection.
* It follows your hiding rules, including country-based ones: a shopper sees the cheapest variant available **to them**.
* If every variant of a product is hidden or sold out, the price is left as it is. To remove those products from the grid, see [Filter sold-out products from collection pages](filter-sold-out-variants-from-collection-pages.md).
* This pairs well with [hiding sold-out color swatches on collection pages](hide-sold-out-color-swatches-from-collection-pages.md).

{% hint style="info" %}
Theme developers / agencies: the price selector is part of the product grid configuration. See [Product Grid - Collection page swatches](../configurations/product-grid-collection-page-swatches.md).
{% endhint %}

## Still stuck?

Open the in-app chat from your Camouflage dashboard, or email [raj@codecrux.dev](mailto:raj@codecrux.dev) and our team will set it up for you.
