---
description: >-
  Hide chosen variants from shoppers in certain countries, or from every country
  except a few, on the Enterprise plan. Covers per-variant country hiding, a
  global country rule for many products, and when to use market rules instead.
---

# Hide specific variants based on countries

Some variants should not be offered everywhere. Camouflage can hide a variant on your storefront for shoppers browsing from particular countries, while everyone else still sees it.

Real-world scenarios:

* **Supplier limits.** Your supplier only ships the "Glass Bottle" option inside the EU, so hide it for everyone outside Europe.
* **Legal or licensing restrictions.** A licensed print can't be sold in the United States and Canada.
* **Region-exclusive launch.** A "Sakura Pink" colourway is for Japan only, so hide it in all countries except Japan.

{% hint style="info" %}
**Plan:** hiding by country needs the **Enterprise** plan.
{% endhint %}

{% hint style="warning" %}
**How Camouflage knows the shopper's country:** it does **not** use the shopper's IP address. It uses the Shopify market the shopper is browsing in, or the country they picked in your store's country selector. Make sure [Shopify Markets](https://help.shopify.com/en/manual/markets) is set up and your theme shows a country selector if you sell to several countries.
{% endhint %}

## Before you start

1. Make sure the theme setup is done. Refer to [Step 1](../camouflage-setup-guide/basic-configuration.md).
2. Decide whether you are hiding variants on **one or a few products** (use the per-variant steps below) or **across many products** (use a global rule, further down).

## Hide variants in chosen countries (per variant)

1. Open Camouflage from your Shopify admin (**Apps > Camouflage**) and go to **Hide specific variants**.
2. Open the **Select variants individually** tab, search for the product and click **Manage variants**.
3. Select the variants, then click **Hide from countries**.

   <figure><img src="../.gitbook/assets/image (39).png" alt="Variant list for a T-shirt with the XLarge variant ticked and an arrow pointing to the Hide from countries button, labelled with an ENT (Enterprise) badge."><figcaption>Select the variants, then click Hide from countries. Older screenshot: the layout and labels in your app may differ.</figcaption></figure>
4. In the dialog, choose a mode:
   * **Only these countries** - the variant is hidden only in the countries you list. Everywhere else it stays visible. Tip: the **European countries** entry selects the whole EU at once.
   * **All countries, except…** - the variant is hidden everywhere, and you add the countries where it should stay visible under **KEEP VISIBLE IN (EXCEPTIONS)**.

   <figure><img src="../.gitbook/assets/image (40).png" alt="The country dialog with a red note explaining that Camouflage uses the shopper's market or country selector, not their IP address. United States and Canada are selected as countries to hide the XLarge variant from."><figcaption>Pick the countries to hide the variant in. Older screenshot: the current dialog adds the two modes described above and an Apply button.</figcaption></figure>
5. Click **Apply to N variants**. The variants now show a badge with the number of countries (for example **2 countries**).

Storefront changes can take 2-5 minutes to appear because of Shopify caching.

## Hide variants by country across many products (global rule)

If the same variants need hiding on many products, create one rule instead of editing each product.

1. On **Hide specific variants**, open the **Apply to variants across all products** tab and click **+ Add rule**.
2. Pick what to hide, for example a **Product option rule** for Material = Glass.
3. Under **Apply only when (optional)**, turn on **Customer country location** and fill in:
   * **HIDE FROM THESE COUNTRIES** - countries where the variants are hidden. **European countries** selects the whole EU.
   * **BUT NOT FROM THESE COUNTRIES** - exceptions. Leave the first box empty and add countries here to hide the variants everywhere except these countries.

   The editor shows **This rule will only hide variants on your storefront.** That is expected: a country rule can't unpublish, so its card shows **Unpublishing not applicable**. To remove the variants from a market instead, use a Market rule (see below).
4. Check the **RULE PREVIEW** and click **Save rule**.

See [Hide variants in bulk](hide-variants-in-bulk-regardless-of-inventory-quantity.md) for the full rule walkthrough.

## Country hiding vs removing a variant from a market

Country hiding happens on your storefront only. It **never unpublishes** the variant, even when Publishing is on, so the variant still exists in that market for Shopify search, other sales channels and apps.

If you want the variant truly taken off sale in a market, use Shopify Markets instead (**Pro** plan or higher, with Publishing on):

* Per variant: **Hide from markets** in the variant editor.
* For many products: a **Market rule** on the global rules tab. An existing country rule has a **Convert to market rule** button that turns it into a market rule, with markets preselected from the rule's countries.

{% content-ref url="hide-variants-from-markets-or-b2b-catalogs.md" %}
[hide-variants-from-markets-or-b2b-catalogs.md](hide-variants-from-markets-or-b2b-catalogs.md)
{% endcontent-ref %}

## Worked example: Sakura Pink for Japan only

1. **Select variants individually** > search "Linen Shirt" > **Manage variants**.
2. Use **Find variants by option** to tick Color = Sakura Pink, then click **Select these N**.
3. Click **Hide from countries**, choose **All countries, except…**, and add **Japan** under **KEEP VISIBLE IN (EXCEPTIONS)**.
4. Click **Apply**. A shopper in the Japan market sees Sakura Pink; a shopper who switches the country selector to Australia no longer does.

## Make the hidden variants visible again

1. Open the product with **Manage variants**.
2. Select the variants with a countries badge.
3. Click **Undo actions** and choose **Undo hide from countries**.

For a global rule, delete the rule on the **Apply to variants across all products** tab.

## Still stuck?

If a variant isn't hidden for shoppers in the expected country, check that the shopper is really in that market (switch the country selector and reload), then see [Troubleshooting](../troubleshooting.md). Still stuck? Open the in-app chat from your Camouflage dashboard or email [raj@codecrux.dev](mailto:raj@codecrux.dev) and our team will help.
