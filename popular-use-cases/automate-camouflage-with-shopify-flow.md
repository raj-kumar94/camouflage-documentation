---
description: >-
  Use Camouflage's three Shopify Flow steps (Sync product, Hide variant, Show
  variant) in your own workflows, or install the ready-made template, so new or
  re-activated products are checked against your Camouflage rules
  automatically. Requires the Pro plan or above and Publishing turned on.
---

# 🧩 Automate Camouflage with Shopify Flow

Camouflage checks your catalog on its own schedule, and you can press **Sync now** at any time. Sometimes neither is what you want: a product was just created by an app, a supplier feed or an AI assistant, and you want it checked against your Camouflage rules the moment it goes live, not at the next sweep. Or something outside Camouflage should decide when a variant is hidden, like a tag being added. Shopify Flow closes that gap. Camouflage adds three steps to the Flow editor, and any workflow you build can use them.

Real-world scenarios:

* **Products created by an assistant or an app.** An AI agent or a PIM creates draft products and tags them. When the product is set to Active, Flow asks Camouflage to check it right away, so a sold-out or rule-blocked variant never shows up for even an hour.
* **Hide on a tag.** Your team adds a `discontinued` tag to a variant's product. Flow hides the variant in Camouflage the same minute, and shows it again if the tag comes off.
* **A product goes back to draft and returns.** Every time it becomes Active again, Camouflage re-checks it with no one remembering to press a button.

{% hint style="info" %}
**Plan and prerequisite:** Shopify Flow steps need the **Pro or Enterprise plan**, a store within your plan's product limit, and **Publishing** turned on in Camouflage.
{% endhint %}

## Before you start

1. You are on the **Pro plan or above**, and your store is within that plan's product limit (5,000 products on Pro, 20,000 on Enterprise). Otherwise a step shows a plan message when you save the workflow, naming the plan you need, and does nothing until you upgrade.
2. Turn on **Publishing** in Camouflage (the steps sync variants on your sales channels, so Publishing needs to be on). See [Remove hidden variants from search & collections](remove-hidden-variants-from-search-and-collections.md).
3. Install **Shopify Flow** from the Shopify App Store if your store does not have it yet. It is free.

## The three Camouflage steps

| Step in the Flow editor         | What it does                                                                                                                                                    | You give it                                                        |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| **Sync product in Camouflage**  | Re-checks one product against all your Camouflage rules and hides or shows its variants accordingly. Nothing is hidden without a matching rule.                 | The product. Usually mapped automatically from the trigger.        |
| **Hide variant in Camouflage**  | Adds one variant to **Always hide**, exactly as if you had ticked it on the Hide specific variants page. It stays hidden until you show it again.               | The product and the variant's numeric ID.                          |
| **Show variant in Camouflage**  | Takes the variant out of **Always hide** and puts it back on sale wherever Camouflage had removed it. Tick **Keep visible** to also add it to **Always show**. | The product, the variant's numeric ID, and the Keep visible option. |

{% hint style="info" %}
A variant you unpublished yourself in Shopify is never touched. Camouflage only republishes what it hid, so the Show step leaves your own changes alone.
{% endhint %}

## The quickest start: use the template

1. In your Shopify admin, open **Shopify Flow** and click **Templates**.
2. Search for **Camouflage** and open **Sync a product in Camouflage when it becomes active**.
3. Click **Install**, then turn the workflow on.

The template runs whenever a product's status changes to **Active** or **Unlisted** (a product set to draft or archived is skipped), and asks Camouflage to sync that product. There is nothing to configure.

You can also open Shopify Flow from Camouflage: **Publishing > Settings > Shopify Flow > Open Shopify Flow**.

## Build your own workflow

1. In Shopify Flow, click **Create workflow** and pick a trigger, for example **Product status updated** or **Product tag added**.
2. Add a condition if you need one. For status changes, check that the product status is Active (or Unlisted) so draft and archived changes are skipped.
3. Click **Add action**, choose **Camouflage**, and pick the step you want.
4. For **Sync product**, the product is filled in from the trigger. For **Hide variant** and **Show variant**, also set the **Variant ID**: paste a numeric ID, or map it from a variant in an earlier step (for a **Product variant** trigger, use the variant's `legacyResourceId`).
5. Save and turn the workflow on.

## Worked example: an assistant creates the products

A store uses an AI assistant to create draft products overnight and tag them. Each morning the team reviews the drafts and sets the good ones to Active. With the template installed:

1. The team sets a product to Active.
2. Flow fires, sees the status is Active, and runs **Sync product in Camouflage**.
3. Within a minute or so, any variant of that product that matches a Camouflage rule (sold out, blocked by a global rule, always hidden) is off the sales channels, and the rest are on sale. Nobody opened Camouflage.

## Good to know

* **It is the same check as Sync now, for one product.** The step follows your rules exactly. It does not add rules of its own.
* **Hide is Always hide.** A variant hidden by the Hide step shows up on the Hide specific variants page under Always hide, and periodic syncs keep it hidden. Remove it there or use the Show step to bring it back.
* **Steps run one after another.** If a store-wide sync is already running, a Flow step waits its turn, so it can take a minute to land.
* **Fast flip-flops are refused.** If a workflow hides and shows the same variant more than five times in ten minutes, the run fails in Flow with "Too many changes on this variant in 10 minutes" and the variant is left as it is. Check your workflow for a loop; once changes slow down, it works again.
* **Where to see what happened.** Every change a Flow step makes is listed on the **Publishing history** tab of the Publishing page, with the source **Shopify Flow** (use the **Source / reason** filter to see only those). Failed runs, with the reason, are in Flow's own run log, and Camouflage shows a "A Shopify Flow step could not run" banner on the Publishing page.

## Still stuck?

Open the in-app chat from your Camouflage dashboard, or email [raj@codecrux.dev](mailto:raj@codecrux.dev) and our team will set it up for you.
