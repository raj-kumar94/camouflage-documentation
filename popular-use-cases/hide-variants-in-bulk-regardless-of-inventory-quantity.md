---
description: >-
  Create one global rule that hides matching variants across every product, by
  option value, variant title, SKU or stock level, and optionally only for
  certain product types, product tags, countries or customer tags. Also covers
  market and B2B catalog rules that unpublish variants.
---

# Hide variants in bulk regardless of inventory quantity

When the same kind of variant needs hiding on many products, don't edit products one by one. A **global rule** says "hide every variant that matches this" and applies to your whole catalogue, including products you add later.

Real-world scenarios:

* **Manufacturing delay.** Hide every "XS" size across all sweatshirts until production catches up.
* **Discontinued SKUs.** Paste a list of retired SKU codes and hide them everywhere at once.
* **Colour recall.** Hide "Deep Red" and "Navy Blue" in every product of type "Sweatshirts".
* **Market restriction.** Take a variant off sale in your EU market only.

<figure><img src="../.gitbook/assets/diagram-global-rule-anatomy.svg" alt="Diagram of a global rule: what to hide (product option, variant title, SKU, quantity, market or B2B catalog), plus optional conditions (customer country, product type, product tag, customer tag), and the result: matching variants are hidden on the storefront and can also be unpublished with Publishing, except market and B2B catalog rules, which are never hidden on the storefront and only remove the variant from those catalogs."><figcaption>A global rule = what to hide + optional conditions. Market and B2B rules only work through Publishing.</figcaption></figure>

{% hint style="info" %}
**Plans:** product option, variant title, variant SKU and variant quantity rules, and product type / product tag conditions, work on **all plans**. **Market rules**, **B2B catalog rules** and **Convert** buttons need **Pro** or higher. **Customer country location** and **Customer tags** conditions need **Enterprise**.
{% endhint %}

## Before you start

1. Make sure the theme setup is done. Refer to [Step 1](../camouflage-setup-guide/basic-configuration.md).
2. For market or B2B catalog rules, turn on [Publishing](remove-hidden-variants-from-search-and-collections.md) first.

## Create a global hide rule

1. Open Camouflage from your Shopify admin (**Apps > Camouflage**) and go to **Hide specific variants**.
2. Open the **Apply to variants across all products** tab.
3. In the **Global hide rules** card, click **+ Add rule** (or **+ Add your first rule** if you have none yet).
4. In **Select rule type**, pick what the rule matches. Each type shows what it can do:
   * **Hiding applicable** - shoppers can't see or buy the variant on your storefront, but it stays published. Product option, variant title, variant SKU and variant quantity rules.
   * **Unpublishing applicable** - the variant is removed from your sales channels or markets. Needs Publishing turned on. Product option, variant title, variant SKU, market and B2B catalog rules.

   | Rule type | What it hides | Plan |
   | --- | --- | --- |
   | **Product option rule** | Variants with an option value, e.g. every variant where Size = XS. Fill in **Option name**, **Position** and **Values to hide**. | All plans |
   | **Variant title rule** | Exact variant titles, e.g. `Red / XL`. Use **Search your variants** to find them. | All plans |
   | **Variant SKU rule** | Exact SKU codes listed in **SKU codes to hide**. | All plans |
   | **Variant quantity rule** | Variants with stock at or below a **Threshold quantity** (1-99). Storefront only. See [Hide variants based on inventory level](hide-variants-based-on-inventory-level.md). | All plans |
   | **Market rule** | Unpublishes matching variants from the markets in **Hide from these markets**. Match by variant title, SKU or an option. | Pro+ |
   | **B2B catalog rule** | Unpublishes matching variants from the company catalogs in **Hide from these B2B catalogs**. | Pro+ |
5. Optional: under **Apply only when (optional)**, narrow the rule. Leave everything off to apply it to the whole catalogue. All conditions you turn on must be true.
   * **Product types** - only products of these types, e.g. `Sweatshirts`.
   * **Product tags** - only products with these tags, e.g. `seasonal-summer`.
   * **Customer country location** (Enterprise) - **HIDE FROM THESE COUNTRIES** and **BUT NOT FROM THESE COUNTRIES**. **European countries** selects the whole EU. See [Hide specific variants based on countries](hide-specific-variants-based-on-countries.md).
   * **Customer tags** (Enterprise) - **HIDE FOR CUSTOMERS TAGGED** or **SHOW ONLY FOR CUSTOMERS TAGGED**. See [Hide variants from B2B / wholesale customers](hide-variants-from-b2b-or-wholesale-customers.md) and [Show variants only to VIP / B2B customers](show-variants-only-to-vip-or-b2b-customers.md).

   {% hint style="warning" %}
   **Customer country location** and **Customer tags** turn off unpublishing. They depend on who the shopper is, so the rule can only hide variants on your storefront. As soon as you tick one, the editor shows **This rule will only hide variants on your storefront.** To take variants off a market instead, use a **Market rule**. For company locations, use a **B2B catalog rule**. **Product types** and **Product tags** keep unpublishing available.
   {% endhint %}
6. Read the **RULE PREVIEW** at the bottom of the editor. It spells out in plain words what will be hidden and when, and whether the rule can also unpublish.
7. Click **Save rule**.

Storefront changes can take 2-5 minutes to appear because of Shopify caching.

{% hint style="info" %}
If [Publishing](remove-hidden-variants-from-search-and-collections.md) is on, saving a rule asks **Sync your applied rules now?** Click **Sync now** to update your sales channels straight away, or **Later** to let the next scheduled sync pick it up.
{% endhint %}

## Reading your rule cards

Each saved rule appears as a card showing what it hides and its **CONDITIONS**. Look out for:

* **Unpublishing applicable / Unpublishing not applicable.** Tells you whether the rule can also take variants off your sales channels:
  * Product option, variant title and variant SKU rules also unpublish when Publishing is on and **Variants matching your hide rules** is turned on.
  * Market and B2B catalog rules always unpublish from the chosen markets or catalogs.
  * Variant quantity rules, and rules with a country or customer tag condition, only hide on the storefront and never unpublish.
* **Needs attention.** Something the rule points to no longer exists, for example a market you deleted in Shopify. Edit the rule and pick a current one.
* **Edit** and delete. Deleting asks **Delete this rule?**; click **Delete rule** to confirm.

## Convert a rule between storefront hiding and unpublishing (Pro+)

Some rules show a **Convert** button that switches how the rule works while keeping what it hides, and its product type and tag conditions, unchanged:

* **Convert to market rule** - turns a country rule (hidden on the storefront only) into a market rule that unpublishes the same variants from matching markets. Markets are preselected from the rule's countries.
* **Convert to B2B rule** - turns a "hide for customers tagged" rule into a B2B catalog rule that unpublishes from company catalogs. Show-only customer tag rules can't be converted.
* **Convert to country rule** / **Convert to tag rule** - the reverse: back to storefront-only hiding, and the variants stay published.
* **Convert to native rule** - appears when a rule has both a country and a customer tag condition. You choose market or B2B, and the other condition is dropped.

Review the dialog and click **Convert and save**.

## Worked example: hide Deep Red and Navy Blue sweatshirts

1. **+ Add rule** > **Product option rule**.
2. **Option name:** Color. **Position:** the position of Color in your products (1 if it is the first option). **Values to hide:** Deep Red, Navy Blue.
3. Under **Apply only when (optional)**, turn on **Product types** and enter `Sweatshirts`.
4. The **RULE PREVIEW** confirms Deep Red and Navy Blue variants will be hidden on products of type Sweatshirts. Click **Save rule**.
5. Open a sweatshirt on your storefront: those two colours are gone. A t-shirt with a Deep Red option is not affected.

## Stop hidden variants being bought through a direct link

Hiding removes variants from the product page, but a saved link or cart URL could still add them to the cart. Turn on **Global checkout validation** on the same tab to block rule-hidden variants at checkout. Quantity, market and B2B rules are not checked at checkout.

{% content-ref url="block-hidden-variants-at-checkout.md" %}
[block-hidden-variants-at-checkout.md](block-hidden-variants-at-checkout.md)
{% endcontent-ref %}

## Things to know

* Global rules **cannot be scheduled**. For date-based hiding, use [Schedule hide](schedule-hide-variants-for-launches-and-sales.md) on individual variants.
* A variant set to **Always show** in the per-variant editor is never hidden by a global rule.
* To keep whole products out of a global rule in bulk, tag them in Shopify and add the tag under **Exclude these products from Camouflage** (**Setup > Advance Setup > Exceptions & Conditions**). Camouflage hides nothing on tagged products, so every variant stays visible, including sold-out ones. See [Exceptions & Conditions](../camouflage-setup-guide/advanced-setup-optional.md#exceptions-and-conditions).

## Make the hidden variants visible again

Delete the rule (**Delete rule**), or edit it and remove the values you no longer want hidden. With Publishing on, run **Sync now** so your sales channels update right away.

## Still stuck?

If a rule isn't hiding what you expect, check the **RULE PREVIEW** and the **CONDITIONS** on the card, then see [Troubleshooting](../troubleshooting.md). Still stuck? Open the in-app chat from your Camouflage dashboard or email [raj@codecrux.dev](mailto:raj@codecrux.dev) and our team will help.
