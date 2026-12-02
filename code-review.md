### Issue #1: Autocomplete

The HTML autocomplete attribute lets web developers specify what if any permission the user agent has to provide automated assistance in filling out form field values, as well as guidance to the browser as to the type of information expected in the field.

It is available on <input> elements that take a text or numeric value as input, <textarea> elements, <select> elements, and <form> elements.

<img src="../images/Autocomplete Issue.jpg" height=200 alt="screenshot showing an autocomplete issue on the Name, username and email">

Initial code:

```html
<p class="label-input-group form-element-container">
            <span class="form-label">Name</span>
            <input
              aria-label="name"
              class="form-input-box"
              type="text"
              id="name"
              name="name"
            />
          </p>
          <p class="label-input-group form-element-container">
            <span class="form-label">Username</span>
            <input
              aria-label="username"
              class="form-input-box"
              type="text"
              id="username"
              name="username"
            />
          </p>
        </div>
        <div
          class="space-between-distributed-row-container vertically-stacked-sm-screen-container"
        >
          <p class="label-input-group form-element-container">
            <span class="form-label">Email</span>
            <input
              aria-label="email"
              class="form-input-box"
              type="email"
              id="email"
              name="email"
            />
          </p>
```

Updated code:

```html
<p class="label-input-group form-element-container">
            <span class="form-label">Name</span>
            <input
              aria-label="name"
              class="form-input-box"
              type="text"
              id="name"
              name="name"
              autocomplete="given-name"
            />
          </p>
          <p class="label-input-group form-element-container">
            <span class="form-label">Username</span>
            <input
              aria-label="username"
              class="form-input-box"
              type="text"
              id="username"
              name="username"
              autocomplete="username"
            />
          </p>
        </div>
        <div
          class="space-between-distributed-row-container vertically-stacked-sm-screen-container"
        >
          <p class="label-input-group form-element-container">
            <span class="form-label">Email</span>
            <input
              aria-label="email"
              class="form-input-box"
              type="email"
              id="email"
              name="email"
              autocomplete="email"
            />
          </p>
```

### Issue #2: setAttribute error in Index.js

setAttribute("class", "display-none") replaces the "loading-container" class instead of adding "display-none" to it.

The first time fetchCatFacts() runs on page load, it works—and strips .loading-container off the element. When you click "Load New Cats Facts", createLoadingContainer() calls document.querySelector(".loading-container"), which now returns null, throwing TypeError: Cannot read properties of null (reading 'append') on line 28 (and another TypeError in the finally block).

Using classList.add("display-none") and classList.remove("display-none") (and clear out old loader <img> elements with replaceChildren() so they don't stack up on every reload).

<img src="../images/setAttribute Issue.jpg" height=200 alt="screenshot showing an setAttribute issue on createLoadingContainer() ">

Initial code:

```js
const fetchCatFacts = async function () {
    --- --- ---
    finally { const loading =
document.querySelector(".loading-container");
loading.setAttribute("class", "display-none");
}}
```

Updated code:

```js
const fetchCatFacts = async function () {
    --- --- ---
    finally { const loading =
document.querySelector(".loading-container"); if (loading) {
loading.classList.add("display-none"); }
}}
```
