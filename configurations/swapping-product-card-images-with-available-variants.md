---
description: >-
  A camouflagePostProductGridFunction snippet that swaps a collection card's
  image for an in-stock variant's image when the card is showing a sold-out
  variant, keeping the theme's responsive image sizes.
---

# Swapping product card images with images of available variants

{% hint style="warning" %}
**This page is for theme developers / agencies.** Most merchants never need it - if Camouflage isn't working on your theme, open the in-app chat or email raj@codecrux.dev and our team will set it up for you.
{% endhint %}

{% hint style="info" %}
**For merchants on the Enterprise plan:** Camouflage has built-in options under **Setup > Advance Setup > Storefront enhancements (Enterprise)**, including **Hide images of sold-out / specifically selected variants from product pages** and **Hide color swatches of sold-out / specifically selected variants from product cards on collection pages**. They may need extra theme configuration - reach out via in-app chat and we'll set them up.
{% endhint %}

Use this when your collection page shows one card per product, and the card's image belongs to a variant that is now sold out (for example the card shows the red T-shirt, but red is sold out). The snippet replaces that image with the image of the first available variant that has one.

It uses the collection grid configuration from [Product Grid - Collection page swatches](product-grid-collection-page-swatches.md). If your theme shows one card per variant instead, see [Removing sold-out product cards from collections](removing-sold-out-product-cards-from-collections.md).

## Where to add it

Send this code to our team via in-app chat or raj@codecrux.dev and we'll add it to your store.

## Swap the card image for an in-stock variant's image

Update the `.card__media img` selector to match the image inside your theme's product card.

```javascript
window.camouflagePostProductGridFunction = ({ productGridItem, availableVariants }) => {
  /* Optional test guard: only run when the URL contains test=camouflage */
  // if (!window.location.href.includes('test=camouflage')) return;

  // "https://cdn.shopify.com/.../shirt.jpg?width=500" -> "shirt.jpg"
  const extractFilename = (url) => (url ? url.split('?')[0].split('/').pop() : null);

  // Adds or replaces the width parameter on a Shopify image URL
  const withWidth = (src, width) => {
    const url = new URL(src, window.location.origin);
    url.searchParams.set('width', width);
    return url.href;
  };

  // First available variant that has its own image
  const availableVariantWithMedia = availableVariants.find((variant) => variant.featured_image?.src);
  if (!availableVariantWithMedia) return;

  const featuredMediaSrc = availableVariantWithMedia.featured_image.src;
  const availableImageFilename = extractFilename(featuredMediaSrc);

  const imageElement = productGridItem.querySelector('.card__media img'); // TODO: update for your theme
  const currentSrc = imageElement?.getAttribute('src');
  if (!availableImageFilename || !currentSrc) return;

  // The card already shows the first available variant's image
  if (availableImageFilename === extractFilename(currentSrc)) return;

  // Keep the width the theme uses in src
  const srcWidth = currentSrc.match(/[?&]width=(\d+)/)?.[1];
  imageElement.setAttribute('src', srcWidth ? withWidth(featuredMediaSrc, srcWidth) : featuredMediaSrc);

  // Rebuild srcset with the same responsive widths as before
  const widths = (imageElement.getAttribute('srcset') || '')
    .split(',')
    .map((entry) => entry.match(/(\d+)w/)?.[1])
    .filter(Boolean);

  if (widths.length) {
    imageElement.setAttribute(
      'srcset',
      widths.map((width) => `${withWidth(featuredMediaSrc, width)} ${width}w`).join(',')
    );
  }
};
```

{% hint style="info" %}
The snippet compares image file names. Any card that isn't already showing the **first** available variant's image is switched to it, so on a card showing another in-stock variant the image still changes. Add your own check if that matters for your store.
{% endhint %}

Need help? Open the in-app chat or email raj@codecrux.dev.
