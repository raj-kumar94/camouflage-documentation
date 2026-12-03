---
description: >-
  A tour of Camouflage's Publishing page and its six tabs, with step-by-step
  instructions for Sync now, Pause and Resume, changing sales channels, Full
  cleanup, the variant health report and daily email, "Why is this variant
  hidden?", taken-back variants, Undo everything and Publishing history.
---

# 🧰 The Publishing page: sync, cleanup, health report and undo

Once [Publishing is on](remove-hidden-variants-from-search-and-collections.md), Camouflage unpublishes hidden variants from your sales channels and puts them back when they should return. The **Publishing** page is where you check that it is working, fix anything that looks off, and undo it if you need to.

Useful when:

* **You changed a rule and want it applied now** instead of waiting for the scheduled re-check.
* **A shopper says a variant is missing** and you want to know which rule hid it and what brings it back.
* **You republished a variant yourself** in Shopify and want to understand why Camouflage now leaves it alone.
* **You are cleaning up before uninstalling** and need every variant back on sale.

To open it: open Camouflage from your Shopify admin (**Apps > Camouflage**) and click **Publishing**. The page has six tabs: **Overview · Settings · Operations · Activity · Publishing history · Shopify events**.

<figure><img src="../.gitbook/assets/diagram-publishing-sync.svg" alt="Diagram of how Publishing keeps sales channels in sync: on paid plans a variant that sells out is unpublished within moments, every plan gets a scheduled full re-check every 24 hours and a Sync now button, variants you republish yourself are left alone, and Undo everything puts every variant back."><figcaption>How Publishing keeps your channels in sync.</figcaption></figure>

## What each tab is for

| Tab | Use it to |
| --- | --- |
| **Overview** | See the status (On / Off / Paused / Needs permission), last sync, managed channels, how many variants are unpublished and why, taken-back variants and variant health. Run **Sync now**. |
| **Settings** | Pause or resume, choose sales channels, choose what gets unpublished, turn on the daily health email, **Undo everything**, reset taken-back variants, and open Shopify Flow (Pro and above). |
| **Operations** | Run a **Full cleanup**, a **Variant health report**, or look up **Why is this variant hidden?** If our team has turned it on for your store, **Custom variant logic** is here too. |
| **Activity** | See every sync, cleanup, report and scheduled change: when it ran, what it did, how many changes, status and how long it took. |
| **Publishing history** | See every single variant hidden or shown, with the reason. |
| **Shopify events** | See who created, edited, published, unpublished or deleted a variant or product, in Shopify's own log. |

Banners at the top of the page tell you when something needs you: "Publishing is paused", "Camouflage needs one more permission", "Your store is over your plan's publishing limit", or "A Shopify Flow step could not run". A progress bar shows while a sync runs.

## Sync now

Camouflage syncs on its own: on paid plans a sold-out or restocked variant is updated within moments, and on every plan the whole catalog is re-checked on a schedule (every 24 hours by default). Use **Sync now** when you want changes applied immediately, for example right after editing a rule.

1. Go to **Publishing > Overview**.
2. In the **Publishing status** card, click **Sync now**.
3. In the **Sync now?** dialog, click **Start sync**. The progress bar shows while it runs, and the run appears on the **Activity** tab.

## Pause and resume Publishing

Pausing stops all syncing. Variants that are already unpublished stay as they are, and your settings and channel choices are kept.

1. Go to **Publishing > Settings**.
2. Under **Channels & sync**, click **Pause** and confirm.
3. To start again, click **Resume** there, or **Resume publishing** on the "Publishing is paused" banner.

Pausing does not put variants back on sale. For that, use [Undo everything](#undo-everything).

## Change which sales channels are managed

1. Go to **Publishing > Settings**.
2. Under **Channels & sync**, next to **Sales channels** ("X of Y channels selected"), click **Manage**.
3. Tick or untick channels and save.

On the Free plan only the Online Store is available. Point of Sale can't be managed by apps, so it is never affected. If no channels are selected, nothing is unpublished.

## Full cleanup

Full cleanup re-checks every variant against your rules and fixes anything that drifted, for example after you edited products outside Camouflage. It previews first, so nothing changes until you approve.

1. Go to **Publishing > Operations**.
2. In **Full cleanup**, click **Preview changes**. Camouflage checks your catalog; nothing is changed yet.
3. Review the preview. Click **Download the full list (CSV)** if you want to see every variant affected.
4. Click **Apply changes** to go ahead, or **Discard preview** to cancel. "Cleanup finished" appears when it is done.

## Variant health report and daily health email

The **Variant health report** is read-only. It lists variants that often cause problems: **No image**, **Priced at $0**, **Sold out**, **Empty SKU**, and **Unpublished now**.

1. Go to **Publishing > Operations** (or click **Run a new report** in the **Variant health** card on Overview).
2. In **Variant health report**, click **Run report** and wait while Camouflage scans your catalog. The report never changes anything.
3. Review the list, or click **Download Excel** or **Download CSV**.

To get a summary by email:

1. Go to **Publishing > Settings > Daily health email**.
2. Switch on **Send me a daily summary**. It saves right away. The email is only sent on days when there are issues.
3. Click **Send a report now** any time you want one immediately. Switch the setting off to stop the emails.

## Why is this variant hidden?

1. Go to **Publishing > Operations**.
2. In **Why is this variant hidden?**, search by product, variant or SKU and pick the variant.
3. Camouflage shows which rule is hiding it, **What brings it back** (for example restocking it, or removing it from Always hide), and recent activity on the variant.

## Taken-back variants

If you republish a variant in Shopify that Camouflage had unpublished, Camouflage treats that as your decision: it leaves that variant alone on that channel from then on, even if a rule still says it should be hidden. The variant stays hidden in the variant picker on your product pages, but it stays published on that channel, so it can show up in search, filters and collections until you reset it. The Overview tab shows "You took back control of N variants".

To hand variants back to Camouflage:

1. On **Publishing > Overview**, click **Review and reset** (or go to **Publishing > Settings > Store-wide actions** and click **Review** next to **Reset taken-back variants**).
2. The **Variants you took back** list shows each variant, when you took it back and which channels Camouflage had unpublished it from.
3. Select the variants and click **Reset selected**. To hand back all of them, use **or let Camouflage manage all N again** on the Overview card.
4. On the next sync, Camouflage applies your rules to those variants again.

## Undo everything

**Undo everything** republishes every variant Camouflage ever unpublished, on the channels it removed them from. Use it before uninstalling, or if you want to start over.

1. Go to **Publishing > Settings > Store-wide actions** and click **Undo everything**.
2. Camouflage works out exactly what will change, then shows how many variants will be republished.
3. Tick "I understand every variant Camouflage unpublished will go back on my sales channels".
4. Click **Republish N variants**.

Your hide rules stay saved, but **Publishing stays paused** afterwards so the same variants aren't unpublished again straight away. Click **Resume** when you want Publishing back on.

{% hint style="warning" %}
**Uninstalling?** Variants Camouflage unpublished stay unpublished after the app is removed. Run **Undo everything** and let it finish before you uninstall.
{% endhint %}

## Publishing history and Shopify events

**Publishing history** lists every variant Camouflage hid or showed on your channels.

1. Go to **Publishing > Publishing history**.
2. Use **Search** to find a product or variant.
3. Filter by **Action**: **Hidden (unpublish)** or **Shown (publish)**.
4. Filter by **Source / reason** to see, for example, only sold-out changes or changes made by **Shopify Flow**.
5. Click the clock icon on a row to open **Shopify events for this variant**.

The **Shopify events** tab shows Shopify's own record of who created, edited, published, unpublished or deleted any variant or product, including changes made by you, your staff or other apps. Shopify keeps these events for 1 year. It is the quickest way to spot another app or a staff member republishing variants.

## Custom variant logic (on request)

Some stores need a rule the normal settings can't express, usually one that depends on the other variants of the same product. For example: "hide the single album while a bundle of the same album is in stock". Our team can write a small piece of custom logic for your store that runs after Camouflage's own rules and decides which variants stay published.

This is not switched on by default. Open the in-app chat or email [raj@codecrux.dev](mailto:raj@codecrux.dev) and ask our team to enable it. Once it is on, a **Custom variant logic** card appears at the bottom of **Publishing > Operations**. Depending on what we set up, you can view it only, or view and edit it.

The card's status tells you whether it is working: **Running**, **Off**, or **On, but not running** (Publishing is off or paused, so the logic isn't applied).

If you can edit it, a change goes live only after it is tested on a real product:

1. Under **Test on product**, search by product name or SKU, or paste a product ID or the product's admin link. Pick the product.
2. Click **Validate + preview**. Camouflage runs your code on that product and lists every variant: where it is published right now, what Camouflage decided, what your code decides, and what the next sync would do with it. A variant you manage by hand shows **left alone**. Nothing changes yet.
3. If it looks right, click **Save + enable**. Code that fails the test is not saved.

Click **Turn off** to stop it at any time. Camouflage then goes back to its own rules on the next sync. **Show history** lists earlier versions so you can restore one.

## Common questions

<details>

<summary>Why is a variant still unpublished after I removed the rule?</summary>

Rule changes apply on the next sync. Click **Sync now** on **Publishing > Overview**, or wait for the scheduled re-check (every 24 hours by default). If it is still unpublished, check **Why is this variant hidden?** on the Operations tab; another rule, a hand pick or a schedule may also be hiding it.

</details>

<details>

<summary>Why is a variant visible on a channel although a rule hides it?</summary>

The usual reasons:

* **You took it back.** Someone republished it in Shopify, so Camouflage leaves it alone. See [Taken-back variants](#taken-back-variants).
* **Publishing is paused.** Check for the "Publishing is paused" banner.
* **That rule type is switched off** under **Publishing > Settings > Which rules also unpublish**.
* **The channel is not managed.** Check **Sales channels** on the Settings tab.
* **The rule never unpublishes.** Country rules and customer tag rules only hide on the storefront, as do variant quantity rules.
* **The sync hasn't run yet.** Click **Sync now**.

</details>

<details>

<summary>How quickly do changes apply?</summary>

On paid plans within your product limit, sold-out and restocked variants update within moments. Hand picks apply when you save. Rule changes apply on the next sync or when you press **Sync now**. Every plan gets a full re-check on a schedule (every 24 hours by default). Your storefront can take 2-5 minutes to show changes because of Shopify caching.

</details>

<details>

<summary>What happens to unpublished variants if I uninstall Camouflage?</summary>

They stay unpublished. Camouflage can't republish them after it has been removed. Run **Undo everything** first, wait for it to finish, then uninstall.

</details>

<details>

<summary>Does anything get deleted?</summary>

No. Unpublishing only controls where a variant is for sale. Variants, inventory, prices and history stay in your Shopify admin.

</details>

## Still stuck?

Open the in-app chat from your Camouflage dashboard, or email [raj@codecrux.dev](mailto:raj@codecrux.dev) and our team will take a look.
