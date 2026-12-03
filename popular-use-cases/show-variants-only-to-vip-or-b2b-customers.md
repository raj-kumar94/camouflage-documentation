---
description: >-
  Show certain variants only to logged-in customers with a specific Shopify
  customer tag, such as VIP, Wholesale or Staff, and hide them from everyone
  else including logged-out shoppers. Uses a global rule on the Enterprise plan.
---

# Show variants only to VIP / B2B / wholesale customers

Reserve variants for a chosen group of customers. You tag those customers in Shopify, then create a Camouflage rule that says "show these variants only to customers with this tag". Everyone else, including shoppers who are not logged in, never sees them on your storefront.

Real-world scenarios:

* **Trade packs.** A "Case of 24" option is only for customers tagged `Wholesale`.
* **VIP early access.** Your top customers, tagged `VIP`, can see and buy a new colourway before it is released to the public.
* **Staff variants.** A staff-priced variant is visible only to customers tagged `Staff`.

<figure><img src="../.gitbook/assets/diagram-customer-tag-hide-vs-show-only.svg" alt="Comparison of the two customer tag boxes. Hide for customers tagged: tagged customers do not see the variant, untagged and logged-out shoppers do. Show only for customers tagged: tagged customers see the variant, untagged and logged-out shoppers do not."><figcaption>"Show only for customers tagged" hides the variant from everyone without the tag, including logged-out shoppers.</figcaption></figure>

{% hint style="info" %}
**Plan:** customer tag conditions need the **Enterprise** plan.
{% endhint %}

{% hint style="warning" %}
**Logged-out shoppers never see show-only variants.** Shopify only knows a shopper's tags after they log in to a customer account. Tell your VIP or wholesale customers to log in before shopping.
{% endhint %}

## Before you start

1. Make sure the theme setup is done. Refer to [Step 1](../camouflage-setup-guide/basic-configuration.md).
2. Tag the customers who should see the variants. In Shopify admin go to **Customers**, open a customer, type the tag (for example `VIP`) in the **Tags** field and save. Tags are case-sensitive: `VIP` and `vip` are different.
3. Make sure customer accounts are turned on in your store so these customers can log in.

## Show variants only to tagged customers

Customer tags are set on a **global rule**. There is no customer tag option in the per-variant editor.

1. Open Camouflage from your Shopify admin (**Apps > Camouflage**) and go to **Hide specific variants**.
2. Open the **Apply to variants across all products** tab and click **+ Add rule**.
3. Choose what the rule matches:
   * **Product option rule** - an option value, for example Pack size = Case of 24.
   * **Variant title rule** - exact variant titles, for example `Red / XL`.
   * **Variant SKU rule** - exact SKU codes.
4. Under **Apply only when (optional)**, turn on **Customer tags**. The editor shows **This rule will only hide variants on your storefront.** That is expected: customer tag rules can't unpublish, so the rule card shows **Unpublishing not applicable**.
5. Type your tag (for example `VIP`) in the **SHOW ONLY FOR CUSTOMERS TAGGED** box and press Enter. Leave **HIDE FOR CUSTOMERS TAGGED** empty.
6. Optional: turn on **Product types** or **Product tags** so the rule only applies to part of your catalogue.
7. Read the **RULE PREVIEW** to confirm what will happen, then click **Save rule**.

Storefront changes can take 2-5 minutes to appear because of Shopify caching.

## Worked example: VIP early access to "Midnight Blue"

1. Tag your top 50 customers `VIP` in Shopify admin.
2. Add a **Product option rule**: Option name Color, value Midnight Blue.
3. Turn on **Product tags** and enter `fall-drop` so only the new collection is affected.
4. Turn on **Customer tags** and enter `VIP` in **SHOW ONLY FOR CUSTOMERS TAGGED**. Click **Save rule**.
5. Test it:
   * Open your store logged out: Midnight Blue is hidden.
   * Log in as a test customer tagged `VIP`: Midnight Blue appears.
   * Log in as a customer without the tag: Midnight Blue is hidden.
6. On public launch day, delete the rule and Midnight Blue is visible to everyone.

## Things to know

* **Several tags.** Add more than one tag to the box (for example `Gold` and `Silver`) and customers with any of those tags see the variants.
* **Storefront only.** Customer tag rules hide variants on your storefront. They never unpublish variants from sales channels, even when Publishing is on. To stop hidden variants being bought through a direct link, see [Block hidden variants at checkout](block-hidden-variants-at-checkout.md).
* **The opposite.** To hide variants **from** a tagged group while everyone else sees them, see [Hide variants from B2B / wholesale customers](hide-variants-from-b2b-or-wholesale-customers.md).

## Using Shopify B2B (companies and catalogs)?

Customer tags are best for tagged retail accounts. If you sell wholesale through **Shopify B2B** (companies, company locations and B2B catalogs), use a **B2B catalog rule** instead. It unpublishes the variants from the chosen company catalogs, so B2B buyers can't find them anywhere in that catalog. It needs the **Pro** plan or higher with Publishing on.

{% content-ref url="hide-variants-from-markets-or-b2b-catalogs.md" %}
[hide-variants-from-markets-or-b2b-catalogs.md](hide-variants-from-markets-or-b2b-catalogs.md)
{% endcontent-ref %}

## Make the variants visible to everyone again

Go to **Hide specific variants > Apply to variants across all products**, find the rule card and delete it (**Delete rule**). Or edit it and remove the tag.

## Still stuck?

If a tagged customer can't see the variant, check that they are logged in on the storefront and that the tag matches exactly (same letters and capitals). Then see [Troubleshooting](../troubleshooting.md), or open the in-app chat from your Camouflage dashboard or email [raj@codecrux.dev](mailto:raj@codecrux.dev) and our team will help.
