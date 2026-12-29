To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-jquery?tab=readme-ov-file#mobiscroll-jquery-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/jquery/select/localization#).

## Demo description

All components are fully localized. In case of the select this covers button copy, rtl and more.
You can see how each example shows up by clicking on the small flag icon or checking the examples below.

- **All settings can be manually overridden** See what options the localization impacts →

## Related demos

- See what options the localization impacts →

## Implementation instructions

- Initialize the select on a native `<select>` element: `$('#my-select').mobiscroll().select({ ... })`. Its `<option value="1">Atlanta</option>` elements are the option list, so no `data` is needed. The native element is hidden.
- `inputElement` is the DOM element of a separate `<input>`, which opens the picker and shows the selected text: `inputElement: document.getElementById('my-input')`. In the demo, this input has the attributes `mbsc-input`, `data-dropdown="true"` (the arrow icon), `data-input-style="outline"`, `data-label-style="stacked"`, and `placeholder`, inside a `<label>` with the text `Select`.
- `display: 'bottom'` opens the picker at the bottom of the screen on every device. In this mode it has a `Cancel` and a `Set` button with a mouse too.
- Set the `locale` option to a locale object of the `mobiscroll` object. The demo uses Spanish, `mobiscroll.localeEs`.
- The other languages follow the same naming, such as `localeDe` for German, `localeFr` for French, or `localeAr` for Arabic. Without a `locale`, the select is in English.
- The `locale` translates the picker's built-in texts: the `Set` and `Cancel` buttons and, with `filter: true`, the placeholder and the "no results" text of the search field. It also brings the right-to-left layout for Arabic, Hebrew, and Farsi. It does not translate the texts of the options, the label, or the placeholder of the input. Those stay whatever the app passes in.
- A text that is set on the select itself, such as `setText: 'OK'`, takes precedence over the one of the `locale`.
- **Also possible, not in this demo: changing the language later.** Call `inst.setOptions({ locale: mobiscroll.localeDe })`. Get `inst` with `.mobiscroll('getInst')`.

## What this demo shows

- Shows a single-value select in Spanish. The label of the input is `Select`.
- **Localization behavior** The buttons of the picker are Spanish: `Cancelar` and `Aceptar`. The label, the placeholder, and the names of the cities stay as the app sets them.
- **Select input** Clicking the input opens the picker. On touch devices, focusing the input opens it too.
- **Input behavior** The picker opens at the bottom of the screen. On touch devices, the page behind it is darkened. Clicking outside the picker closes it.
- **Picker content** With a mouse, the options are a list in a dropdown-style popup. On touch devices they are a wheel: the option in the middle, on a gray band, is the selected one, and the others are muted.
- **Hover state** Hovering over an option highlights it with a blue background.
- **Selection** With a mouse, selecting an option marks it with a checkmark. On touch devices, scrolling or tapping brings an option to the middle.
- **Footer actions** The gray `Cancelar` button discards the change, and the blue `Aceptar` button confirms the selection.
- **Input value** Confirming a selection updates the associated input with the selected text.

## Best for

- **Multi-language select UIs** Apps that need the same select experience in multiple languages and regional formats.
- **Region-specific experiences** Products that need translated interface copy without rebuilding the select component UI.
