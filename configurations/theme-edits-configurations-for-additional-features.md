---
icon: pen-to-square
description: >-
  Liquid edits for your theme that work alongside Camouflage: show an in-stock
  variant's image on collection cards and predictive search, hide the variant
  picker until Camouflage has run, and skip sold-out variant images in the
  product gallery.
---

# Theme edits/configurations for additional features

{% hint style="warning" %}
**This page is for theme developers / agencies.** Most merchants never need it - if Camouflage isn't working on your theme, open the in-app chat or email raj@codecrux.dev and our team will set it up for you.
{% endhint %}

The Liquid snippets below are direct edits to your theme files. They only use Shopify's standard Liquid objects (`product`, `variant.available`, `variant.featured_media`), so they respond to stock levels. They don't know about variants you hid by hand or with hide rules in Camouflage.

{% hint style="info" %}
**Need these edits to also respect your Camouflage hide rules and hand-picked variants?** Our team adds that version of the theme edit for you - contact us via in-app chat or raj@codecrux.dev.
{% endhint %}

{% hint style="info" %}
**Enterprise plan:** Camouflage can hide sold-out variant images and collection card swatches without theme edits. See **Setup > Advance Setup > Storefront enhancements (Enterprise)**.
{% endhint %}

## Show an in-stock variant's image when the current variant is sold out

Useful when a product card shows the image of its first variant, and that variant is sold out. The snippet picks the image of the first available variant instead.

### Collection page card - Dawn theme

In `snippets/card-product.liquid`, replace the line that assigns `media_item` (or add this before the image is rendered):

```liquid
{%- liquid
  assign media_item = card_product.selected_or_first_available_variant.featured_media | default: card_product.featured_media

  if card_product.selected_or_first_available_variant.available == false
    for variant in card_product.variants
      if variant.available and variant.featured_media
        assign media_item = variant.featured_media
        break
      endif
    endfor
  endif
-%}
```

### Predictive search - Dawn theme

In `sections/predictive-search.liquid`:

```liquid
{%- liquid
  assign media_item = product.selected_or_first_available_variant.featured_media | default: product.featured_media

  if product.selected_or_first_available_variant.available == false
    for variant in product.variants
      if variant.available and variant.featured_media
        assign media_item = variant.featured_media
        break
      endif
    endfor
  endif
-%}
```

## Keep the variant picker hidden until Camouflage has run

Useful when shoppers briefly see sold-out options before Camouflage hides them. A shimmer placeholder covers the picker until the `hoos:executed` event fires, with a 1.5 second fallback so the picker always appears.

{% hint style="info" %}
Replace `variant-picker` on the first line with your theme's variant picker selector, and add the code to your product template (for example in a Custom Liquid block).
{% endhint %}

```liquid
{% assign variant_picker_query = "variant-picker" %}
<style>
	/* Skeleton loading placeholder */
	@keyframes shimmer {
		0% {
			background-position: -1000px 0;
		}

		100% {
			background-position: 1000px 0;
		}
	}

	/* Position relative for the wrapper */
	{{variant_picker_query}} {
		position: relative;
	}

	/* Hide the actual content initially */
	{{variant_picker_query}}>* {
		visibility: hidden;
	}

	/* Show the content when loaded */
	{{variant_picker_query}}.loaded>* {
		visibility: visible;
	}

	/* Skeleton placeholder - visible from start */
	{{variant_picker_query}}::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 200px;
		/* Fixed height for skeleton */
		border-radius: 8px;
		background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
		background-size: 1000px 100%;
		animation: shimmer 2s infinite linear;
		z-index: 10;
		display: block;
		visibility: visible;
		/* Explicitly make skeleton visible */
	}

	/* Hide skeleton elements after loaded */
	{{variant_picker_query}}.loaded::before,
	{{variant_picker_query}}.loaded::after {
		display: none;
	}
</style>

<script>
	// keep the threshold to 1500ms
	const variantPicker = document.querySelector('{{variant_picker_query}}');
	if (variantPicker) {
		// fallback: always show the picker after 1.5 seconds
		setTimeout(() => {
			variantPicker.classList.add('loaded');
		}, 1500);

		// show the variant picker as soon as Camouflage has run
		document.addEventListener('hoos:executed', () => {
			variantPicker.classList.add('loaded');
		});
	}
</script>
```

## Skip sold-out variant images in the product gallery with Liquid

Useful when you want sold-out images left out of the page's HTML entirely, instead of removed with JavaScript after the page loads (see [Hide sold out variant images on product page](hide-sold-out-variant-images-on-product-page.md) for the JavaScript approach).

### Step 1: Work out which images to skip

Add this at the top of your theme's product media file (for example `snippets/product-media-gallery.liquid` in Dawn). An image is skipped only if it belongs to a sold-out variant and no available variant uses it.

```liquid
{%- liquid
  assign visible_media_ids = ','
  for variant in product.variants
    if variant.available and variant.featured_media
      assign visible_media_ids = visible_media_ids | append: variant.featured_media.id | append: ','
    endif
  endfor

  assign hidden_media_ids = ','
  for variant in product.variants
    if variant.available == false and variant.featured_media
      assign media_key = ',' | append: variant.featured_media.id | append: ','
      unless visible_media_ids contains media_key
        assign hidden_media_ids = hidden_media_ids | append: variant.featured_media.id | append: ','
      endunless
    endif
  endfor
-%}
```

### Step 2: Skip those images in the media loop

```liquid
{%- for media in product.media -%}
  {%- assign media_key = ',' | append: media.id | append: ',' -%}
  {%- if hidden_media_ids contains media_key -%}{%- continue -%}{%- endif -%}
  ...
{%- endfor -%}
```

The commas around each ID stop one ID from matching part of a longer one.

Need help? Open the in-app chat or email raj@codecrux.dev.
