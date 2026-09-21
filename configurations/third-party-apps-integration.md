---
description: >-
  How Camouflage works with third-party variant picker, swatch, inventory and
  upsell apps: the built-in app dropdown in Setup, plus code examples for
  multi-location inventory, Product Variant Reloaded, qikify quick views,
  Frequently Bought Together and Rubik Swatch.
---

# ➕ Third party apps integration

{% hint style="warning" %}
**This page is for theme developers / agencies.** Most merchants never need it - if Camouflage isn't working on your theme, open the in-app chat or email raj@codecrux.dev and our team will set it up for you.
{% endhint %}

{% hint style="info" %}
**For merchants:** if you use a third-party variant picker or swatch app, you usually don't need any code. In Camouflage, open **Setup**, find **Third Party App Integration (Optional)**, pick your app from "Select the third party variant picker app if you are using any", and save. The list includes: **No app** (only the default theme), **Swatch King: Combined Listings**, **Pagefly**, **Globo color swatch / Product options**, **Ymq Product Options**, **Variant Option Product Options**, **Variant Wizard**, **Vario** and **Camouflage Variant Picker**.
{% endhint %}

The examples below are for apps that aren't on that list, or that change product data in ways Camouflage can't see on its own.

## Where to add the code

Send the code to our team via in-app chat or raj@codecrux.dev and we'll add it to your store.

## Multi-location inventory app: show stock per region

Useful when a location inventory app knows which warehouse serves which region, and shoppers should only see variants that are in stock in their region. `getCamouflageProduct` runs before Camouflage decides what to hide, so it can overwrite each variant's availability with the stock of the right locations.

```javascript
const currentProductPageHandle = window.location.pathname.split('/').pop();
let currentProductPageInventoryFetch = fetch(`https://api.locationinventory.info/inventory?shop=${window.Shopify?.shop}&handle=${window.location.pathname.split('/').pop()}`);
window.getCamouflageProduct = async (currentProduct, hoosObj) => {
    /**
     * Example: shoppers on the /en-aus and /en-hk storefronts see stock from
     * the China warehouses, everyone else sees the Singapore warehouse.
     * Replace the location IDs with your own.
     */
    const response = currentProductPageHandle == currentProduct.handle ? await currentProductPageInventoryFetch : await fetch(`https://api.locationinventory.info/inventory?shop=${window.Shopify?.shop}&handle=${currentProduct.handle}`);
    const data = await response.json();
    let locationIds = [];
    if (window.location.pathname.split('/').includes('en-aus')) {
        locationIds = [1122, 3344]; // China & Shenzhen Warehouse
    } else if (window.location.pathname.split('/').includes('en-hk')) {
        locationIds = [1122, 3344]; // China & Shenzhen Warehouse
    } else {
        locationIds = [5566]; // Singapore Warehouse
    }

    const available = {};
    for (const v of data.variantLocations) {
        const shopifyVariant = currentProduct.variants.find(vrnt => vrnt.id == v.variant);
        if (!shopifyVariant) continue;

        const locationInventories = v.inventoryLocations.filter(li => (locationIds.includes(li.location.id)));
        if (locationInventories.length) {
            for (const locationInventory of locationInventories) {
                shopifyVariant.inventory_quantity = locationInventory.quantity;
                if (locationInventory.quantity > 0 || (available[v.variant] && available[v.variant] > 0)) {
                    shopifyVariant.available = true;
                } else {
                    shopifyVariant.available = shopifyVariant.inventory_management === 'shopify' ? false : v.available;
                }
                available[v.variant] = (available[v.variant] || 0) + locationInventory.quantity;
            }
        } else {
            shopifyVariant.available = false;
        }
    }

    if (hoosObj) {
        hoosObj.hide_oos_variant_qty = currentProduct.variants.map(v => v.inventory_quantity || 0);
        window.hide_oos_variant_qty = hoosObj.hide_oos_variant_qty;
    }

    return currentProduct;
}
```

For a setup that uses Shopify's own shipping profiles instead of an app, see [Multi-Location inventory setup](multi-location-inventory-setup.md).

## Product Variant Reloaded (PVR) app

PVR adds variants from other products to the picker. This hook swaps in PVR's combined variant list (from its `#variantsJson` element) so Camouflage checks all of them.

```javascript
window.camouflagePostSelectorsSet = ({ hoosObj }) => {
    let mainContainer = hoosObj.mainContainer || document.body;
    if (typeof mainContainer === 'string') {
        mainContainer = document.querySelector(mainContainer);
    }
    const product = hoosObj.product;
    const pvrProductVariantsString = mainContainer.querySelector('#variantsJson')?.innerText;
    if (pvrProductVariantsString) {
        try {
            const pvrVariants = JSON.parse(pvrProductVariantsString);
            if (product.variants.find(v => v.id == pvrVariants[0].id)) {
                product.variants = pvrVariants;
            }
        } catch (error) {
            console.error(error);
        }
    }

    product.from_function = true;
    hoosObj.product = product;
    return product;
}
```

## qikify quick views

See the qikify examples on the Quick View page:

{% content-ref url="quick-view.md" %}
[quick-view.md](quick-view.md)
{% endcontent-ref %}

## Frequently Bought Together: hide sold-out variants from its dropdowns

<figure><img src="../.gitbook/assets/image (11).png" alt="A Frequently Bought Together widget on a product page: three T-shirt images, a total price, an Add selected to cart button, and a variant dropdown next to each product"><figcaption><p>Each product in the widget has its own variant dropdown whose option values are variant IDs</p></figcaption></figure>

The widget's dropdowns use variant IDs as values, so the snippet disables every option whose variant isn't available and selects the first enabled one.

```javascript
document.addEventListener('hoos:script2loaded', () => {
    if (!window.location.href.includes('/products/')) {
        return;
    }
    // every product row in the Frequently Bought Together widget
    document.querySelectorAll('.cbb-frequently-bought-selector-list li').forEach(featuredProduct => {
        let productHandle = featuredProduct.querySelector('a.cbb-frequently-bought-selector-link')?.getAttribute('href');
        if (!productHandle) {
            productHandle = window.location.pathname.split('/').pop();
        }
        if (!productHandle) return;

        if (typeof window.CAMOUFLAGEE?.getProductConfig !== 'function') {
            return;
        }
        window.CAMOUFLAGEE.getProductConfig({productHandle: productHandle}).then(productConfig => {
          const availableVariants = productConfig.availableVariants;
          const variantPicker = featuredProduct.querySelector('select.cbb-recommendations-variant-select');
          if (!variantPicker) return;

          let optionsArray = [...variantPicker.options];
          optionsArray.forEach(option => {
            const variant_id = option.getAttribute('data-variant-id');
            if (!variant_id) return;
            if (!availableVariants.find(variant => variant.id == variant_id)) {
              option.disabled = true;
              option.classList.add('hide-oos-disable');
            }
          });

          // set select to the first non disabled option
          let firstNonDisabledOption = optionsArray.find(option => !option.disabled);
          if (firstNonDisabledOption) {
              variantPicker.value = firstNonDisabledOption.value;
              variantPicker.dispatchEvent(new Event('change', { bubbles: true }));
          }
        });
    });
});
```

## Rubik Swatch

Rubik Swatch renders its picker inside a shadow root. The full setup is on its own page:

{% content-ref url="handling-variant-picker-in-shadow-root-rubik-swatch.md" %}
[handling-variant-picker-in-shadow-root-rubik-swatch.md](handling-variant-picker-in-shadow-root-rubik-swatch.md)
{% endcontent-ref %}

Need help with another app? Open the in-app chat or email raj@codecrux.dev.
