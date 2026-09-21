---
description: >-
  Step 2 of setting up Camouflage: turn on the "Camouflage sold variants" app
  embed in your theme with one click (or manually in the theme editor), then
  run Verify Installation to confirm it works.
---

# 2️ Step 2: Activate Camouflage in the theme

After you've finished [Step 1](basic-configuration.md), switch Camouflage **on** inside your theme. Without this step Camouflage is installed but not running on your storefront.

{% hint style="info" %}
Want to test Camouflage on a copy of your theme first, without touching the live store? Use a draft theme - see [Testing in a draft theme](testing-in-a-draft-theme.md).
{% endhint %}

## Turn on Camouflage with one click

1. Open Camouflage from your Shopify admin (**Apps > Camouflage**) and go to **Setup > 2. Enable Camouflage**.
2. Under **Activate Camouflage in Theme Customizer**, use **Select theme to activate** to choose your theme. Your live theme is the usual choice. If you pick a theme that isn't live, you'll see a warning.
3. Click **Enable Camouflage**. Shopify opens the theme editor with the Camouflage app embed already switched on.
4. Click **Save** at the top right of the theme editor.
5. Back in Camouflage, the status badge changes to **Active** and you'll see **Camouflage is now active**.

<figure><img src="../.gitbook/assets/image (3).png" alt="The 2. Enable Camouflage tab of the Setup page, with a theme dropdown set to Dawn, an Enable Camouflage button, and a red warning that the selected theme is not a live theme."><figcaption>Choose a theme and click Enable Camouflage. Your screen may look slightly different.</figcaption></figure>

Once it's active, the button changes to **Re-open theme editor** in case you need to go back.

## Turn on Camouflage manually in the theme editor

If the **Enable Camouflage** button doesn't open the theme editor, or you prefer to do it yourself:

1. In Shopify admin, go to **Online Store > Themes**.
2. On the theme you want, click **Customize**.
3. In the theme editor's left sidebar, click the **App embeds** icon.
4. Find **Camouflage sold variants** and switch it **on**.
5. Click **Save** at the top right.

The short video below walks through exactly that:

{% embed url="https://camouflage-hoos.s3.ap-south-1.amazonaws.com/enable+camouflage+in+app+embeds.mp4" %}
Switching on the Camouflage sold variants app embed in the theme editor
{% endembed %}

## Check that Camouflage is running

Click **Verify Installation** on the **2. Enable Camouflage** tab. Camouflage checks that the app embed is on, that it loads on your storefront, and that your settings are complete, and tells you how to fix anything that fails. See [Verify your installation](verify-installation.md).

You can also check by hand: open a product with a sold-out variant in a normal browser tab (not the theme editor) and confirm the sold-out option behaves the way you chose in Step 1.

{% hint style="warning" %}
Still seeing sold-out variants? Storefront changes can take about 2-5 minutes to appear. Try a **hard refresh** (`Cmd/Ctrl + Shift + R`). If that doesn't help, see [Troubleshooting](../troubleshooting.md).
{% endhint %}

## Next step: Advanced setup

Click **Next Step: Advance Setup** to fine-tune what gets hidden (low stock, $0 price, no image), where Camouflage runs, and which products it applies to. See [Advanced Setup (optional)](advanced-setup-optional.md).

## Need help activating Camouflage?

Open the in-app chat from your Camouflage dashboard, or email [raj@codecrux.dev](mailto:raj@codecrux.dev) and our team will set it up for you.
