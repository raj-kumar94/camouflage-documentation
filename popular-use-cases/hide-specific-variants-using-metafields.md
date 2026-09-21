---
description: >-
  Hide variants on your storefront by setting a true/false variant metafield in
  Shopify, instead of picking them in the Camouflage app. Best for large
  catalogues where you already bulk-edit variant data with a spreadsheet or
  import app.
---

# Hide specific variants using metafields

If you manage product data in bulk (spreadsheets, import apps, a PIM or the Shopify API), you can hide variants by setting a variant metafield instead of clicking through the Camouflage app. Set the metafield to **True** on a variant and Camouflage hides that variant on your storefront.

Real-world scenarios:

* **Hundreds of discontinued SKUs.** Your supplier sends a spreadsheet of retired SKUs every month. Import it with the metafield column set to True.
* **Your own system decides.** An ERP or PIM already marks variants as "not for web". Sync that flag into the metafield.

## Before you start

1. Make sure the theme setup is done. Refer to [Step 1](../camouflage-setup-guide/basic-configuration.md).
2. You need permission to edit metafield definitions in Shopify admin (Settings).

## Create the "Always hide" variant metafield definition

You only do this once.

1. In Shopify admin go to **Settings > Metafields and metaobjects > Variants** and click **Add definition**.
2. Fill in:
   * **Name:** Always hide
   * **Namespace and key:** `camouflage_custom.always_hide` (type it exactly like this)
   * **Description:** Camouflage always hide variant
   * **Type:** True or false
   * **Storefront API access:** turned on
3. Click **Save**.

<figure><img src="../.gitbook/assets/image (8).png" alt="Shopify's Add variant metafield definition page filled in with Name Always hide, Namespace and key camouflage_custom.always_hide, Description Camouflage always hide variant, type True or false, and Storefront API access switched on. Arrows point to the namespace and key, the type, the Storefront API access toggle and the Save button."><figcaption>The namespace and key must be exactly camouflage_custom.always_hide, the type True or false, with Storefront API access on.</figcaption></figure>

## Hide a variant with the metafield

1. Open a product in Shopify admin and click the variant you want to hide.

   <figure><img src="../.gitbook/assets/image (10).png" alt="The variants list on a Shopify product page showing three ski wax variants with prices and stock. An arrow points to a variant name with the note Click on a variant to go to the variant view."><figcaption>Click a variant name to open its variant page.</figcaption></figure>
2. Scroll to the **Metafields** section, set **Always hide** to **True** and click **Save**.

   <figure><img src="../.gitbook/assets/image (9).png" alt="The Metafields card on a Shopify variant page with the Always hide field set to True and the Save button below."><figcaption>Set Always hide to True and save.</figcaption></figure>
3. Visit the product on your storefront. The variant disappears within 2-5 minutes (Shopify caching).

To show the variant again, set the metafield to **False** (or clear it) and save.

## Set the metafield on many variants at once

Setting it variant by variant takes a while. For bulk changes use any tool that can write variant metafields, with namespace `camouflage_custom`, key `always_hide`, value `true`:

* **Shopify's bulk editor** - select products, click **Bulk edit**, and add the Always hide variant metafield column.
* **Import apps such as Matrixify** - import a spreadsheet with one row per variant and the metafield column filled in.
* **The Shopify Admin API** - for teams syncing from their own systems.

## What to expect

* **Storefront hiding.** The metafield hides the variant on your storefront, the same way **Always hide** does in the app.
* **You can see it in Camouflage.** In the Camouflage variant editor (**Hide specific variants > Select variants individually > Manage variants**), variants hidden this way show a **Your metafield** badge. Camouflage did not set this value, so change it wherever you manage the metafield.
* **Sales channels.** If you also want these variants unpublished from your sales channels (search, collections, other channels), open the in-app chat and our team will set it up.

## Related

* Hide variants without leaving the Camouflage app: [Hide specific variants regardless of inventory quantity](hide-specific-variants-regardless-of-inventory-quantity.md).
* One rule for many products by option, title or SKU: [Hide variants in bulk regardless of inventory quantity](hide-variants-in-bulk-regardless-of-inventory-quantity.md).

## Still stuck?

If a variant with the metafield set to True is still visible, double-check the namespace and key spelling and that Storefront API access is on, then see [Troubleshooting](../troubleshooting.md). Still stuck? Open the in-app chat from your Camouflage dashboard or email [raj@codecrux.dev](mailto:raj@codecrux.dev) and our team will help.
