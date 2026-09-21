---
description: >-
  A camouflagePostProductGridFunction snippet for collection pages that show one
  card per variant (for example one card per color): it hides the cards whose
  variant is sold out or hidden by Camouflage.
---

# Removing sold-out product cards from collections

{% hint style="warning" %}
**This page is for theme developers / agencies.** Most merchants never need it - if Camouflage isn't working on your theme, open the in-app chat or email raj@codecrux.dev and our team will set it up for you.
{% endhint %}

Some themes show a separate card for each variant on collection pages (for example "T-shirt - Red" and "T-shirt - Blue" as two cards that link to the same product). Camouflage's swatch hiding does not remove those cards, so a sold-out color still gets its own card. This snippet hides the card when the variant it links to is sold out or hidden.

It uses the collection grid configuration from [Product Grid - Collection page swatches](product-grid-collection-page-swatches.md). The card must link to its variant with a `?variant=` URL.

## Where to add it

Send this code to our team via in-app chat or raj@codecrux.dev and we'll add it to your store.

## Hide cards of sold-out variants

Update the `a.product-info__caption` selector to the link inside your theme's card.

```javascript
window.camouflagePostProductGridFunction = ({
  productGridItem,
  product,
  availableOptions,
  camouflageProductGridConfig,
}) => {
  /* Optional test guard: only run when the URL contains test=camouflage */
  // if (!window.location.href.includes('test=camouflage')) return;

  /* The card's link ends with ?variant=<id> */
  const variantAnchor = productGridItem.querySelector('a.product-info__caption'); // TODO: update for your theme
  if (!variantAnchor) return;

  const variantId = new URL(variantAnchor.href).searchParams.get('variant');
  if (!variantId) return;

  /* Find the first product option listed in options_to_hide (for example Color) */
  const options_to_hide = camouflageProductGridConfig.options_to_hide || [];
  const optionIndex = product.options.findIndex((option) => options_to_hide.includes(option));
  if (optionIndex === -1) return;

  const variant = product.variants.find((v) => v.id == variantId);
  if (!variant) return;

  /* Hide the card when this variant's value is no longer available */
  const optionName = product.options[optionIndex];
  const currentOptionValue = variant.options[optionIndex];
  if (!availableOptions[optionName].includes(currentOptionValue)) {
    productGridItem.classList.add(camouflageProductGridConfig.hide_class || 'camouflage-grid-disable');
  }
};
```

## Related pages

* [Swapping product card images with available variants](swapping-product-card-images-with-available-variants.md) - keep the card but show an in-stock variant's image
* [Global functions](../fundamentals/events/global-functions.md) - full list of Camouflage hooks

Need help? Open the in-app chat or email raj@codecrux.dev.
