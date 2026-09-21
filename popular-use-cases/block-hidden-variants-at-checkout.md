---
description: >-
  Turn on Camouflage's checkout validation with one click so shoppers can't buy
  hidden variants through direct links, old carts or other sales channels. The
  global rules validation works on every plan; the individually hidden variants
  validation needs a paid plan.
---

# 🛡️ Block hidden variants at checkout

Camouflage hides variants on your storefront, but the storefront isn't the only way into checkout. A shopper can still end up buying a hidden variant if:

* they **added it to their cart before** you hid it,
* they follow a **direct link** to the variant (from an old email, a shared cart or a bookmark),
* they come through **another sales channel** (Google Shopping, Facebook / Instagram, a buy button) where Camouflage's storefront hiding doesn't run.

**Checkout validation** closes that gap. Camouflage checks the cart at checkout: if it contains a variant you hid with **Always hide**, **Hide in countries** or a **global rule**, the shopper sees an error message and can't complete the purchase until they remove it. Visible variants are never affected, and a variant set to **Always show** is never blocked. Some kinds of hiding are not checked at checkout - see [What checkout validation doesn't check](#what-checkout-validation-doesnt-check).

Real-world scenarios:

* **A discontinued color in an old newsletter.** You always-hide "Christmas Red", but last year's email still links to it. Checkout blocks it.
* **Wholesale-only sizes.** A retail shopper gets a direct link to a size you hid with a rule. Checkout stops the order.

<figure><img src="../.gitbook/assets/diagram-three-levels-of-hiding.svg" alt="Diagram comparing three levels of hiding: storefront hiding removes variants from the product page, checkout validation stops hidden variants from being bought through direct links and other channels, and Publishing unpublishes variants from sales channels so they leave search, filters and collections."><figcaption>Storefront hiding, checkout validation and Publishing each cover a different gap. Use them together.</figcaption></figure>

## The two validations and plan requirements

| In Camouflage | Name in Shopify checkout rules | What it blocks | Plan |
| --- | --- | --- | --- |
| **Global checkout validation** (on the **Apply to variants across all products** tab) | Camouflage Global variants validation | Variants hidden by your global rules (option value, variant title, SKU), including their country and customer tag conditions | All plans |
| **Checkout validation** (on the **Select variants individually** tab) | Camouflage Checkout Validation | Variants you hide one by one with Always hide or Hide in countries | Paid plans |

Turn on the one that matches how you hide variants, or both.

## Before you start

1. Make sure your hiding is set up on the **Hide specific variants** page.
2. Camouflage needs Shopify's checkout validation permission. If it is missing, the card shows **Validation permission is required** with a **Grant Permission** button. Only the store owner, or staff with the "Manage and install apps and channels" permission, can approve it.

## Turn on checkout validation (one click)

1. Open Camouflage from your Shopify admin (**Apps > Camouflage**) and go to **Hide specific variants**.
2. Open the tab that matches your hiding: **Apply to variants across all products** for **Global checkout validation**, or **Select variants individually** for **Checkout validation**.
3. On the validation card, click **Enable**. If you see **Validation permission is required**, click **Grant Permission**, approve it in Shopify, then click **Enable**.
4. The status changes from **Disabled** to **Enabled**. Checkout now blocks the variants that validation covers.

{% hint style="warning" %}
**Keep "Block checkout if app experiences a problem" off.** If this Shopify option is on and the validation itself ever has a problem, Shopify blocks every checkout, not just hidden variants. When it is on, the card shows a **Blocks checkout on failure** chip. To turn it off: Shopify admin > **Settings > Checkout** > **Checkout rules**, click the Camouflage validation, untick **Block checkout if app experiences a problem**, and save.
{% endhint %}

## If one-click enable doesn't work: turn it on manually

If Camouflage shows **Automatic change didn't work** or **Permission needed for one-click changes**, you can grant the permission and try again, or follow the manual steps it shows:

1. In your Shopify admin, go to **Settings > Checkout** and scroll to **Checkout rules**.
2. Click **Add rule**.
3. Pick **Camouflage Checkout Validation** or **Camouflage Global variants validation**.
4. Enter the same name in the title field and **untick Block checkout if app experiences a problem**.
5. Set the rule to **Active** and click **Save**.
6. Back in Camouflage, click **Verify Activation**. The card should show **Enabled**.

## Turn checkout validation off

1. On the validation card in Camouflage, click **Disable**.
2. In **Turn off this protection?**, click **Disable now**.

Or do it in Shopify: **Settings > Checkout > Checkout rules**, click the Camouflage validation, then **Turn off**. Hidden variants become purchasable again through direct links and other sales channels.

## What the shopper sees

If a hidden variant is in the cart, checkout shows an error message and the purchase can't be completed until the item is removed.

## What checkout validation doesn't check

* **Schedule hide** is not checked at checkout. During the window the variant is hidden on your storefront, and with Publishing on it is also unpublished from the channels you picked, but a shopper with a direct link or an old cart can still buy it.
* **Sold-out hiding** is not checked by Camouflage. Shopify already stops shoppers buying a variant that is out of stock and not set to continue selling.
* **Stock threshold hiding** (hide at or below a quantity), **hide variants without an image** and **hide variants priced at zero** are storefront-only and are not checked at checkout.
* **Market rules and B2B catalog rules** are not checked at checkout. They already work by unpublishing the variant from that market or catalog in Shopify.

If you remove a hiding rule, the variant becomes purchasable again at checkout too.

## Related pages

{% content-ref url="remove-hidden-variants-from-search-and-collections.md" %}
[remove-hidden-variants-from-search-and-collections.md](remove-hidden-variants-from-search-and-collections.md)
{% endcontent-ref %}

{% content-ref url="hide-variants-in-bulk-regardless-of-inventory-quantity.md" %}
[hide-variants-in-bulk-regardless-of-inventory-quantity.md](hide-variants-in-bulk-regardless-of-inventory-quantity.md)
{% endcontent-ref %}

## Still stuck?

Open the in-app chat from your Camouflage dashboard, or email [raj@codecrux.dev](mailto:raj@codecrux.dev) and our team will set it up for you.
