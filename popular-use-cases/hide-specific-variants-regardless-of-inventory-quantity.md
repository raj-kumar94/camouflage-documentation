---
description: >-
  Pick individual variants of a product and hide them from shoppers even when
  they are in stock, with Always hide, or keep them visible no matter what, with
  Always show. Useful for delayed restocks, discontinued colours and variants
  you do not want to sell for a while.
---

# Hide specific variants regardless of inventory quantity

Sometimes a variant has stock but you still don't want shoppers to buy it: the supplier sent the wrong batch, a colour is being discontinued, or you are holding units back for a wholesale order. **Always hide** removes the variants you pick from your storefront whatever their inventory says. **Always show** does the opposite: it keeps a variant visible even if another Camouflage rule would hide it.

Real-world scenarios:

* **Delayed restock.** The manufacturer delayed the "White" t-shirts. Hide every White variant for a few weeks, then undo it.
* **Discontinued colour.** "Olive / XL" is being dropped but still has 4 units you are sending back to the supplier.
* **Protect a hero variant.** You have a global rule hiding every "XS" size, but one product's "XS" should always stay on sale. Use **Always show** on that variant.

{% hint style="info" %}
**Plan:** picking specific variants needs a paid plan. **Basic** lets you pick variants on up to 5 products; **Pro** and **Enterprise** are unlimited. On the Free plan you can open the page and look around, but the picking buttons are turned off.
{% endhint %}

## Before you start

1. Make sure the theme setup is done. Refer to [Step 1](../camouflage-setup-guide/basic-configuration.md).
2. Optional: if you want Camouflage to hide **only** the variants you pick (and leave sold-out variants alone), tick **Hide only specifically selected variants** at the top of the **Hide specific variants** page.

## Always hide a variant

1. Open Camouflage from your Shopify admin (**Apps > Camouflage**) and go to **Hide specific variants**.
2. Open the **Select variants individually** tab.
3. Search for the product by name, then click **Manage variants** on its row. The variant editor opens.
4. Select the variants to hide. You can tick them one by one, or use **Find variants by option** (the **Smart select** card) to pick them by option value:
   * Values you tick **within** one option match any of them (for example Color = White **or** Cream).
   * Values you tick **across** options must all match (for example Color = White **and** Size = XL).
   * Click **Select these N** to select the matching variants.
5. Click **Always hide**.

   <figure><img src="../.gitbook/assets/image (6).png" alt="Variant list for a T-shirt with Small, Medium, Large and XLarge variants. XLarge is ticked and arrows point to its checkbox and to the Always hide button in the row of actions (Always hide, Always show, Schedule hide, Hide from countries)."><figcaption>Select the variants, then click Always hide. This screenshot is from an older version of the app, so the layout and some labels may look different.</figcaption></figure>
6. The variants now show an **Always hide** badge in the **Hiding status** column. Storefront changes can take 2-5 minutes to appear because of Shopify caching.

{% hint style="info" %}
You can also start from the product in Shopify admin: **More actions > Hide Variants** opens the same Camouflage editor, or select variants in the variants list and click **Hide Selected Variants**.
{% endhint %}

## Always show a variant (override other hide rules)

**Always show** means "always visible, overrides every hide rule". Use it when a [global rule](hide-variants-in-bulk-regardless-of-inventory-quantity.md) catches a variant you want to keep.

1. Open the variant editor with **Manage variants** as above.
2. Select the variants.
3. Click **Always show**. The variants get an **Always show** badge.

**Many products to keep visible?** You do not have to open each one. Tag those products in Shopify and add the tag under **Exclude these products from Camouflage** (**Setup > Advance Setup > Exceptions & Conditions**). Camouflage then hides nothing on the tagged products, so every variant stays visible, including sold-out ones. See [Exceptions & Conditions](../camouflage-setup-guide/advanced-setup-optional.md#exceptions-and-conditions).

## Also take hidden variants off your sales channels

Hiding on the storefront removes a variant from the product page. If you also want it gone from search, collection filters and other sales channels, turn on [Publishing](remove-hidden-variants-from-search-and-collections.md).

* With Publishing on and **Variants you picked by hand** turned on (Publishing > Settings > **Which rules also unpublish**), **Always hide** also unpublishes the variant.
* The **Channels** button next to **Always hide** / **Always show** in the variant editor chooses which sales channels it is unpublished from. Picking more than one channel needs the Basic plan or higher.
* Undoing **Always hide** publishes the variant back on the channels Camouflage removed it from.

## Worked example: pause White t-shirts for three weeks

Your "Classic Tee" comes in White, Black and Navy, in sizes S to XL. The White batch is faulty.

1. **Hide specific variants > Select variants individually**, search "Classic Tee", click **Manage variants**.
2. In **Find variants by option**, tick **White** under Color and leave Size as "Any size". The card shows "4 of 12 variants match". Click **Select these 4**.
3. Click **Always hide**. The four White variants get an **Always hide** badge and disappear from the product page within a few minutes. Black and Navy are untouched.
4. When the new batch arrives, follow the steps below to show them again.

If you know the exact dates in advance, use [Schedule hide](schedule-hide-variants-for-launches-and-sales.md) instead so it reverts on its own.

## Make hidden variants visible again

1. Open the product with **Manage variants**.
2. Select the variants with the **Always hide** badge. (Tip: on the product list, **Filter by hiding method > Always hide** shows only products that have them.)
3. Click **Undo actions** and choose **Undo always hide**.

The same **Undo actions** menu also has **Undo always show**, **Undo scheduled hide**, **Undo hide from countries** and, when Publishing is on, **Undo hide from markets** and **Undo hide from B2B catalogs**.

## Undo on many products at once (CSV)

When the variants to undo are spread over dozens of products, you do not have to open each one. Export the list, mark the rows, upload it back:

1. On **Select variants individually**, narrow the list first if you like: for example **Filter by hiding method > Scheduled hide**. The export follows the search and filters you have applied.
2. Click **Export CSV**. The file has one row per variant and action (Always hide, Always show, Scheduled hide, Hide from countries), with an empty **Undo Action** column at the end.
3. Open the file in Excel, Numbers or Google Sheets and type **revert** in the **Undo Action** column of every row you want undone. Leave the other rows empty. Save it as CSV.
4. Back in Camouflage, click **Undo from CSV** and choose the file. Camouflage lists every product and variant it will undo. Untick anything you want to keep, then click **Undo**.
5. Camouflage works through the products in the background and the panel lists each variant as it is undone. You can close the panel: a banner on the page shows the progress, and **View results** brings the list back. Rows that were already undone are skipped, so you can upload the same file again if something failed.

Good to know:

* This is the same as pressing **Undo actions** in the variant editor: the variant is no longer hidden by hand, scheduled, or hidden from countries. With Publishing on, Camouflage publishes it back to your sales channels unless another rule still hides it.
* Market and B2B catalog hides are not in the file. Undo those from the variant editor.
* IDs are written as Shopify IDs (for example gid://shopify/ProductVariant/42222654062663), so spreadsheet apps keep them as they are. Older exports had plain numbers, which spreadsheet apps can rewrite (for example as 4.5E+13). Camouflage then finds the variant by the product link and its SKU or title, so those files still work. Keep the ID, Product URL and SKU columns as they are.
* The export covers up to 300 products at a time.

## Related

* Hide lots of variants across all products with one rule: [Hide variants in bulk regardless of inventory quantity](hide-variants-in-bulk-regardless-of-inventory-quantity.md).
* Hide or show variants for specific customers (VIP, wholesale): [Show variants only to VIP / B2B customers](show-variants-only-to-vip-or-b2b-customers.md).
* Manage the hide flag from Shopify metafields instead of the app: [Hide specific variants using metafields](hide-specific-variants-using-metafields.md).
* Stop shoppers buying a hidden variant through a direct link: [Block hidden variants at checkout](block-hidden-variants-at-checkout.md).

## Still stuck?

If a variant isn't hiding, check [Troubleshooting](../troubleshooting.md), then open the in-app chat from your Camouflage dashboard or email [raj@codecrux.dev](mailto:raj@codecrux.dev) and our team will help.
