---
description: >-
  Hide variant combinations you never created (unavailable variants) while
  keeping sold-out variants visible, for example crossed out or with a sold-out
  label. Explains the difference between sold out and unavailable in Shopify.
---

# Hide Unavailable variants but not sold-out variants

## What's the difference between "sold out" and "unavailable"?

This trips a lot of merchants up - they sound the same, but Shopify treats them differently:

* **Sold out** - The variant **exists in your admin** (you set it up with a price, SKU, inventory tracking, etc.) but it's currently at zero stock. Once you restock, it's back.
* **Unavailable** - The variant **doesn't exist in your admin**. The shopper sees the option only because some *other* size or colour fills out the combination grid.

Unavailable variants only happen when a product has **two or more option axes** (e.g. Size *and* Color).

<figure><img src="../.gitbook/assets/diagram-soldout-vs-unavailable.svg" alt="A Color x Size grid: Red/M is sold out (exists, 0 stock) while Blue/M is unavailable (never created). Both look clickable to a shopper but Camouflage can treat them separately."><figcaption>Sold-out variants exist in your admin at zero stock; unavailable ones were never created. Camouflage can treat them separately.</figcaption></figure>

### Example

You sell t-shirts with the following set up in admin:

| Color × Size | S | M | L | XL |
| ------------ | - | - | - | -- |
| Red          | ✅ | ✅ | ✅ | ✅ |
| Blue         | ✅ | ✅ | ✅ | ❌ |

* Red / XL might be **in stock** or **sold out** depending on inventory. Either way, it exists - you set it up.
* Blue / XL is **unavailable** - you never created it. Customers shouldn't be able to click it at all.

## When to use this setting

* You **want** to keep showing sold-out variants (e.g. as a strike-through, or to encourage "notify me when back" flows).
* You **don't want** to show combinations that were never created in the first place - they only confuse the shopper.

## How to enable it

1. Open Camouflage from your Shopify admin (**Apps > Camouflage**).
2. Go to **Setup** and stay on the **1. Setup** tab (refer to [Step 1](../camouflage-setup-guide/basic-configuration.md) if you haven't completed the basic setup yet).
3. Under **When a Variant Sells Out**, choose what shoppers should see for sold-out variants, for example **Strike-through**, **Append soldout text** or **None**. Any choice except **Hide** or **Unpublish** keeps sold-out variants visible.
4. Under **Action on Unavailable Variants**, tick **Hide Unavailable Variants**. The helper text reads "If unchecked, unavailable variants will follow the same action as sold out variants."
5. Save with Shopify's save bar at the top of the page.

That's it. Reload any product page (changes can take 2-5 minutes to appear because of Shopify caching): unavailable combinations are gone, while sold-out ones stay visible.

{% hint style="info" %}
New stores have **Hide Unavailable Variants** ticked by default. It is independent of the sold-out choice, so you can combine it with any option under **When a Variant Sells Out**.
{% endhint %}

## Related

* Want to also hide sold-out variants? See [Step 1: Setup basic configuration](../camouflage-setup-guide/basic-configuration.md) and pick **Hide** under **When a Variant Sells Out**.
* Hiding specific variants regardless of stock? See [Hide specific variants regardless of inventory quantity](hide-specific-variants-regardless-of-inventory-quantity.md).

## Still stuck?

Open the in-app chat from your Camouflage dashboard, or email [raj@codecrux.dev](mailto:raj@codecrux.dev) and our team will set it up for you.
