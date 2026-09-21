---
description: >-
  Compare Camouflage's sold-out variant actions (Hide, Unpublish,
  Strike-through, Strike-through + Disabled, Disable, Append soldout text and
  None) and pick the one that fits your store, including when to unpublish
  instead of hide.
---

# 🎬 Choosing what happens to sold-out variants

When Camouflage finds a sold-out variant, it applies the action you picked under **When a Variant Sells Out** on the Setup page ([Step 1](../camouflage-setup-guide/basic-configuration.md)). Each action creates a different shopping experience. This page helps you choose.

<figure><img src="../.gitbook/assets/diagram-variant-action-choices.svg" alt="The same sold-out XL size handled different ways: Hide removes it from the picker, Unpublish takes it off your sales channels, Disable greys it out, Strike-through lines through it, Append text labels it 'sold out', None leaves it untouched."><figcaption>One sold-out size, handled several ways. The action you pick on the Setup page decides which.</figcaption></figure>

## Compare the sold-out actions

Buttons and swatches offer **Hide**, **Unpublish**, **Strike-through**, **Append soldout text**, **Strike-through + Disabled** and **None**. Dropdown pickers offer **Hide**, **Unpublish**, **Disable**, **Append soldout text** and **None**.

<table><thead><tr><th width="190">Action</th><th>What the shopper sees</th><th>Best when…</th></tr></thead><tbody><tr><td><strong>Hide</strong></td><td>The sold-out option disappears from the picker on your storefront.</td><td>You restock rarely or never (one-off drops, discontinued sizes), and dead options only create disappointment.</td></tr><tr><td><strong>Unpublish</strong></td><td>The variant is taken off your sales channels through Shopify, so it also leaves search, filters and collections. It comes back automatically when restocked.</td><td>You want sold-out variants gone everywhere, not just from the product page picker.</td></tr><tr><td><strong>Strike-through</strong></td><td>The option shows with a line through it, but shoppers can still select it.</td><td>You restock regularly and want shoppers to see the option exists (for example to sign up for a back-in-stock alert).</td></tr><tr><td><strong>Strike-through + Disabled</strong></td><td>The option is crossed out and can't be selected. Buttons and swatches only.</td><td>You want the "sold out but returning" signal without letting shoppers pick a dead end.</td></tr><tr><td><strong>Disable</strong></td><td>The dropdown option is greyed out and can't be selected. Dropdown pickers only.</td><td>Your picker is a dropdown and you want shoppers to see the full range with dead ends unclickable.</td></tr><tr><td><strong>Append soldout text</strong></td><td>The option gets " - sold out" added to its name. It stays selectable. Dropdown pickers only.</td><td>Your picker uses dropdowns and you want an explicit label instead of styling.</td></tr><tr><td><strong>None</strong></td><td>Sold-out variants are left as they are.</td><td>You only use Camouflage's other features (hand-picked hiding, rules, checkout validation) and want the picker untouched.</td></tr></tbody></table>

{% hint style="warning" %}
**Append soldout text** only works with dropdown pickers. If your theme uses buttons or swatches, the Setup page shows a warning - pick **Strike-through** or **Strike-through + Disabled** instead.
{% endhint %}

## Unpublish or Hide: which one to pick

**Hide** changes your storefront only. The variant is still published in Shopify, so it can still show up in search results, search filters, collections and other sales channels.

**Unpublish** removes the variant from your sales channels through Shopify, so it disappears from search, filters and collections too. When the variant is back in stock, Camouflage publishes it again. Nothing is deleted.

Pick **Unpublish** when:

* Shoppers find sold-out variants through search or filters (for example filtering by "Size: XL" and landing on a sold-out XL).
* You sell on more than one channel and want sold-out variants gone from all of them.

Things to know before choosing **Unpublish**:

* **It needs a permission.** When you pick it, the Setup page shows **Permission needed to take variants off sale** with a **Grant permission** button. Only the store owner, or staff with the "Manage and install apps and channels" permission, can approve it.
* **Saving turns Publishing on.** A blue panel on the Setup page tells you whether a choice changes your storefront only or also takes variants off your sales channels, and whether Publishing is doing it right now.
* **Plan limits apply.** The Free plan covers up to 100 products on the Online Store only. Paid plans cover more products and multiple channels. See [Plans and pricing](plans-and-pricing.md).
* **Timing depends on your plan.** Paid plans (within their product limit) take variants off sale within moments of selling out. On the Free plan, sold-out variants are re-checked every 24 hours instead. On any plan you can click **Sync now** on the Publishing page.

{% content-ref url="../popular-use-cases/remove-hidden-variants-from-search-and-collections.md" %}
[remove-hidden-variants-from-search-and-collections.md](../popular-use-cases/remove-hidden-variants-from-search-and-collections.md)
{% endcontent-ref %}

## Tips for choosing

* **Hide vs strike-through is really a restocking question.** If the variant is coming back, keep it visible (Strike-through, Disable or Append soldout text) so shoppers know to return. If it isn't, hide or unpublish it.
* **You can treat "sold out" and "unavailable" differently.** Under **Action on Unavailable Variants**, tick **Hide Unavailable Variants** to fully hide [combinations that don't exist](../popular-use-cases/hide-unavailable-variants-but-not-sold-out-variants.md), while sold-out variants follow the action above.
* **Dropdown pickers and styling:** browsers limit how a dropdown option can be styled, so a strike-through line may not show. Use **Disable** or **Append soldout text** for dropdowns.
* **Stop direct-link purchases:** Strike-through and Append soldout text keep options selectable. Turn on [checkout validation](../popular-use-cases/block-hidden-variants-at-checkout.md) to make sure hidden variants can't be bought.

You can change the action at any time from the Setup page. Storefront changes take about 2-5 minutes to appear.

## Still unsure which action fits?

Want a mixed setup (for example hide one option and strike through another)? Open the in-app chat from your Camouflage dashboard, or email [raj@codecrux.dev](mailto:raj@codecrux.dev) and our team will set it up for you.
