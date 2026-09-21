---
description: >-
  What to check whenever you publish a new theme, install a new app, or switch
  templates - so Camouflage doesn't go quiet.
---

# Keeping Camouflage running after theme changes

Camouflage runs from inside your active theme. Most of the time you can ignore that detail - but a few common Shopify actions can switch it off without warning. Here's what to do.

***

## When you publish a new theme

Publishing a different theme is the **most common** reason Camouflage stops working. Shopify doesn't automatically carry app embeds across themes.

**What to do:**

1. Shopify admin → **Online Store → Themes** → click **Customize** on your newly published theme. (Or in Camouflage, go to **Setup > 2. Enable Camouflage**, pick the theme under **Select theme to activate** and click **Enable Camouflage**.)
2. In the theme editor's left sidebar, click the **App embeds** icon (puzzle piece).
3. Find **"Camouflage sold variants"** and toggle it **on**.
4. Click **Save**.

**Re-verify on the Camouflage Setup page:**

* **Select Your Theme** (on **1. Setup**) shows your **new** theme's name, not the old one.
* The action under **When a Variant Sells Out** is what you want.
* If you use tags under **Exceptions & Conditions** (on **3. Advance Setup**), they're still configured.
* Click **Verify Installation** on **2. Enable Camouflage** to confirm everything passes. See [Verify your installation](verify-installation.md).

{% hint style="info" %}
Camouflage settings (sold-out action, exception tags, "always hide" variants, etc.) survive theme changes - they're saved at the store level. You only need to re-enable the **app embed** and confirm **Select Your Theme** is up to date. Variants unpublished from your sales channels by Publishing are not affected by theme changes.
{% endhint %}

***

## When you update your existing theme

Some themes (like Dawn or third-party themes you bought from the Theme Store) get version updates. Updating usually means a duplicated theme with the new version, which you then publish.

Treat it the same as publishing a new theme - go through the checklist above.

***

## When you install a new app that touches the variant picker

Many apps add features around the variant picker:

* Swatch / colour picker apps (Swatch King, Globo Swatch, etc.)
* Page builders (PageFly, Shogun, GemPages)
* Product bundle apps
* B2B / wholesale apps with custom pickers
* Subscription apps that add "Subscribe & Save" options

If you install one of these, Camouflage may need to be told about it so it works alongside the new picker.

**What to do:**

1. Open the Camouflage app → **Setup** page.
2. On the **1. Setup** tab, look for **Third Party App Integration (Optional)**.
3. If the new app is listed, select it and click **Save** in Shopify's save bar.
4. Reload your product page - confirm Camouflage is hiding the right variants on the new picker.

If the app isn't listed, open the in-app chat or email [raj@codecrux.dev](mailto:raj@codecrux.dev) - we add new integrations regularly and can usually have it working within a day.

***

## When you switch product templates

If you (or your designer) creates a new product template like `product.custom-pdp.json` and assigns it to certain products, those products may render a non-standard picker that Camouflage doesn't recognise yet.

**Quick check:**

* In Camouflage, go to **Setup > 2. Enable Camouflage** and click **Verify Installation**.
* Paste the link of an affected product page and click **Verify**. Check that every item passes and that the variant picker snapshot looks right.

If it doesn't pick it up, share the product URL via in-app chat and we'll add the right configuration.

***

## When you change Camouflage's settings

This one's straightforward, but worth saying: after **any** change to the Camouflage Setup page (theme name, sold-out action, advanced options), do a hard refresh on your storefront (`Cmd/Ctrl + Shift + R`) - your browser may be caching the old config.

***

## When you uninstall and reinstall Camouflage

Uninstalling removes the app embed from all themes automatically.

{% hint style="warning" %}
If you use **Publishing** or the **Unpublish** action, variants Camouflage unpublished **stay unpublished** after you uninstall. Before uninstalling, go to **Publishing > Settings** and run **Undo everything** to republish them.
{% endhint %}

After reinstalling:

1. Re-do [Step 2: Activate Camouflage in the theme](activate-camouflage.md).
2. Your previous settings (theme name, action, exception tags, "always hide" variants) should still be there. If anything's missing, open the in-app chat and our team can help you reconfigure it.

***

## Quick post-change checklist

After any of the changes above, run through this in 60 seconds:

1. Hard refresh a product page in your storefront.
2. The picker should match what you configured on the Setup page (for example hide, strike-through or disable).
3. Switch between variants - Add to Cart should update correctly.
4. Open a collection page if you use collection-grid swatches - verify the swatches look right.

If any step is off, run **Verify Installation** and head to [Troubleshooting](../troubleshooting.md).

## Still stuck after a theme change?

Open the in-app chat from your Camouflage dashboard, or email [raj@codecrux.dev](mailto:raj@codecrux.dev) and our team will get Camouflage working on your new theme.
