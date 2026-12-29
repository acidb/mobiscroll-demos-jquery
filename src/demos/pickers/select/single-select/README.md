To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-jquery?tab=readme-ov-file#mobiscroll-jquery-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/jquery/select/single-select#).

## Demo description

Single value selection is the default behavior of the picker. You can explicitly enable it by setting the `selectMultiple` to `false`.

You can dynamically switch between single and multiple select.

- **Looking for multiple select?** [Check out the next example →](https://demo.mobiscroll.com/jquery/select/multiple-select#)

## Related demos

- [Check out the next example →](https://demo.mobiscroll.com/jquery/select/multiple-select#)

## Implementation instructions

- `selectMultiple` defaults to `false`, so a select is single-value out of the box, and the demo doesn't set it. It only needs to be set explicitly when a select changes between single and multiple selection at runtime.
- Initialize the select on a native `<select>` element: `$('#my-select').mobiscroll().select({ ... })`. Its `<option value="atl">Atlanta</option>` elements are the option list, so no `data` is needed. The native element is hidden.
- **Also possible, not in this demo: `data`.** Initialize the select on an `<input>`, and pass the options in the `data` option, as an array of `{ text, value }` objects (e.g. `{ text: 'Atlanta', value: 'atl' }`).
- `inputElement` is the DOM element of a separate `<input>`, which opens the picker and shows the selected text: `inputElement: document.getElementById('my-input')`. In the demo, this input has the attributes `mbsc-input`, `data-dropdown="true"` (the arrow icon), `data-input-style="outline"`, `data-label-style="stacked"`, and `placeholder`, inside a `<label>` with the text `Single select`.
- The text of the selected option becomes the text of the input, and the selected option itself is marked with a checkmark in the list.
- `display` and `touchUi` are not set, so the picker opens next to the input with a mouse, and on touch devices where the theme puts it: at the bottom in the iOS theme, in the center in the others.
- `touchUi` switches the picker's rendering between the touch-optimized wheel (`true`) and the compact desktop list (`false`). Its default, `'auto'`, uses the wheel on touch devices and the list with a mouse.
- **Also possible, not in this demo: changing to multiple selection later.** Call `inst.setOptions({ selectMultiple: true })`. Get `inst` with `.mobiscroll('getInst')`.
- When `selectMultiple` changes, the selection is cleared, because the value changes between a single value and an array.
- Set the `multiple` attribute of the native `<select>` as well then. Without it, the native element holds only one of the values.

## What this demo shows

- Shows a single-value select with nine cities. The label of the input is `Single select`.
- **Select input** Clicking the input opens the picker. On touch devices, focusing the input opens it too.
- **Input behavior** With a mouse, the picker opens next to the input, below it if there is enough space. On touch devices it opens at the bottom of the screen over a darkened backdrop (in the iOS theme). Clicking outside the picker closes it.
- **Picker content** With a mouse, the options are a list in a dropdown-style popup. On touch devices they are a wheel: the option in the middle, on a gray band, is the selected one, and the others are muted.
- **Hover state** Hovering over an option highlights it with a blue background.
- **Selection** With a mouse, selecting an option marks it with a checkmark and closes the picker. The checkmark is there again when the picker opens next time. On touch devices, scrolling or tapping brings an option to the middle.
- **Scrolling** The picker supports scrolling through the full list of options. The list shows seven of them at a time.
- **Footer actions** On touch devices, a gray `Cancel` button discards the change, and a blue `Set` button confirms the selection. With a mouse there are no buttons: a selection goes into the input at once.
- **Input value** The input shows the text of the selected option.

## Best for

- **Responsive forms** Use the touch or desktop layout to match the input method and available screen space.
- **Profile and account forms** Let users choose a single predefined value, such as a country, language, or notification preference.
- **Filters and settings** Provide a compact list for selecting one status, category, display mode, or configuration value.
