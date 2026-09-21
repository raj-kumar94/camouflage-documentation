---
icon: book-open
description: Plain-English meanings for the Shopify and Camouflage terms used in this guide.
---

# 📖 Glossary

Quick reference for the terms you'll see across this documentation. Skim it once and pages will read a lot faster.

***

## Variants and options

**Variant** - A single buyable version of a product. If you sell a t-shirt in Red / Blue × S / M / L, you have 6 variants.

**Option** (or "option axis") - A *type* of choice on a product. The t-shirt above has 2 options: **Color** and **Size**. Each option has values (Red, Blue, etc.).

**Single-option product** - A product with one option. e.g. a hat that only comes in different colours.

**Multi-option product** - A product with two or three options. e.g. a t-shirt with Color × Size, or a shoe with Color × Size × Width. The Free plan hides variants on products with one option; any paid plan covers all three options (14-day free trial available). See [Plans and pricing](overview/plans-and-pricing.md).

**Variant picker** - The set of dropdowns / buttons / colour circles on a product page that shoppers use to choose a variant.

***

## Variant states

**In stock** - At least one unit available to ship.

**Sold out** - The variant exists in your Shopify admin but currently has zero inventory. Usually comes back when you restock.

**Unavailable** - A combination the *picker* offers (because other combos exist) but which **doesn't exist in your admin**. Only happens on multi-option products. E.g. you have Red / S, Red / M, Blue / S - the picker still shows Blue / M as a clickable option even though you never created it. That's "unavailable".

See: [Hide Unavailable variants but not sold-out variants](popular-use-cases/hide-unavailable-variants-but-not-sold-out-variants.md).

<figure><img src=".gitbook/assets/diagram-soldout-vs-unavailable.svg" alt="A Color x Size grid showing the difference between a sold-out variant (exists, 0 stock) and an unavailable variant (never created)."><figcaption>Sold out vs. unavailable - the distinction that trips up most merchants.</figcaption></figure>

**Always hide** - A variant you've manually marked to stay hidden regardless of its inventory. Useful for seasonal products, samples, or items you don't want to sell online for a while.

**Always show** - A variant you've marked to stay visible no matter what. It overrides every hide rule, including sold out.

See: [Hide specific variants regardless of inventory quantity](popular-use-cases/hide-specific-variants-regardless-of-inventory-quantity.md).

***

## What Camouflage does to a sold-out variant

You pick one of these on **Setup > When a Variant Sells Out**. The choice applies to every sold-out variant in your store.

<figure><img src=".gitbook/assets/diagram-variant-action-choices.svg" alt="Seven rows showing the same sold-out XL size under each action: Hide, Unpublish, Strike-through, Strike-through + Disabled, Disable, Append soldout text and None, with whether shoppers can still pick it."><figcaption>What each sold-out action looks like to a shopper.</figcaption></figure>

**Hide** - The variant disappears entirely from the picker. Cleanest look, but shoppers can't tell something was ever there.

**Unpublish** - The variant is taken off your sales channels through Shopify, so it also disappears from search, filters and collections. It comes back automatically when it's restocked. Uses [Publishing](popular-use-cases/remove-hidden-variants-from-search-and-collections.md).

**Strike-through** - The variant stays in the picker with a line through it, and shoppers can still click it. Good for sold-out products you expect to restock.

**Strike-through + Disabled** - Same as strike-through, but the variant can't be selected.

**Disable** - For dropdown pickers: the option is greyed out and can't be selected.

**Append soldout text** - Adds " - sold out" to the option label, e.g. "Red - sold out". Works with dropdown pickers only; the option stays selectable.

**None** - Camouflage doesn't do anything. Useful if you only want Camouflage to hide *unavailable* combinations on multi-option products, but want sold-out variants left alone.

***

## Themes

**Live theme** - The theme your real customers see. Marked "Current theme" in Shopify admin → Themes.

**Draft theme** - Any theme you have set up but not published. Customers don't see drafts. Camouflage works in draft themes so you can test safely - see [Testing in a draft theme](camouflage-setup-guide/testing-in-a-draft-theme.md).

**App embed** - A Shopify mechanism that lets apps add code / behaviour to a theme. Camouflage installs as an app embed. The embed is **per theme** - duplicating or switching themes means re-enabling the embed.

***

## Pages where Camouflage runs

**Product page (PDP)** - The page for a single product, with the variant picker. URL usually looks like `/products/<product-handle>`.

**Collection page** - The page listing many products. URL usually looks like `/collections/<collection-handle>`. Camouflage hides sold-out swatches on the product cards here.

**Quick view** - A popup that some themes show when a customer clicks a button on a collection card (e.g. "Quick add"). Has its own variant picker.

**Featured product** - A variant picker shown outside the standard product page - on the home page, a custom landing page, or any section that lets the merchant feature one product.

***

## Visibility rules

**Exclude these products from Camouflage** - Product tags that tell Camouflage *never* to hide anything on those products (Setup > Advance Setup > Exceptions & Conditions). It overrides every rule, including manual hides.

**Limit Camouflage to specific products** - Product tags that tell Camouflage to run *only* on tagged products. Leave it empty to run on all products.

**Low stock threshold** - A number you set so variants with **that many or fewer** units are hidden on your storefront. e.g. threshold 3 hides a variant with 0, 1, 2 or 3 units. Set in Setup > Advance Setup > What gets hidden, or per product group with a **Variant quantity rule**.

See: [Hide variants based on inventory level](popular-use-cases/hide-variants-based-on-inventory-level.md).

**Schedule hide** - A from / to date window during which a specific variant should be hidden. Used for time-limited sales, seasonal products, etc.

**Country rules** - Hide a variant for shoppers in certain countries (Enterprise plan). Set per variant with **Hide from countries**, or on a global rule with **Customer country location**. The country comes from the shopper's market or country selector, not their IP address. "European countries" selects the whole EU.

See: [Hide specific variants based on countries](popular-use-cases/hide-specific-variants-based-on-countries.md).

**Customer-tag rules** - A condition on a global rule (Enterprise plan) with two boxes:
* **Hide for customers tagged** - hides the variant from logged-in customers who have the tag. Everyone else still sees it.
* **Show only for customers tagged** - shows the variant only to customers with the tag. Everyone else, including logged-out shoppers, can't see it.

<figure><img src=".gitbook/assets/diagram-customer-tag-hide-vs-show-only.svg" alt="Table comparing Hide for customers tagged Wholesale (hidden for tagged customers, visible to other customers and logged-out shoppers) with Show only for customers tagged Wholesale (visible to tagged customers, hidden for everyone else)."><figcaption>"Hide for" and "Show only for" are opposites.</figcaption></figure>

See: [Show variants only to VIP / B2B customers](popular-use-cases/show-variants-only-to-vip-or-b2b-customers.md).

***

## Global rules and Publishing

**Global rule** - A rule that hides matching variants across your whole catalog, for example every variant where Size = XS. Created on **Hide specific variants > Apply to variants across all products**. Types: Product option, Variant title, Variant SKU, Variant quantity, Market (Pro+) and B2B catalog (Pro+).

**Publishing** - The Camouflage feature (its own page in the app) that removes hidden variants from your **sales channels**, so they also disappear from search, filters, collections and other channels like Google or the Shop app. Also called Native Publishing.

**Sales channel** - A place your products are sold or listed: Online Store, Shop, Google & YouTube, Facebook & Instagram and so on.

**Market / B2B catalog** - Shopify Markets and B2B company locations each see products through a catalog. **Market rules** and **B2B catalog rules** (Pro+) unpublish variants from those catalogs only.

**Sync / Sync now** - When Camouflage checks your rules against what's published and fixes any difference. Paid plans update sold-out variants the moment stock changes; every store also gets a full re-check every 24 hours, and you can click **Sync now** any time.

**Taken-back variant** - A variant Camouflage unpublished that you (or another app) published again by hand. Camouflage leaves it alone until you hand it back on the Publishing page.

**Undo everything** - Publishing > Settings button that republishes every variant Camouflage ever unpublished. Run it before uninstalling.

**Checkout validation** - An optional check that stops hidden variants from being bought through old links or saved carts. See [Block hidden variants at checkout](popular-use-cases/block-hidden-variants-at-checkout.md).

***

## Still unsure?

If a term we've used isn't here, open the in-app chat in Camouflage or email [raj@codecrux.dev](mailto:raj@codecrux.dev) - we'll add it to the glossary.
