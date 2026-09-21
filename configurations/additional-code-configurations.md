---
description: >-
  Copy-paste JavaScript and CSS for unusual variant picker setups: mixed
  swatch/dropdown layouts, moving disabled options to the end, lowercase color
  values, cross marks on swatches, sticky add-to-cart dropdowns, quick order
  tables, collection card price fixes and themes that rebuild the picker.
---

# ♾️ Additional code configurations

{% hint style="warning" %}
**This page is for theme developers / agencies.** Most merchants never need it - if Camouflage isn't working on your theme, open the in-app chat or email raj@codecrux.dev and our team will set it up for you.
{% endhint %}

Each section below solves one specific theme quirk. Treat them as starting points: selectors marked `TODO` need to match your theme.

## Where to add the code

Send the snippet to our team via in-app chat or raj@codecrux.dev and we'll add it to your store.

## Mixed swatch and dropdown layout (Broadcast 3.x)

`window.setCustomCamouflageSelectors` lets you tell Camouflage exactly which elements are the options for each product option, when a theme mixes swatches and custom dropdowns.

```javascript
window.setCustomCamouflageSelectors = ({ hoosObj, product }) => {
    let { mainContainer, enableDisabledSelectorsArr, selectors } = hoosObj;
    if (!mainContainer) {
        mainContainer = document.body;
        hoosObj.mainContainer = mainContainer;
    }

    if (typeof mainContainer === "string") {
        mainContainer = document.querySelector(mainContainer);
    }

    const swatchAndButtonselectors = [...mainContainer.querySelectorAll('.selector-wrapper')];
    selectors = [];
    enableDisabledSelectorsArr = [];
    for (let i = 0; i < product.options.length; i++) {
        const optionName = product.options[i].toLowerCase();
        if (['color', 'colour', 'fabre', 'farbe', 'farve'].includes(optionName)) {
            // swatches
            const swatches = [...swatchAndButtonselectors[i].querySelectorAll("input[type=radio], li.select-popout__item a[data-value]")];
            selectors.push(swatches);
            enableDisabledSelectorsArr.push(swatchAndButtonselectors[i]);
        } else {
            // dropdown
            const swatches2 = [...swatchAndButtonselectors[i].querySelectorAll("input[type=radio], li.select-popout__item a[data-value]")];
            selectors.push(swatches2);
            enableDisabledSelectorsArr.push(swatchAndButtonselectors[i]);
        }
    }

    // set the data-value for all the selectors
    for (const selector of selectors) {
        for (const selectorItem of selector) {
            const value = selectorItem.getAttribute('value');
            if (value) {
                selectorItem.setAttribute('data-value', value);
            }
        }
    }
    return { selectors, enableDisabledSelectorsArr };
}
```

## Move disabled variants to the end of a dropdown

```javascript
document.addEventListener('hoos:executed', (event) => {
    function moveDisabledOptionsToEnd() {
        const selectors = event.detail.selectors;
        if (selectors.length > 1 || selectors[0].nodeName !== 'SELECT') {
            return;
        }
        let disabledOptions = [];

        // Remove disabled options from the select element and store them
        for (let i = 0; i < selectors[0].options.length; i++) {
            if (selectors[0].options[i].disabled) {
                let disabledOption = selectors[0].options[i];
                disabledOptions.push(disabledOption);
                selectors[0].remove(i);
                i--; // Decrement index to adjust for removed option
            }
        }

        // Append disabled options to the end of the select element
        for (let j = 0; j < disabledOptions.length; j++) {
            selectors[0].add(disabledOptions[j]);
        }
    }

    // Call the function to move disabled options to the end
    moveDisabledOptionsToEnd();
});
```

## Themes that lowercase color values

Some themes (for example Influence) write color values in lowercase in the picker, so `Red` in the product data never matches `red` in the HTML. Lowercase the product's color values before Camouflage compares them:

```javascript
window.getCamouflageProduct = (product) => {
  const colorOptionNames = ['color', 'colour', 'couleur', 'colore', 'farbe', '색', '色', 'färg', 'farve'];
  product.options.forEach((optionName, i) => {
    if (!colorOptionNames.includes(String(optionName).toLowerCase())) return;
    for (const variant of product.variants) {
      variant.options[i] = variant.options[i].toLowerCase();
      if (variant[`option${i + 1}`]) {
        variant[`option${i + 1}`] = variant[`option${i + 1}`].toLowerCase();
      }
    }
  });
  return product;
};
```

For collection page swatches, set `"lowercase_value": true` in `window.hide_oos_extras` instead.

## Cross mark on sold-out swatches (CSS)

```css
input.hide-oos-disable+label:after {
  content: "";
  display: block;
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(to bottom right, transparent calc(50% - 1px), #000 50%, transparent calc(50% + 1px)) no-repeat;
  opacity: 1;
}
```

For the selected option, reverse the line color so it stays visible:

```css
input.selected.hide-oos-disable+label:after {
  background: linear-gradient(to bottom right, transparent calc(50% - 1px), #fff 50%, transparent calc(50% + 1px)) no-repeat;
}
```

## Hide an entire product option (for example Size)

```javascript
document.addEventListener('hoos:executed', (event) => {
    const hoosObj = event.detail;
    const optionToHide = 'Size'; // TODO: update this line

    if (hoosObj.skip_execution) return;
    const sizeIndex = hoosObj.product.options.indexOf(optionToHide);
    if (sizeIndex === -1) return;

    let selectors = [];
    const containerItem = hoosObj.selectors[sizeIndex][0].closest('ul'); // TODO: update this line
    if (containerItem) {
        containerItem.style.display = 'none';
        selectors.push(`#${containerItem.id}`); // TODO: update this line

        // TODO: update this line; logic to hide the containerItem's label (if applicable)
        if (containerItem.previousElementSibling.nodeName === 'LABEL') {
            containerItem.previousElementSibling.style.display = 'none';
            selectors.push(`#label[for="${containerItem.previousElementSibling.getAttribute('for')}"]`);
        }
    }

    const style = document.createElement('style');
    style.innerHTML = `${selectors.join(', ')} {display: none !important;}`;
    document.head.appendChild(style);
});
```

## Hide variants in a sticky add-to-cart dropdown (Minimog)

```javascript
document.addEventListener('hoos:camouflage_params_built', (event) => {
	const camouflageParams = event.detail;
    setTimeout(() => {
        if (typeof window.initCamouflage === "function") {
            window.initCamouflage({
                ...camouflageParams,
                hide_oos_query_selectors: {
                    "selector_type": "select",
                    "input_selector": "select",
                    "field_selector": "select.m-product-option--dropdown-select",
                    "mainContainer": ".m-sticky-addtocart--rightblock"
                },
                hide_oos_extras: {
                    "disabled": false,
                    "hide_from_variantid_dropdown": "yes"
                }
            });
        } else {
            console.log("window.initCamouflage not found");
        }
    }, 1000);
});
```

## Hide variants from a quick order table (Trade theme)

### Product page

```javascript
document.addEventListener('hoos:executed', (event) => {
	const hoosObj = event.detail;
	const optionToHideIndex = hoosObj.product.options.map(o => o.toLowerCase()).indexOf('add monogramming?');
	const fieldset = hoosObj.selectors[optionToHideIndex][0].closest('fieldset');
	if (fieldset) {
		fieldset.style.display = 'none';
	}
});

// run Camouflage a second time on the quick order table
document.addEventListener('hoos:camouflage_params_built', (event) => {
  const camouflageParams = event.detail;
  window.initCamouflage({
    ...camouflageParams,
    "hide_oos_query_selectors": {
      "selector_type": "tr",
      "input_selector": "tr[data-variant-id]",
      "field_selector": ".quick-order-list__table tbody",
      "mainContainer": "body"
    },
    "hide_oos_extras": {
      "target_parent_element": false,
      "target_parent2_element": false,
      "attribute_name": "data-variant-id",
      "hide_from_variantid_ui": "yes"
    }
  });
});
```

### Collection page quick view

```javascript
const qvContainer = document.querySelector('.product-grid-container');
if (qvContainer) {
  qvContainer.addEventListener("click", (event) => {
    let quickTriggerElem = event.target.closest('.quick-add__submit');
    if (!quickTriggerElem) return;

    const productHandleElem = quickTriggerElem;
    const productId = quickTriggerElem.getAttribute('aria-labelledby').split('-').pop();
    const quickViewContainer = document.getElementById(`QuickAddInfo-${productId}`);
    const productHandle = productHandleElem.getAttribute('data-product-url').split('/').pop().split('?')[0];
    window.CAMOUFLAGEE.initCamouflageQuickViewUsingProductHandle({
      productHandle: productHandle,
      quick_view_variants_container: quickViewContainer,
      is_quick_view_cached: true,
      hide_oos_query_selectors: {
        "selector_type": "tr",
        "input_selector": "tr[data-variant-id]",
        "field_selector": ".quick-order-list__table tbody",
        "mainContainer": quickViewContainer
      },
      hide_oos_extras: {
        "target_parent_element": false,
        "target_parent2_element": false,
        "attribute_name": "data-variant-id",
        "hide_from_variantid_ui": "yes"
      }
    });
  });
}
```

## Correct the "Save" amount on collection cards

<figure><img src="../.gitbook/assets/image (12).png" alt="A collection page product card showing a crossed-out compare-at price, a From price and a red Save amount underlined"><figcaption><p>The Save amount should reflect the cheapest available variant</p></figcaption></figure>

```javascript
window.camouflagePostProductGridFunction = ({
  productGridItem, product, handle, availableOptions, allOptions, markedUnavailableOptions, availableVariants,
}) => {
  if (availableVariants.length) {
    const sortedVariants = availableVariants.sort((v1, v2) => Number(v1.price) - Number(v2.price));
    const leastPriceVariant = sortedVariants[0];
    const compare_at_price = Number(leastPriceVariant.compare_at_price || 0);
    if (compare_at_price && compare_at_price > Number(leastPriceVariant.price)) {
      const savings = compare_at_price - Number(leastPriceVariant.price);
      const savingsSpan = productGridItem.querySelector('span.grid-product__price--savings');
      if (savingsSpan) {
        const savingsSpanText = savingsSpan.innerText.trim();
        const amount = new Intl.NumberFormat(`${window.Shopify.locale}-${window.Shopify.country}`, {
          // style: 'currency',
          currency: window.Shopify.currency.active,
          minimumFractionDigits: 2,
        }).format(savings);
        let replacedText = savingsSpanText.replace(/(\d+)?(\.|\,)?\d+/, amount);
        savingsSpan.innerText = replacedText;
      }
    }
  }
}
```

## Show only the cheapest variant until it sells out

Useful when the same item is sold from several sources (here an option called "Ships from") at different prices: only the cheapest available choice is shown, and the "Ships from" option is hidden.

```javascript
{
    const optionNameToCheck = 'Ships from'; // TODO: your option name
    const markCamouflageUnavailable = (availableVariants, product) => {
        if (availableVariants.length >= 2) {
            for (let i = 1; i < availableVariants.length; i++) {
                const tempVariant = product.variants.find(v => v.id == availableVariants[i].id);
                tempVariant.available = false;
                tempVariant.marked_unavailable = true;
            }
        }
    }
    window.getCamouflageProduct = (originalProduct, hoosObj) => {
        let product = {...originalProduct};
        if (!product.options.includes(optionNameToCheck)) {
            return product;
        }

        const sortedVariants = product.variants.sort((variant1, variant2) => Number(variant1.price) - Number(variant2.price));

        if (product.options.length === 1) {
            const availableVariants = sortedVariants.filter(v => v.available);
            markCamouflageUnavailable(availableVariants, product);
            window.hide_ships_from = true;
            return product;
        }

    
        const optionIndex = product.options.indexOf(optionNameToCheck);    
        const indexesToCheck = [];
        for (let i = 0; i < product.options.length; i++) {
            if (i !== optionIndex) {
                indexesToCheck.push(i);
            }
        }

        for (const variant of product.variants) {
            let foundVariants = sortedVariants.slice();
            for (const reverseOptionIndex of indexesToCheck) {
                foundVariants = foundVariants
                    .filter(v =>
                        v.options[reverseOptionIndex] === variant.options[reverseOptionIndex]
                    );
            }
        
            const availableVariants = foundVariants.filter(v => v.available);
            markCamouflageUnavailable(availableVariants, product);
        }
    
        window.hide_ships_from = true;
        return product;
    }
    
    document.addEventListener('hoos:executed', (event) => {
        const hoosObj = event.detail;
        if (window.hide_ships_from) {
            const optionIndex = hoosObj.product.options.indexOf(optionNameToCheck);
            if (optionIndex !== -1) {
                const style = document.createElement('style');
                style.innerHTML = `variant-selects fieldset:nth-child(${optionIndex + 1}) {display: none !important;}`;
                document.head.appendChild(style);
            }
        }
    });
}
```

## Themes that rebuild the variant options

Themes such as Impact replace the whole variant picker when an option is clicked, so Camouflage's references to the old options go stale.

### Impact theme selectors

```javascript
window.hide_oos_query_selectors = {
    "input_selector": "input",
    "field_selector": "variant-picker fieldset",
    "mainContainer": "product-rerender",
    "selector_type": "input"
};
window.hide_oos_extras = {
    "disabled": false,
    "target_parent_element": false,
    "target_parent2_element": false,
    "attribute_name": "value",
    "value_type": "option_id",
    "variant_change_delay": 100
};
```

### Re-apply hiding after Impact's variant:change event

```javascript
document.addEventListener('variant:change', function(event) {
    const { variant, previousVariant } = event.detail;
    const currentVariantId = variant?.id || previousVariant?.id;
    const hoosObj = window.CAMOUFLAGEE.items.filter(item => item.product.variants.find(v => v.id == currentVariantId) ? true: false)?.pop() || CAMOUFLAGEE.items[0];
    setTimeout(() => {
        const firstRadio = hoosObj.selectors[0][0];
        if (!hoosObj.mainContainer.contains(firstRadio)) {
            hoosObj.ref.rebuildSelectors();
        }
        setTimeout(() => {
            if (hoosObj.product.options.length > 1) {
                hoosObj.ref.hideSelectOptionBasedOnPrevChoice(1);
            }
        }, 10);
        setTimeout(() => {
            if (hoosObj.product.options.length > 2) {
                hoosObj.ref.hideSelectOptionBasedOnPrevChoice(2);
            }
        }, 20);
    }, 100);
});
```

## Hide filter swatches for values hidden by your hide rules

Hiding a color from the collection page filter sidebar when a Camouflage global hide rule hides that color needs your store's rule data. Our team adds this for you - contact us via in-app chat or raj@codecrux.dev.

## Re-run collection swatch hiding when the grid changes (Enterprise theme)

### Watch the product grid for new cards

```javascript
const observeGridContainerContainer2 = ({ theme_name }) => {
    const targetNode = document.querySelector('#filter-results > ul');
    if (!targetNode) {
        return;
    }
    if (targetNode.classList.contains('camouflage-observer-added')) {
        return;
    }

    // Options for the observer (which mutations to observe)
    const config = { childList: true, subtree: false };

    // Callback function to execute when mutations are observed
    const mutationCallback = (mutationList, observer) => {
        let childListChanged = false;
        for (const mutation of mutationList) {
            if (mutation.type === "childList") {
                childListChanged = true;
            }
        }
        if (childListChanged) {
            window.CAMOUFLAGEE.startCamouflageProductGrid({ theme_name });
        }
    };

    // Create an observer instance linked to the callback function
    const observer = new MutationObserver(mutationCallback);

    // Start observing the target node for configured mutations
    if (targetNode) {
        observer.observe(targetNode, config);
        targetNode.classList.add('camouflage-observer-added');
    }
};
setInterval(() => {
    observeGridContainerContainer2({});
}, 1000);
```

### Re-run after filters are applied

```javascript
document.addEventListener('on:facet-filters:updated', (event) => {
    window.CAMOUFLAGEE.startCamouflageProductGrid({ theme_name: '' });
});
```

Need help? Open the in-app chat or email raj@codecrux.dev.
