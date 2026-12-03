---
description: >-
  Hide variants on your storefront once their stock drops to a number you choose
  (for example 3 or fewer), before they actually sell out. Set one store-wide
  threshold in Setup, or a Variant quantity rule that can be limited to certain
  product types or tags.
---

# Hide variants based on inventory level

Shopify treats a variant as sold out only when its stock reaches **zero**. Camouflage can hide a variant earlier, as soon as its stock is at or below a number you choose.

Real-world scenarios:

* **Hold back the last units.** Keep the last 2 of each size for in-store walk-ins or exchanges.
* **Dropshipping buffer.** Your supplier's stock count lags, so hide variants with 3 or fewer units to avoid overselling.
* **Avoid the race for the last item.** Two shoppers buying the final unit at the same time leads to cancelled orders.

## How the threshold works

A variant is hidden when its stock is **at or below** the threshold.

| Threshold | Variant stock | Result |
| --- | --- | --- |
| 3 | 5 | Visible |
| 3 | 3 | Hidden |
| 3 | 1 | Hidden |

{% hint style="warning" %}
**Storefront only.** Low-stock hiding removes variants from your product pages. It is **not enforced at checkout** (a direct link can still add the variant to the cart) and it **never unpublishes** variants from your sales channels, even when Publishing is on.
{% endhint %}

## Before you start

1. Make sure the theme setup is done. Refer to [Step 1](../camouflage-setup-guide/basic-configuration.md).
2. Decide which way fits: one threshold for **every product** (option 1), or a threshold for **some products** only (option 2).

## Option 1: one threshold for the whole store

1. Open Camouflage from your Shopify admin (**Apps > Camouflage**) and go to **Setup**.
2. Open the **3. Advance Setup** tab.
3. In the **What gets hidden** card, find the **Low stock ≤** row.
4. Enter a number above 0 next to **Low stock ≤**, for example `3`. The row stays greyed out until the number is above 0.
5. Tick the checkbox for that row in the **Hide on storefront** column.
6. Save with Shopify's save bar at the top of the page.

## Option 2: a Variant quantity rule for some products

Use a global rule when only part of your catalogue needs a threshold, or you want a different number for a product type or tag.

1. Go to **Hide specific variants** and open the **Apply to variants across all products** tab.
2. Click **+ Add rule** and choose **Variant quantity rule**.
3. Enter the **Threshold quantity** (1-99).
4. Optional: under **Apply only when (optional)**, turn on **Product types** or **Product tags** to limit the rule, for example product tag `dropship`.
5. Check the **RULE PREVIEW**, then click **Save rule**.

The rule card shows **Unpublishing not applicable**, because quantity rules only hide on the storefront. See [Hide variants in bulk](hide-variants-in-bulk-regardless-of-inventory-quantity.md) for more on global rules.

## Worked example: a 3-unit buffer on dropshipped products

Your own-stock products are fine, but products tagged `dropship` oversell because the supplier's stock count updates slowly.

1. **+ Add rule** > **Variant quantity rule**, **Threshold quantity** `3`.
2. Turn on **Product tags** and enter `dropship`. Click **Save rule**.
3. A dropshipped hoodie with 2 units of "Grey / M" no longer shows Grey / M. Your in-house t-shirts with 2 units left are still visible.

## Check that it's working

1. Pick a product with a variant at or below your threshold.
2. Open it on your storefront. Storefront changes can take 2-5 minutes to appear because of Shopify caching.
3. The low-stock variant should no longer be selectable in the variant picker.

## Related

* Choose what happens to variants that are fully sold out: [Step 1: Setup basic configuration](../camouflage-setup-guide/basic-configuration.md).
* Hide variants whatever their stock: [Hide specific variants regardless of inventory quantity](hide-specific-variants-regardless-of-inventory-quantity.md).

## Still stuck?

See [Troubleshooting](../troubleshooting.md), or open the in-app chat from your Camouflage dashboard or email [raj@codecrux.dev](mailto:raj@codecrux.dev) and our team will help.
