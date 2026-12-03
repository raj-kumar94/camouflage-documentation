---
description: >-
  Ask Shopify Sidekick what Camouflage is hiding and why, and let it prepare
  changes for you: hide or show variants by option value, on one product, on
  products with a tag, or across your store. You confirm every change in
  Camouflage with one click.
---

# 🤖 Use Camouflage with Shopify Sidekick

Sidekick is the AI assistant built into your Shopify admin. With Camouflage installed, you can ask it about your hidden variants in plain words ("Why is the Small size hidden?") instead of digging through pages. When you want to change something, Sidekick finds the right variants or rule and opens Camouflage with everything already filled in, so you only check it and click once.

Real-world scenarios:

* **A customer says a size is missing.** Ask "Why is the Red / M variant of the Classic Tee hidden?" and Sidekick tells you the reason: sold out, a hide rule, hidden by hand, or unpublished from a sales channel.
* **A print run is delayed.** Ask "Hide all Print Only variants of this product" while you are on the product page. Sidekick opens Camouflage with those variants ticked, and you click **Always hide**.
* **A colour is back in stock everywhere.** Ask "Unhide Sky Blue". Sidekick lists every rule and every hand-picked variant that hides Sky Blue, and opens a review page where you confirm.

{% hint style="info" %}
**Sidekick never changes anything on its own.** Shopify only lets Sidekick read information from apps. Every change is made by you in Camouflage, after you see the list of what will change.
{% endhint %}

## Before you start

1. Make sure Camouflage is installed and set up. See [Step 1: Setup basic configuration](../camouflage-setup-guide/basic-configuration.md).
2. Open Sidekick from your Shopify admin. Sidekick is available on most stores; Shopify decides where it is offered.
3. The first time you ask about Camouflage, Sidekick asks **"Allow Sidekick to use Camouflage Hide Variants for this request?"**. Choose **Yes**, or **Yes, and don't ask again** so it stops asking. If you choose No, Sidekick answers without Camouflage.

{% hint style="info" %}
Start your question with "Using Camouflage," when Sidekick does not pick Camouflage on its own, for example "Using Camouflage, which variants of the Classic Tee are hidden?".
{% endhint %}

## Ask questions

Sidekick reads these answers straight from Camouflage. Nothing changes.

| You want to know | Ask Sidekick something like |
| --- | --- |
| Whether Camouflage is set up and running: your plan, whether it is on in your live theme, which automatic rules are on, and whether Publishing is on and for which sales channels | "Is Camouflage working?" |
| How many variants Camouflage is hiding: hidden by hand, on a schedule, and unpublished from sales channels, by reason and by channel | "How many variants is Camouflage hiding?" |
| Which hide rules you have, written as plain sentences | "What hide rules do I have?" |
| Which variants of one product are hidden, kept visible or unpublished, and why | "Which variants of the Classic Tee are hidden?" |
| Why one variant is hidden, or why it is still showing when you expected it hidden | "Why is the Red / M variant of the Classic Tee hidden?" or "Why is XS still showing?" |
| Which products are unpublished from sales channels right now | "Which products are unpublished right now?" |
| What Camouflage published or unpublished recently | "What did Camouflage unpublish today?" |

{% hint style="info" %}
Variants hidden because they are sold out are worked out live, the moment a shopper opens the page, so Camouflage keeps no count of them. Sidekick tells you which automatic rules are on instead, and shows the sold-out variants when you ask about one product.
{% endhint %}

## Hide or show variants

Name the option value (a colour, a size, a style) and where. Sidekick shows you what will change and gives you a link. The link opens Camouflage with everything filled in, and nothing is saved until you click.

| You ask | Sidekick shows you | You finish it in Camouflage by |
| --- | --- | --- |
| "Hide all Print Only variants of this product" (or name the product) | The product's variants with that value, and which are already hidden | Clicking **Always hide**. The editor opens with those variants already ticked. |
| "Hide Sky Blue on products tagged TShirt" | The new hide rule and the products it matches, with the exact spelling your store uses | Clicking **Save** on the new rule. It also covers products you add later with that tag. |
| "Hide XS everywhere" | The new hide rule and the products it matches | Clicking **Save** on the new rule. |
| "Unhide Sky Blue" or "Undo always hide for Indigo Stripe" | Every hide rule that includes the value, and every variant you hid by hand that has it | Unticking anything you want to keep hidden, then clicking the confirm button on the review page. |
| "Show Print Only again on this product" | Which of the product's variants are hidden by hand and which by a rule | Clicking **Undo always hide** for variants hidden by hand, or **Always show** for variants hidden by a rule. The editor opens with them ticked. |

Good to know:

* **Spelling is forgiving.** "sky-blue" finds "Sky Blue". Capital letters, spaces and hyphens do not matter.
* **One product or many.** Say "this product" or name a product to change only that product. Say "products tagged ..." or "everywhere" to create a rule for many products.
* **Removing a value from a rule shows it again on every product that rule covers.** The review page says so, and a rule left with no values is deleted. To show a value again on one product only, ask about that product and use **Always show**.
* **Hiding variants on a product by hand needs a paid plan** (Basic covers 5 products, Pro and Enterprise have no limit). See [Plans and pricing](../overview/plans-and-pricing.md).
* **Publishing follows your settings.** If Publishing is on, Camouflage updates your sales channels exactly as it does when you make the same change yourself in Camouflage.

## Go somewhere in Camouflage

You can also ask Sidekick to take you to a page: "Help me set up Camouflage", "Start the Camouflage setup tour", "Open my Camouflage publishing settings", or "Open my publishing history for SKU 123".

## Good to know

* **Sidekick words answers in its own way.** It may shorten or rephrase what Camouflage returns. The page the link opens always shows the full, exact list.
* **Long lists are shortened.** Sidekick shows up to about 20 products at a time. The page in Camouflage shows all of them.
* **If Sidekick says Camouflage is unavailable,** ask again in a minute. If it keeps happening, contact us with the time you asked and we will check it.

## Still stuck?

Open the in-app chat from your Camouflage dashboard, or email [raj@codecrux.dev](mailto:raj@codecrux.dev) and our team will help.
