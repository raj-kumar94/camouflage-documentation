---
description: >-
  Turn on Publishing in Camouflage so sold-out and hidden variants are
  unpublished from your Shopify sales channels (storefront search, filters,
  collections, Shop and other channels) and put back automatically when they
  should return. Available on every plan, with product and channel limits per
  plan.
---

# 🚀 Remove hidden variants from search & collections (Publishing)

Hiding a variant on the product page does not make Shopify forget about it. Shopify still counts that variant as published, so it keeps showing up in places the product page never touches:

* **storefront search** still finds it,
* **collection filters** (size, color, availability) still offer it,
* other **sales channels** connected to your store (for example Shop or Google) still list it.

**Publishing** closes that gap. Instead of only hiding the variant visually, Camouflage asks Shopify to **unpublish** it from the sales channels you choose. On that channel the variant is simply not for sale: no search result, no filter option. When the variant should come back (it restocks, you unhide it, or the rule hiding it no longer matches), Camouflage publishes it again.

Real-world scenarios:

* **Sold-out sizes in filters.** A shopper filters "Size: XS", clicks a dress, and finds XS sold out. With Publishing on, sold-out XS variants are off the channel, so the filter stops sending shoppers to dead ends.
* **Discontinued colors in search.** You hid "Christmas Red" with a rule, but it still appears in search. Publishing takes it off the channel.
* **A product that should leave Shop but stay on your Online Store.** Pick which channels Camouflage manages.

{% hint style="info" %}
Nothing is ever deleted. Unpublished variants stay in your Shopify admin with their inventory, prices and history. Point of Sale is never touched.
{% endhint %}

<figure><img src="../.gitbook/assets/diagram-publishing-sync.svg" alt="Diagram of how Publishing keeps sales channels in sync: on paid plans a variant that sells out is unpublished within moments, every plan gets a scheduled full re-check every 24 hours and a Sync now button, variants you republish yourself are left alone, and Undo everything puts every variant back."><figcaption>Publishing unpublishes hidden variants, re-checks on a schedule, and never touches variants you took back.</figcaption></figure>

## Plan limits for Publishing

Every plan can use Publishing. Plans differ in how many products it manages and which channels it can reach:

| Plan       | Unpublishes variants on up to | Sales channels       | Markets & B2B catalogs |
| ---------- | ----------------------------- | -------------------- | ---------------------- |
| Free       | 100 products                  | Online Store only    | -                      |
| Basic      | 1,000 products                | Multiple channels    | -                      |
| Pro        | 5,000 products                | Multiple channels    | Yes                    |
| Enterprise | 20,000 products               | Multiple channels    | Yes                    |

* **Over your plan's product limit?** The limit counts every product in your store except archived ones. Publishing settings become read-only and the Publishing page shows "Your store is over your plan's publishing limit" with a **See plans** button. Sold-out variants are still hidden on your storefront.
* Compare plans on the **Upgrade** page inside Camouflage.

## Before you start

1. Make sure Camouflage is set up on your theme. See [Step 1](../camouflage-setup-guide/basic-configuration.md).
2. The first time you turn on Publishing, Shopify asks you to approve an extra permission so Camouflage can manage where variants are published. Only the store owner, or staff with the "Manage and install apps and channels" permission, can approve it.

## Turn on Publishing

1. Open Camouflage from your Shopify admin (**Apps > Camouflage**) and go to **Publishing**.
2. On the **Overview** tab, click **Turn on Publishing**.
3. In the **Turn on Publishing?** dialog, tick what should be taken off your sales channels:
   * **Variants that are out of stock** (Camouflage may ask you to **Allow inventory access**),
   * **Variants you picked by hand** (on the Hide specific variants page),
   * **Variants matching your hide rules** (your global rules).
4. Click **Turn on**. If Shopify asks for permission, click **Grant permission and turn on** and approve it.
5. The status badge changes to **On**. If you ticked hand-picked variants or hide rules, Camouflage opens a preview of the variants it will take off your sales channels. Review it and click **Remove N from sales channels** to apply it. Out-of-stock variants are handled by the automatic sync that follows.

{% hint style="info" %}
**Other ways to turn it on.** Choosing **Unpublish** as the sold-out action on **Setup > 1. Setup** turns Publishing on when you save. The **Unpublish selected variants** checkbox on the **Hide specific variants** page does the same for your hand-picked, rule-based and scheduled hides.
{% endhint %}

## Choose what gets unpublished (Publishing > Settings)

All Publishing settings live on **Publishing > Settings**. Changes use Shopify's save bar, so click **Save** when you are done.

### Hiding rules

* **Variants that are out of stock** - taken off sale when they run out, and put back when they restock.
* **Keep continue-selling variants** - don't unpublish variants that keep selling when out of stock. Recommended if you take preorders or backorders.

### Which rules also unpublish

* **Variants you picked by hand** - variants set to **Always hide** on the Hide specific variants page.
* **Variants matching your hide rules** - global rules that match by option, title, SKU, tag or type.
* **Scheduled hides** - unpublished at the start date and republished at the end date.

Country-based hiding never unpublishes. Hiding by customer tag and variant quantity rules only work on the storefront too.

{% hint style="warning" %}
If you switch off your last unpublish rule, Camouflage warns you with "This turns off your last unpublish rule" before saving.
{% endhint %}

## Choose your sales channels

1. Go to **Publishing > Settings**.
2. Under **Channels & sync**, find **Sales channels** (it shows something like "1 of 2 channels selected") and click **Manage**.
3. Tick the channels Camouflage should manage and save. **Online Store** is selected by default. On the Free plan only Online Store is available.

If no channel is selected, nothing gets unpublished.

{% hint style="warning" %}
**Point of Sale is not supported.** Shopify does not let apps manage variant publishing on POS, so in-store sales are never affected.
{% endhint %}

You can also pick channels from the **Hide specific variants** page. Next to **Unpublish selected variants** there is a small channels button showing how many channels are managed (for example `1/2`):

<figure><img src="../.gitbook/assets/nat-pub-checbox-HSVtab.png" alt="The Hide specific variants page with the unpublish checkbox ticked, highlighted with a red arrow, next to a channels button showing 1/2."><figcaption>The unpublish checkbox on the Hide specific variants page. In the current app it is labelled "Unpublish selected variants".</figcaption></figure>

<figure><img src="../.gitbook/assets/nat-pub-sales-channels-count.png" alt="Close-up of the channels button next to the unpublish checkbox, showing 1/2 channels managed."><figcaption>The number shows how many of your sales channels Camouflage manages.</figcaption></figure>

<figure><img src="../.gitbook/assets/nat-pub-channel-selection.png" alt="The Sales channels dialog with Online Store and Shop ticked, Point of Sale greyed out as not supported, and the Save button in Shopify's save bar highlighted."><figcaption>Tick the channels to manage, click Done, then Save.</figcaption></figure>

For a single product you can override the channels while hiding its variants, for example to take a variant off Shop but keep it on your Online Store:

<figure><img src="../.gitbook/assets/individual-variant-channel-selection.png" alt="The variant editor for one product with a variant selected and the Channels picker open, showing Online Store ticked, Point of Sale not supported and Shop unticked."><figcaption>Per-product channel choice in the variant editor.</figcaption></figure>

## How sync works

You don't choose a sync speed; Camouflage handles it:

* **Paid plans (within your product limit):** when a variant sells out or restocks, Camouflage unpublishes or republishes it within moments.
* **All plans:** Camouflage re-checks your whole catalog on a schedule, every 24 hours by default. On the Free plan this scheduled re-check is how sold-out variants get updated.
* **Hand picks** apply as soon as you save. **Rule changes** apply on the next sync; after editing a rule Camouflage offers **Sync now** or **Later**.
* **Sync now** (on **Publishing > Overview**, or next to **Unpublish selected variants**) re-checks everything right away.

## Variants you republish yourself ("taken back")

If you republish a variant that Camouflage unpublished, Camouflage treats that as your decision and leaves that variant alone on that channel. The Overview tab shows "You took back control of N variants". You can hand them back to Camouflage at any time. Step-by-step: [The Publishing page](manage-publishing-sync-cleanup-and-undo.md#taken-back-variants).

Camouflage also never republishes something it did not unpublish. If you took a product off a channel yourself, it stays off.

## Pause, resume or undo

* **Pause:** **Publishing > Settings > Channels & sync > Pause**. Syncing stops, already-unpublished variants stay as they are, and your settings are kept. Click **Resume** (or **Resume publishing** on the banner) to pick back up.
* **Undo everything:** **Publishing > Settings > Store-wide actions > Undo everything** republishes every variant Camouflage ever unpublished. Publishing stays paused afterwards.

{% hint style="warning" %}
**Planning to uninstall Camouflage?** Variants Camouflage unpublished stay unpublished after you uninstall. Run **Undo everything** first, wait for it to finish, then uninstall.
{% endhint %}

## Go further on the Publishing page

Full cleanup, the variant health report, "Why is this variant hidden?", taken-back variants and Publishing history are covered here:

{% content-ref url="manage-publishing-sync-cleanup-and-undo.md" %}
[manage-publishing-sync-cleanup-and-undo.md](manage-publishing-sync-cleanup-and-undo.md)
{% endcontent-ref %}

Publishing keeps variants out of search and collections, but a shopper with an old direct link can still reach checkout. Pair it with checkout validation:

{% content-ref url="block-hidden-variants-at-checkout.md" %}
[block-hidden-variants-at-checkout.md](block-hidden-variants-at-checkout.md)
{% endcontent-ref %}

To unpublish variants from one Shopify Market or B2B catalog only (Pro and above):

{% content-ref url="hide-variants-from-markets-or-b2b-catalogs.md" %}
[hide-variants-from-markets-or-b2b-catalogs.md](hide-variants-from-markets-or-b2b-catalogs.md)
{% endcontent-ref %}

## FAQs

<details>

<summary>Will my variants or their data get deleted?</summary>

No. Unpublishing only controls where a variant is offered for sale. The variant, its inventory, prices, images and history stay in your Shopify admin.

</details>

<details>

<summary>Can I still see unpublished variants in my Shopify admin?</summary>

Yes. Your admin always shows the full catalog. Only shopper-facing channels are affected.

</details>

<details>

<summary>Does Publishing replace normal Camouflage hiding?</summary>

No, it works alongside it. Storefront hiding updates the product page in the shopper's browser; Publishing cleans up search, filters and other channels.

</details>

<details>

<summary>Is Publishing only for paid plans?</summary>

No. Every plan can use it. The Free plan covers up to 100 products on the Online Store, and sold-out changes are picked up by the scheduled re-check (every 24 hours by default) or when you press **Sync now**. Paid plans cover more products and channels, and apply sold-out changes within moments.

</details>

<details>

<summary>Why are the Publishing settings greyed out?</summary>

Either Publishing is off (turn it on from the Overview tab), or your store has more products than your plan's publishing limit. The greyed-out control tells you which when you hover it.

</details>

## Still stuck?

Open the in-app chat from your Camouflage dashboard, or email [raj@codecrux.dev](mailto:raj@codecrux.dev) and our team will help.
