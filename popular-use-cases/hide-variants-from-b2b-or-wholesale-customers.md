---
description: >-
  Hide certain variants from logged-in customers with a specific Shopify
  customer tag, such as B2B or Wholesale, while everyone else, including
  logged-out shoppers, still sees them. Uses a global rule on the Enterprise
  plan.
---

# Hide variants from B2B / wholesale customers

Sometimes a variant is right for retail shoppers but wrong for your trade customers: a single-unit pack they should buy by the case, or a clearance price meant only for consumers. Camouflage can hide those variants from logged-in customers who carry a tag, while every other shopper sees them as normal.

Real-world scenarios:

* **No single units for trade buyers.** Hide "Pack of 1" from customers tagged `B2B` so they only see "Pack of 12" and "Pack of 24".
* **Retail-only clearance.** Hide the "Summer Clearance" variants from customers tagged `Wholesale`.
* **Keep staff off launch stock.** Hide a limited release from customers tagged `Staff` until the public has had a chance to buy.

<figure><img src="../.gitbook/assets/diagram-customer-tag-hide-vs-show-only.svg" alt="Comparison of the two customer tag boxes. Hide for customers tagged: tagged customers do not see the variant, untagged and logged-out shoppers do. Show only for customers tagged: tagged customers see the variant, untagged and logged-out shoppers do not."><figcaption>"Hide for customers tagged" hides the variant only from logged-in customers with that tag. Everyone else still sees it.</figcaption></figure>

{% hint style="info" %}
**Plan:** customer tag conditions need the **Enterprise** plan.
{% endhint %}

## Before you start

1. Make sure the theme setup is done. Refer to [Step 1](../camouflage-setup-guide/basic-configuration.md).
2. Tag the customers the variants should be hidden from. In Shopify admin go to **Customers**, open a customer, add the tag (for example `B2B`) in the **Tags** field and save. Tags are case-sensitive: `B2B` and `b2b` are different.

## Hide variants from tagged customers

Customer tags are set on a **global rule**. There is no customer tag option in the per-variant editor.

1. Open Camouflage from your Shopify admin (**Apps > Camouflage**) and go to **Hide specific variants**.
2. Open the **Apply to variants across all products** tab and click **+ Add rule**.
3. Choose what the rule matches: **Product option rule** (an option value), **Variant title rule** (exact variant titles) or **Variant SKU rule** (exact SKU codes).
4. Under **Apply only when (optional)**, turn on **Customer tags**. The editor shows **This rule will only hide variants on your storefront.** That is expected: customer tag rules can't unpublish, so the rule card shows **Unpublishing not applicable**.
5. Type the tag (for example `B2B`) in the **HIDE FOR CUSTOMERS TAGGED** box and press Enter. Add more tags if needed; a customer with **any** of them won't see the variants. Leave **SHOW ONLY FOR CUSTOMERS TAGGED** empty.
6. Optional: turn on **Product types** or **Product tags** to limit the rule to part of your catalogue.
7. Read the **RULE PREVIEW**, then click **Save rule**.

Storefront changes can take 2-5 minutes to appear because of Shopify caching.

## Worked example: hide "Pack of 1" from B2B buyers

1. Add a **Product option rule**: Option name Pack size, value Pack of 1.
2. Turn on **Product types** and enter `Coffee Beans`.
3. Turn on **Customer tags** and add `B2B` to **HIDE FOR CUSTOMERS TAGGED**. Click **Save rule**.
4. Test it:
   * Logged out: "Pack of 1" **is visible**.
   * Logged in as a customer without the `B2B` tag: "Pack of 1" **is visible**.
   * Logged in as a customer tagged `B2B`: "Pack of 1" **is hidden**.

## Common questions

<details>

<summary>Logged-out shoppers can still see the variant. Is that right?</summary>

Yes. Shoppers who are not logged in have no customer tags, so a "hide for customers tagged" rule never applies to them.

If you want the variant hidden from **everyone except** a certain group (including logged-out shoppers), use the other box instead: put that group's tag (for example `Retail`) in **SHOW ONLY FOR CUSTOMERS TAGGED**. See [Show variants only to VIP / B2B customers](show-variants-only-to-vip-or-b2b-customers.md).

</details>

<details>

<summary>A B2B customer can still see the variant after logging in</summary>

Check that:

* The customer really has the tag in Shopify admin > Customers, spelled exactly the same, with the same capitals.
* They are logged in on your storefront, not just in Shopify admin.
* A few minutes have passed since you saved the rule, then reload the page.
* The variant does not have **Always show** set, which overrides hide rules.

</details>

<details>

<summary>Different variants for different customer groups</summary>

Create one rule per group. For example:

* Rule 1: hide "Pack of 1" for customers tagged `B2B`.
* Rule 2: show "Case of 24" only for customers tagged `B2B`.
* Rule 3: hide "Summer Clearance" for customers tagged `Wholesale` or `B2B`.

</details>

## Things to know

* **Storefront only.** Customer tag rules hide variants on your storefront. They never unpublish variants from sales channels, even when Publishing is on. To stop hidden variants being bought through a direct link, see [Block hidden variants at checkout](block-hidden-variants-at-checkout.md).

## Using Shopify B2B (companies and catalogs)?

If your wholesale customers buy through **Shopify B2B** (companies, company locations and B2B catalogs), a **B2B catalog rule** is usually a better fit. It unpublishes the variants from the chosen company catalogs, so B2B buyers can't find them anywhere in that catalog. It needs the **Pro** plan or higher with Publishing on. An existing customer tag rule has a **Convert to B2B rule** button to switch it over.

{% content-ref url="hide-variants-from-markets-or-b2b-catalogs.md" %}
[hide-variants-from-markets-or-b2b-catalogs.md](hide-variants-from-markets-or-b2b-catalogs.md)
{% endcontent-ref %}

## Make the variants visible again

Go to **Hide specific variants > Apply to variants across all products**, find the rule card and delete it (**Delete rule**), or edit it and remove the tag.

## Still stuck?

See [Troubleshooting](../troubleshooting.md), or open the in-app chat from your Camouflage dashboard or email [raj@codecrux.dev](mailto:raj@codecrux.dev) and our team will help.
