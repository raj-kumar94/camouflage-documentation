---
description: >-
  Hide chosen variants automatically between a start and end date and time, then
  bring them back without lifting a finger. Useful for seasonal colours,
  pre-launch products, limited-time bundles and restock blackouts.
---

# Schedule hide variants for launches, sales & seasonal items

Schedule hide lets you pick a **From** and **To** date and time for specific variants. Inside that window the variants are hidden, exactly as if you had clicked **Always hide**. Before and after the window they behave normally. No need to remember to flip anything on launch day.

<figure><img src="../.gitbook/assets/diagram-schedule-hide-timeline.svg" alt="A timeline showing a Christmas Red variant: visible before Nov 1, hidden between the From (Nov 1) and To (Dec 31) markers, and visible again afterwards - all automatic."><figcaption>Set a From and To date; Camouflage hides the variant inside the window and brings it back after.</figcaption></figure>

Real-world scenarios:

* **Restock blackout.** Your supplier can't deliver "Navy / XL" between Aug 15 and Aug 30. Hide it for that period so nobody orders what you can't ship.
* **Pre-launch reveal.** You added a new colourway in advance but it should only appear on launch day at 10:00 AM. Hide it from now until that moment.
* **End of a limited offer.** A "Black Friday Bundle" should disappear at 11:59 PM on Cyber Monday. Hide it from then until far in the future.
* **Seasonal colours.** Hide "Christmas Red" for the months you don't sell it.

{% hint style="info" %}
**Plan:** Schedule hide is part of picking specific variants, which needs a paid plan (**Basic** up to 5 products, **Pro** and **Enterprise** unlimited).
{% endhint %}

## Before you start

1. Make sure the theme setup is done. Refer to [Step 1](../camouflage-setup-guide/basic-configuration.md).
2. Check the time zone. The schedule dialog uses the **time zone of the computer (browser) of whoever sets the schedule**, and shows it at the top of the dialog. If a teammate in another country sets up the schedule, the times they enter are in their time zone, not your store's. Every **Scheduled** badge shows the time zone it is displayed in (for example "3:30 PM PDT"), and when your browser's time zone differs from your store's, the variant editor shows a **Schedule times in: your time / store time** switch so you can read the schedule either way.

## Schedule-hide a variant

1. Open Camouflage from your Shopify admin (**Apps > Camouflage**) and go to **Hide specific variants**.
2. Open the **Select variants individually** tab, search for the product and click **Manage variants**.
3. Select the variants. **Find variants by option** (Smart select) helps pick, for example, every "Christmas Red" variant at once.
4. Click **Schedule hide…**.
5. Check the **Time Zone** shown in the dialog, then set the **From** and **To** date and time. Both are required and **From** must be before **To**. If your browser's time zone differs from your store's, the dialog also shows the window converted to the store's time zone.
6. Click **Schedule Hide**.

The variants get a **Scheduled** badge. After the **To** time passes the badge changes to **Expired** and the variant is no longer hidden.

{% hint style="info" %}
Each variant has one schedule window. Scheduling the same variant again with new dates replaces its old window.
{% endhint %}

## Also take scheduled variants off your sales channels

On its own, a scheduled hide removes the variant from your product pages. Shopify still sees the variant as published, so it can still appear in storefront search, collection filters and other sales channels.

If [Publishing](remove-hidden-variants-from-search-and-collections.md) is on and **Scheduled hides** is turned on under Publishing > Settings > **Which rules also unpublish**:

* The **Schedule hide…** dialog shows your sales channels as chips. Choose where the variant should be taken off sale.
* At the **From** time the variants are unpublished from those channels, and at the **To** time they are published back, usually within a few minutes of the times you set.
* If you untick every channel, the variants are only hidden on the storefront and nothing is unpublished.

## Common scheduling patterns

### Hide only inside a window (restock blackout, temporary pause)

Set **From** and **To** to the blackout dates. Outside the window the variant is visible.

### Hide until a launch, then reveal automatically

* **From:** now (or any time before today).
* **To:** your launch moment, for example June 1, 10:00 AM.

At 10:00 AM on June 1 the variant appears on its own.

### Hide after a date, for good

* **From:** the cut-off date and time.
* **To:** far in the future, for example 2099.

### Show a variant only during a sale

Because each variant has one window, you can automate one side of the sale: schedule the hide from now until the sale starts, so the variant appears on sale day. When the sale ends, click **Always hide** (or set a new schedule starting at the end of the sale).

## Worked example: Navy XL restock blackout

1. **Select variants individually** > search "Harbor Hoodie" > **Manage variants**.
2. In **Find variants by option**, tick Color = Navy and Size = XL, then **Select these 1**.
3. Click **Schedule hide…**. The dialog shows **Time Zone: America/New_York**, which matches your store.
4. **From:** Aug 15, 12:00 AM. **To:** Aug 30, 11:59 PM. Click **Schedule Hide**.
5. The variant shows **Scheduled**. On Aug 15 it disappears from the product page; on Aug 31 it is back, and the badge reads **Expired**.

## Make scheduled variants visible again early

1. Open the product with **Manage variants**.
2. Select the variants with a **Scheduled** badge.
3. Click **Undo actions** and choose **Undo scheduled hide**.

Scheduled hides on many products? Filter the list by **Scheduled hide**, export the CSV, mark the rows and upload it back with **Undo from CSV**. Steps in [Undo on many products at once](hide-specific-variants-regardless-of-inventory-quantity.md#undo-on-many-products-at-once-csv).

## Combining with other features

* **Schedule + country:** schedule hide and [Hide from countries](hide-specific-variants-based-on-countries.md) can be set on the same variant. The variant is hidden if either applies.
* **Many products at once:** global rules on the **Apply to variants across all products** tab **cannot be scheduled**. To schedule, select the variants per product as above, or open the in-app chat and our team will suggest the best approach for a large catalogue.

## Related

* [Hide specific variants regardless of inventory quantity](hide-specific-variants-regardless-of-inventory-quantity.md) - for hides without an end date
* [Hide specific variants based on countries](hide-specific-variants-based-on-countries.md)
* [Remove hidden variants from search & collections](remove-hidden-variants-from-search-and-collections.md) - also clear scheduled variants from search, filters and other channels during the window

## Still stuck?

If a schedule starts or ends at the wrong time, check the time zone shown in the **Schedule hide…** dialog first. Then see [Troubleshooting](../troubleshooting.md), or open the in-app chat from your Camouflage dashboard or email [raj@codecrux.dev](mailto:raj@codecrux.dev) and our team will help.
