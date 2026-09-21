---
description: >-
  Step 1 of setting up Camouflage: select your theme, choose what happens when
  a variant sells out (including Unpublish), decide how to handle unavailable
  variants, pick any third-party variant picker app, and save.
---

# 1️ Step 1: Setup basic configuration

This first step tells Camouflage which theme you use and what should happen to sold-out and unavailable variants. It takes about two minutes and needs no code. You'll find it in the Camouflage app under **Setup > 1. Setup**.

## Before you start

1. [Install Camouflage](https://apps.shopify.com/camouflage?utm_source=codecruxblogs) from the Shopify App Store.
2. Open Camouflage from your Shopify admin (**Apps > Camouflage**) and go to **Setup**.

## Select your theme

Under **Select Your Theme** (required), search for your theme's name and pick it from the list. Camouflage shows **Detected: Your live theme is ...** to help you pick the right one.

If your theme is not listed, just type your theme name and press Enter.

<figure><img src="../.gitbook/assets/image.png" alt="The theme selection field with 'Dawn' typed in the search box and a hint showing the live theme's name is Dawn."><figcaption>Search for your theme name. Your screen may look slightly different.</figcaption></figure>

## Choose what happens when a variant sells out

Under **When a Variant Sells Out**, pick an action. The choices depend on your theme's variant picker.

**Buttons or swatches** (options shown as clickable boxes or colour circles):

<figure><img src="../.gitbook/assets/image (2).png" alt="Two examples of button-style variant pickers on product pages: rounded size buttons for Small, Medium, Large and XLarge, and square boxes for sizes XS to XL and widths Narrow and Wide."><figcaption>Example of button and swatch variant pickers.</figcaption></figure>

* **Hide** - remove sold-out options from the picker.
* **Unpublish** - take sold-out variants off your sales channels (see below).
* **Strike-through** - cross the option out. Shoppers can still select it.
* **Append soldout text** - add " - sold out" to the option. Works with dropdown pickers only, so the Setup page shows a warning if you pick it here.
* **Strike-through + Disabled** - cross the option out and make it unselectable.
* **None** - don't change sold-out variants.

**Dropdowns** (options shown in a select menu):

<figure><img src="../.gitbook/assets/image (1).png" alt="Two examples of dropdown variant pickers on product pages: a Size dropdown with small, medium and a greyed-out large, and a Brand dropdown listing phone brands."><figcaption>Example of dropdown variant pickers.</figcaption></figure>

* **Hide** - remove sold-out options from the dropdown.
* **Unpublish** - take sold-out variants off your sales channels.
* **Disable** - grey the option out so it can't be selected.
* **Append soldout text** - add " - sold out" to the option. It stays selectable.
* **None** - don't change sold-out variants.

Not sure which to choose? See [Choosing what happens to sold-out variants](../overview/choosing-a-sold-out-variant-action.md).

### If you pick Unpublish

**Unpublish** takes sold-out variants off your sales channels through Shopify, so they also leave search, filters and collections. Camouflage brings them back automatically when they are restocked.

1. Camouflage needs one extra permission. You'll see **Permission needed to take variants off sale** - click **Grant permission** and approve it in Shopify. Only the store owner, or staff with the "Manage and install apps and channels" permission, can approve it.
2. When you save, Publishing is turned on for you.

A blue panel under your choice tells you what it does: **This changes your storefront only** (for storefront actions) or **This also takes them off your sales channels** (for Unpublish). It also shows whether Publishing is doing it right now, and warns you if Publishing is paused, no sales channels are selected, or your store is over its plan's product limit.

## Choose what happens to unavailable variants

An **unavailable** variant is a combination that doesn't exist in your Shopify admin. For example, your product has Red and Blue colours and sizes up to XXL, but you never created Red / XXL. A **sold-out** variant does exist but has no stock. See [Hide unavailable variants but not sold-out variants](../popular-use-cases/hide-unavailable-variants-but-not-sold-out-variants.md).

Under **Action on Unavailable Variants**, tick **Hide Unavailable Variants** to hide those combinations. If you leave it unticked, unavailable variants follow the same action as sold-out variants.

## Pick a third-party variant picker app (optional)

If a separate app draws your variant picker, select it under **Third Party App Integration (Optional)**:

* **No app: only default theme** (most stores)
* **Swatch King: Combined Listings**
* **Pagefly**
* **Globo color swatch / Product options**
* **Ymq Product Options**
* **Variant Option Product Options**
* **Variant Wizard**
* **Vario**
* **Camouflage Variant Picker**

If your app isn't listed, open the in-app chat or email [raj@codecrux.dev](mailto:raj@codecrux.dev) and our support team will help.

## Save your settings

Click **Save** in Shopify's save bar at the top of the page. Then click **Next Step: Activate Camouflage** to continue.

{% content-ref url="activate-camouflage.md" %}
[activate-camouflage.md](activate-camouflage.md)
{% endcontent-ref %}

## Need help with Step 1?

Open the in-app chat from your Camouflage dashboard, or email [raj@codecrux.dev](mailto:raj@codecrux.dev) and our team will set it up for you.
