---
description: >-
  JavaScript selectors (window.hide_oos_query_selectors and window.hide_oos_extras)
  that tell Camouflage where your theme's variant picker is on the product page,
  with a field-by-field reference.
---

# 🎁 Product Page

{% hint style="warning" %}
**This page is for theme developers / agencies.** Most merchants never need it - if Camouflage isn't working on your theme, open the in-app chat or email raj@codecrux.dev and our team will set it up for you.
{% endhint %}

Selecting your theme on the Camouflage **Setup** page covers most stores. This configuration is useful when your theme is heavily customised or not on the list, and Camouflage cannot find the variant picker on the product page. It tells Camouflage which HTML elements hold the product options. Adjust the selectors to match your theme's HTML.

## Example selector configuration

```javascript
window.hide_oos_query_selectors = {
  "selector_type": "radio",
  "input_selector": "radio",
  "field_selector": "fieldset.variant-option__wrapper",
  "mainContainer": "variant-picker[data-main-product='true']"
};
window.hide_oos_extras = {
  "target_parent_element": false,
  "target_parent2_element": false,
  "attribute_name": "value",
  "observer_selector": "variant-picker"
};
```

## Where to add it

Send this configuration to our team via in-app chat or [raj@codecrux.dev](mailto:raj@codecrux.dev) and we'll add it to your store. Camouflage has to read it before it starts, so we load it in the right place for your theme.

## Field reference

`hide_oos_query_selectors` holds the selectors Camouflage uses to find the variant picker and its options. `hide_oos_extras` holds options that change how Camouflage behaves on that picker.

### hide\_oos\_query\_selectors

`selector_type` - The node name of the HTML tag that holds the product options, for example `span` or `div`. For `input` tags, use `radio` instead. Some themes use custom tags for the options container, such as `custom-select`.

`input_selector` - The lowercase HTML tag that holds the option value. For dropdowns the value is on the `option` itself. For swatches it may be on an adjacent or parent `label` or `input` tag.

`field_selector` - CSS selector of the element that wraps one product option (for example the Size fieldset).

`mainContainer` - CSS selector that uniquely identifies the variant picker for this product.

### hide\_oos\_extras

`attribute_name` - The attribute on `input_selector` that holds the option value, for example `value` or `data-value`.

`target_parent_element` - If `true`, the parent of the option element is hidden along with it.

`target_parent2_element` - If `true`, the grandparent of the option element is hidden along with it.

`observer_selector` - CSS selector to attach a mutation observer to. Its immediate children are watched for changes. Use it when the theme deletes and re-adds the variant picker every time an option changes.

Need a hand working out the selectors? Open the in-app chat or email raj@codecrux.dev with a product link.
