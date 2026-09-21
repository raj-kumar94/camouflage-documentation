---
description: >-
  Remove fully sold-out products from your collection pages by switching on
  Hide sold-out products from collection pages in Camouflage, which applies
  Shopify's in-stock availability filter to every collection link. Requires the
  Availability filter from Shopify's Search & Discovery app.
---

# 🧹 Filter sold-out products from collection pages

When this is on, every link to a collection page in your store opens with Shopify's "in stock" availability filter already applied. When a shopper clicks **Collections > Shoes**, they only see products with at least one variant in stock, with no fully sold-out products in the grid.

Real-world scenarios:

* **End of season.** Last season's boots are sold out in every size; they drop out of the "Boots" collection instead of filling the first row.
* **Limited drops.** Sold-out drop items stop cluttering your "New in" collection.

This removes whole sold-out **products**. To keep products but hide their sold-out **colors**, see [Hide sold-out color swatches from collection pages](hide-sold-out-color-swatches-from-collection-pages.md).

## Before you start: add the Availability filter

Camouflage uses Shopify's own availability filter, so it must exist in your store first.

1. Install Shopify's free **Search & Discovery** app if you don't have it.
2. In Search & Discovery, open **Filters** and add the **Availability** filter, then save.

This short video shows how:

{% embed url="https://camouflage-hoos.s3.ap-south-1.amazonaws.com/add+availability+filter.mp4" %}

Without the Availability filter, the setting has nothing to apply and collections won't change.

## Turn on the filter in Camouflage

1. Open Camouflage from your Shopify admin (**Apps > Camouflage**) and go to **Setup**.
2. Open the **3. Advance Setup** tab.
3. In **Where Camouflage runs**, switch on **Hide sold-out products from collection pages**.
4. Click **Save** in Shopify's save bar.

<figure><img src="../.gitbook/assets/image (34).png" alt="A ticked checkbox for filtering sold-out variants from collection page results, with a note that it applies the availability filter to collection links and that the Availability filter must first be added in Shopify's Search & Discovery app."><figcaption>An earlier version of this setting. In the current app it is the "Hide sold-out products from collection pages" switch.</figcaption></figure>

## Check that it works

1. Open your storefront in a regular browser window.
2. Click any link to a collection page (main menu, "Shop all", a category).
3. The page address should now end with `?filter.v.availability=1`, and fully sold-out products should be gone from the grid.

{% hint style="warning" %}
The first visit may still show cached results. Do a hard refresh (`Cmd/Ctrl + Shift + R`), and allow 2-5 minutes for Shopify caching.
{% endhint %}

## Still stuck?

Open the in-app chat from your Camouflage dashboard, or email [raj@codecrux.dev](mailto:raj@codecrux.dev) and our team will set it up for you.
