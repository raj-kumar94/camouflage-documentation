---
description: >-
  Every Camouflage feature in one place: hiding options for sold-out and
  hand-picked variants, Publishing to unpublish from sales channels, checkout
  validation, Shopify Flow, and which plan each feature needs.
---

# ✨ Our Features

Camouflage gives you precise control over which variants shoppers can see, and where. **With Camouflage, you can:**

* Hide, disable, strike through, label ("- sold out") or unpublish sold-out variants.
* Hide unavailable variant combinations (for example Red / XXL when that variant doesn't exist).
* Hide specific variants regardless of inventory, without deleting them.
* Schedule a hide between a start and end date and time.
* Hide variants at or below an inventory level, priced at $0, or without their own image.
* Hide variants by customer country or customer tags.
* Hide variants in quick views, featured products, collection pages and custom pages.
* Unpublish hidden variants from your sales channels, Shopify Markets and B2B catalogs.
* Block hidden variants at checkout, even through a direct link.
* Automate hiding and showing with Shopify Flow.
* Work with customised themes and third-party picker apps like Swatch King, PageFly and Globo Swatch.

## Ways to hide a variant

Camouflage gives you several hiding options, and they work in one of two ways: they either **conceal** a variant on your storefront (where your customers browse), or **unpublish** it from a sales channel, market or catalog. Knowing which one an option uses tells you exactly where the variant disappears from, and where it stays visible.

Open each tab below to see what happens to a single variant (`Large / Red`) across your store:

{% tabs %}
{% tab title="Always hide" %}
**Concealed on your storefront.** Hidden wherever Camouflage runs, product pages, collection swatches, quick views and featured products, and blocked at checkout. It stays published, so it can still appear in search and on other channels.

<figure><img src="../.gitbook/assets/hiding-01-always-hide.png" alt="Store map for Always hide: product page, collection swatches, quick view and featured products are Hidden by Camouflage; checkout is blocked; search, collection filters, other channels, markets and B2B stay visible."></figure>
{% endtab %}

{% tab title="Always hide + unpublishing" %}
**Removed from the channel.** With Publishing turned on, the variant is also unpublished from the sales channels you pick, so it disappears from search, filters and collections too, the whole channel, not just where Camouflage runs. Markets and B2B catalogs stay unless you hide those separately.

<figure><img src="../.gitbook/assets/hiding-02-always-hide-unpublish.png" alt="Store map for Always hide with Publishing on: product page, swatches, quick view, featured products, search, filters and other channels are all Removed; checkout is blocked; markets and B2B stay visible."></figure>
{% endtab %}

{% tab title="Always show" %}
**Always visible.** Forces the variant to show everywhere and overrides every hide rule, including sold-out hiding.

<figure><img src="../.gitbook/assets/hiding-03-always-show.png" alt="Store map for Always show: the variant is visible on every surface, including product page, search, other channels, markets and B2B."></figure>
{% endtab %}

{% tab title="Schedule hide" %}
**Hidden on a timer.** Hides the variant wherever Camouflage runs, but only between the start and end times you set. Outside the window the variant is fully visible again. Unlike Always hide, it is not blocked by checkout validation.

<figure><img src="../.gitbook/assets/hiding-04-schedule-hide.png" alt="Store map for Schedule hide: during the scheduled window the variant is hidden where Camouflage runs, and still visible in search and other channels."></figure>
{% endtab %}

{% tab title="Schedule hide + unpublishing" %}
**Removed on a timer.** With Publishing turned on, the variant is unpublished from the sales channels you pick when the window starts, so it also leaves search, filters and collections. It is republished automatically when the window ends.

<figure><img src="../.gitbook/assets/hiding-05-schedule-hide-unpublish.png" alt="Store map for Schedule hide with Publishing on: during the window the variant is Removed from product pages, swatches, quick view, featured products, search, filters and other channels; markets and B2B stay visible."></figure>
{% endtab %}

{% tab title="Hide from countries" %}
**Hidden for some shoppers.** Hidden only for shoppers in the countries you choose, based on their market or your store's country switcher, not their physical location. Everyone else sees the variant normally, and nothing is unpublished.

<figure><img src="../.gitbook/assets/hiding-06-hide-countries.png" alt="Store map for Hide from countries: product page, swatches, quick view and featured products show Some shoppers only; every other surface stays visible."></figure>
{% endtab %}

{% tab title="Unpublish from markets" %}
**Removed from selected markets.** Unpublished from the market catalogs you choose, so the variant disappears from search, collections and product pages in those markets. Your primary market and other channels are unaffected.

<figure><img src="../.gitbook/assets/hiding-07-unpublish-markets.png" alt="Store map for Unpublish from markets: International markets shows Removed; every other surface, including the online store and B2B, stays visible."></figure>
{% endtab %}

{% tab title="Unpublish from B2B" %}
**Removed from selected B2B catalogs.** Unpublished from the B2B catalogs you choose, so those wholesale buyers no longer see it. Your retail Online Store is unaffected.

<figure><img src="../.gitbook/assets/hiding-08-unpublish-b2b.png" alt="Store map for Unpublish from B2B: B2B catalogs shows Removed; every other surface, including the online store and markets, stays visible."></figure>
{% endtab %}
{% endtabs %}

### Every option compared

The same options at a glance, showing where a variant ends up on each part of your store:

<figure><img src="../.gitbook/assets/hiding-side-by-side.png" alt="Comparison table of every hiding option across five columns: Product page & swatches, Search & filters, Checkout, Other channels, and Markets / B2B. Always hide (conceal) is hidden on the product page, visible in search and other channels, and blocked at checkout. Always hide (unpublish) is removed everywhere except markets and B2B. Always show is visible everywhere. Schedule hide matches Always hide during the window, except that it is not blocked at checkout. Hide from countries shows some shoppers only on the product page. Unpublish from markets and Unpublish from B2B are removed only from those catalogs."><figcaption>Where a variant ends up for each hiding option.</figcaption></figure>

### Click through every hiding option interactively

Open the interactive version and click through every option to see the change in real time:

{% embed url="https://raj-kumar94.github.io/camouflage-documentation/hiding-options-embed.html" %}
Interactive guide: what happens to a variant for each hiding option
{% endembed %}

## How sold-out options can look in your variant picker

When a variant is sold out, Camouflage controls how it appears in your theme's variant picker. Pick the style that fits your store:

### Disable or strike through sold-out options

{% embed url="https://cdn.shopify.com/app-store/listing_images/07ce2543b0ebd7ba405a9ac0996f9b95/desktop_screenshot/CP3ywvaAgvsCEAE=.png?height=1800&width=3200" %}
Sold-out options shown with a strike-through line
{% endembed %}

{% embed url="https://cdn.shopify.com/app-store/listing_images/07ce2543b0ebd7ba405a9ac0996f9b95/desktop_screenshot/CPDVka-BgvsCEAE=.png?height=1800&width=3200" %}
Sold-out options disabled so they can't be selected
{% endembed %}

### Add "sold out" text to dropdown options

{% embed url="https://cdn.shopify.com/app-store/listing_images/07ce2543b0ebd7ba405a9ac0996f9b95/desktop_screenshot/CJ2knq-BgvsCEAE=.png?height=1800&width=3200" %}
A dropdown picker with "sold out" text added to sold-out options
{% endembed %}

### Hide sold-out options

{% embed url="https://cdn.shopify.com/app-store/listing_images/07ce2543b0ebd7ba405a9ac0996f9b95/desktop_screenshot/CP2zgq-BgvsCEAE=.png?height=1800&width=3200" %}
A variant picker with sold-out options removed
{% endembed %}

{% embed url="https://cdn.shopify.com/app-store/listing_images/07ce2543b0ebd7ba405a9ac0996f9b95/desktop_screenshot/CIayqq-BgvsCEAE=.png?height=1800&width=3200" %}
Sold-out colour swatches hidden from the product page
{% endembed %}

Camouflage can do the same beyond product pages: on the home page, collection pages, quick views and featured products. Not sure which style to use? See [Choosing what happens to sold-out variants](choosing-a-sold-out-variant-action.md).


## Take hidden variants off your sales channels with Publishing

Storefront hiding only changes your theme. **Publishing** goes one step further: it unpublishes hidden variants from the sales channels you choose, so they also leave search, filters and collections, and it publishes them again automatically when they are back in stock or the rule clears. Nothing is ever deleted, and anything you republish yourself is left alone.

Open **Publishing** from the Camouflage menu to turn it on. It also gives you these tools:

* **Full cleanup** - re-checks every variant against your rules, shows a preview of what will change (with a CSV download), and fixes anything that drifted when you click **Apply changes**.
* **Variant health report** - a read-only list of variants with no image, priced at $0, sold out, with an empty SKU, or unpublished right now. Download it as Excel or CSV. You can also get a **daily variant health email**.
* **Why is this variant hidden?** - search a product, variant or SKU to see which rule hid it and what brings it back.
* **Publishing history** and **Shopify events** - every hide and show, with its source, plus who changed a variant or product in Shopify.
* **Undo everything** - republishes every variant Camouflage ever unpublished. Run this before you uninstall, because unpublished variants stay unpublished after the app is removed.

{% content-ref url="../popular-use-cases/remove-hidden-variants-from-search-and-collections.md" %}
[remove-hidden-variants-from-search-and-collections.md](../popular-use-cases/remove-hidden-variants-from-search-and-collections.md)
{% endcontent-ref %}

## Block hidden variants at checkout

Checkout validation stops a hidden variant from being bought through a direct link or an old cart. Shopify shows the shopper an error message instead. There are two validations: **Global checkout validation** (for global hide rules, all plans) and **Checkout validation** (for variants you pick individually, paid plans). Turn them on with **One-click enable** on the **Hide specific variants** page.

{% content-ref url="../popular-use-cases/block-hidden-variants-at-checkout.md" %}
[block-hidden-variants-at-checkout.md](../popular-use-cases/block-hidden-variants-at-checkout.md)
{% endcontent-ref %}

## Automate hiding with Shopify Flow

On the Pro and Enterprise plans, Camouflage adds three actions to Shopify Flow: **Sync product in Camouflage**, **Hide variant in Camouflage** and **Show variant in Camouflage**. A ready-made template syncs a product whenever it becomes active. Flow actions need Publishing turned on.

{% content-ref url="../popular-use-cases/automate-camouflage-with-shopify-flow.md" %}
[automate-camouflage-with-shopify-flow.md](../popular-use-cases/automate-camouflage-with-shopify-flow.md)
{% endcontent-ref %}

## Which plan each feature needs

Most storefront hiding works on every plan. These features need a specific plan:

<figure><img src="../.gitbook/assets/diagram-plans-at-a-glance.svg" alt="The four Camouflage plans side by side: Free covers 100 products on the Online Store only; Basic covers 1,000 products, multiple channels and hand-picking on up to 5 products; Pro covers 5,000 products, B2B catalogs and markets, Shopify Flow and unlimited hand-picking; Enterprise covers 20,000 products plus country and customer tag hiding, sold-out image hiding, collection swatches and lowest available price."><figcaption>Each plan adds to the one before it.</figcaption></figure>

<table><thead><tr><th width="160">Plan</th><th>Features it unlocks</th></tr></thead><tbody><tr><td><strong>Free</strong></td><td>Hide sold-out variants in pickers and swatches for products with 1 option. Unpublish sold-out variants on up to 100 products, Online Store only. Global hide rules and Global checkout validation.</td></tr><tr><td><strong>Basic and above</strong></td><td>All 3 product options. Unpublish on up to 1,000 products and on multiple sales channels. Pick specific variants to hide on up to 5 products. Checkout validation for hand-picked variants.</td></tr><tr><td><strong>Pro and above</strong></td><td>Unpublish on up to 5,000 products. Shopify Markets and B2B catalogs. Shopify Flow. Unlimited hand-picked products. Priority support.</td></tr><tr><td><strong>Enterprise</strong></td><td>Unpublish on up to 20,000 products. Hide variants by country and by customer tags. Hide sold-out variant images. Hide sold-out swatches on home and collection pages. Show the lowest available variant's price. Custom themes and custom hiding logic.</td></tr></tbody></table>

Full prices and limits are on [Plans and pricing](plans-and-pricing.md).

## Still have questions?

Open the in-app chat from your Camouflage dashboard, or email [raj@codecrux.dev](mailto:raj@codecrux.dev) and our team will help you pick the right features for your store.
