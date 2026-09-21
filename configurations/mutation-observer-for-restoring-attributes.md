---
description: >-
  Some themes and third-party apps strip Camouflage's classes (for example
  .hide-oos-disable) from the variant picker when it re-renders after an option
  change. Three ways to restore them with a MutationObserver.
---

# 🕵️‍♀️ Mutation Observer for restoring attributes

{% hint style="warning" %}
**This page is for theme developers / agencies.** Most merchants never need it - if Camouflage isn't working on your theme, open the in-app chat or email raj@codecrux.dev and our team will set it up for you.
{% endhint %}

Camouflage hides and strikes through variants by adding classes and attributes to the variant picker. Some themes or third-party apps remove them when they re-render the picker, so sold-out options suddenly reappear after a shopper clicks an option.

A MutationObserver watches the picker and puts the missing classes and attributes back after each re-render.

## Where to add the code

Send the configuration or code to our team via in-app chat or raj@codecrux.dev and we'll add it to your store.

There are three ways to enable this:

### 1. Turn on the built-in observer

```javascript
window.hide_oos_extras = {
  ...(window.hide_oos_extras || {}),
  "use_class_mutation_observer": true
};
```

### 2. Use the helper exposed by Camouflage

```javascript
document.addEventListener('hoos:executed', (event) => {
  const containerToObserve = event.detail.mainContainer;
  // Example:
  // const containerToObserve = event.detail.mainContainer.closest('.product-form--block');

  window.CAMOUFLAGEE.observeContainerForRestoringAttributes(
    event.detail,
    containerToObserve
  );
});
```

### 3. Implement your own MutationObserver

If you need full control over the observer logic, you can implement your own version.

```javascript
const observeContainerForRestoringAttributes = (hoosObj) => {
  const shouldDisableSoldOut =
    hoosObj.extras.disabled === true ||
    ['hide', 'disable', 'strike-through-disabled'].includes(
      hoosObj.variant_action
    );

  const shouldDisableMarkedUnavailable = true;

  function handleMutation(mutation) {
    if (
      mutation.type !== 'attributes' ||
      mutation.attributeName !== 'class'
    ) {
      return;
    }

    const target = mutation.target;
    const oldClassList = mutation.oldValue
      ? mutation.oldValue.split(' ')
      : [];
    const newClassList = Array.from(target.classList || []);

    const classesToCheck = [
      hoosObj.camouflageUnavailableClass,
      hoosObj.camouflageMarkedUnavailableClass,
      hoosObj.defaultUnavailableClass,
    ];

    classesToCheck.forEach((checkClass) => {
      const wasRemoved =
        oldClassList.includes(checkClass) &&
        !newClassList.includes(checkClass);

      if (!wasRemoved) {
        return;
      }

      console.log(
        'Camouflage',
        `Class "${checkClass}" was removed from:`,
        target
      );

      const propertyName = checkClass.replace(/-/g, '_');

      if (target[propertyName] === true) {
        console.log(
          'Camouflage',
          `Restoring class "${checkClass}".`
        );

        target.classList.add(checkClass);

        if (target.camouflage_disabled === true) {
          if (
            checkClass === hoosObj.defaultUnavailableClass &&
            shouldDisableSoldOut
          ) {
            target.disabled = true;
          } else if (
            checkClass === hoosObj.camouflageMarkedUnavailableClass &&
            shouldDisableMarkedUnavailable
          ) {
            target.disabled = true;
          } else if (
            checkClass === hoosObj.camouflageUnavailableClass
          ) {
            target.disabled = true;
          }
        }
      }
    });
  }

  const observer = new MutationObserver((mutations) => {
    mutations.forEach(handleMutation);
  });

  observer.observe(hoosObj.mainContainer, {
    attributes: true,
    attributeOldValue: true,
    attributeFilter: ['class'],
    subtree: true,
  });

  console.log(
    'Camouflage: MutationObserver started. Tracking class removals.'
  );
};

document.addEventListener('hoos:executed', (event) => {
  observeContainerForRestoringAttributes(event.detail);
});
```

Need help? Open the in-app chat or email raj@codecrux.dev.
