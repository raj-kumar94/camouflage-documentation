---
description: >-
  Step 3 of setting up Camouflage (optional): choose what gets hidden (sold
  out, $0 price, no image, low stock), where Camouflage runs (quick views,
  featured products, collection pages), limit or exclude products by tag, and
  request Enterprise storefront enhancements.
---

# 3️ Step 3: Advanced Setup (optional)

Steps 1 and 2 are enough for most stores. The **Advance Setup** tab is useful when you want to hide more than sold-out variants, run Camouflage in more places, or apply it to only some products. For example:

* **A dropshipper** hides variants when stock drops to 2 or below, because the supplier's count is often out of date.
* **A fashion store** hides variants without their own photo, so shoppers never pick a colour they can't see.
* **A store with a clearance collection** tags those products `final-sale` and excludes them, so every variant stays visible.

{% hint style="info" %}
Open Camouflage from your Shopify admin (**Apps > Camouflage**), go to **Setup** and click the **3. Advance Setup** tab. Save changes with Shopify's save bar at the top of the page.
{% endhint %}

## What gets hidden

This card ("Pick variants that you want to hide from your shoppers.") lists the kinds of variants Camouflage hides on your storefront. Switch each row on under **Hide on storefront**:

* **Sold out** - hides variants with no stock. It is locked on when your sold-out action in Step 1 is **Hide** or **Unpublish**.
* **Priced $0** - hides variants whose price is 0.
* **No image** - hides variants that don't have an image attached directly to them. It doesn't apply to single-variant products that have at least one image.
* **Low stock ≤ [number]** - hides variants at or below the stock level you enter. Set a number above 0 to turn it on. See [Hide variants based on inventory level](../popular-use-cases/hide-variants-based-on-inventory-level.md).

When Publishing is on, the card also shows **Specifically hidden variants** and **Global hide rules** as locked rows, so you can see everything that is being hidden in one place. You manage those on the **Hide specific variants** page.

## Where Camouflage runs

Product pages are always covered. Use these switches to extend Camouflage to other parts of your store:

* **Apply to Quick View** - hides variants in quick view popups on collection pages. Works on free Shopify 2.0 themes (like Dawn and Refresh). Paid themes may need our help - open the in-app chat. See [Hide sold-out variants from quick views](../popular-use-cases/hide-sold-out-variants-from-quick-views.md).
* **Apply to Featured Product blocks** - hides variants in featured product sections on the home page or landing pages. Paid themes may need setup from our team.
* **Hide sold-out products from collection pages** - uses Shopify's own availability filter on collection links.

{% hint style="warning" %}
**Hide sold-out products from collection pages** needs the **Availability** filter first. Open the Shopify **Search & Discovery** app, add the **Availability** filter, then switch this on. There's a 20-second video linked next to the switch. See [Filter sold-out variants from collection pages](../popular-use-cases/filter-sold-out-variants-from-collection-pages.md).
{% endhint %}

## Exceptions & Conditions

Use product tags to apply Camouflage selectively across products. Tags are case-sensitive, so `Final-Sale` and `final-sale` are different.

* **Limit Camouflage to specific products** - Camouflage only works on products with these tags. Leave it empty to cover all products. Example: add `new-arrivals` so Camouflage only hides variants on your new arrivals.
* **Exclude these products from Camouflage** - products with these tags are never hidden. This overrides every rule, including variants you hid by hand. Example: add `final-sale` to keep every variant of clearance items visible.

## Storefront enhancements (Enterprise)

Premium storefront polish that our team sets up for you on the Enterprise plan:

* **Hide images of sold-out / specifically selected variants from product pages**
* **Hide color swatches of sold-out / specifically selected variants from product cards on collection pages** - see [Hide sold-out color swatches from collection pages](../popular-use-cases/hide-sold-out-color-swatches-from-collection-pages.md)
* **Show the lowest available variant's price instead of product's lowest price** - see [Fix the "From" price on collection pages](../popular-use-cases/fix-the-from-price-on-collection-pages.md)

Each of these may need extra configuration for your theme. Open the in-app chat after switching one on and we'll finish the setup.

## More tools

**Hide specific variants** takes you to the page where you hide hand-picked variants regardless of stock, create global hide rules, and turn on checkout validation. See [Hide specific variants regardless of inventory quantity](../popular-use-cases/hide-specific-variants-regardless-of-inventory-quantity.md).

## Need something more custom?

If you need to hide variants based on more complex logic, open the in-app chat from your Camouflage dashboard, or email [raj@codecrux.dev](mailto:raj@codecrux.dev) and our team will set it up for you.
