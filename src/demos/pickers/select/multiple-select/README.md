To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-jquery?tab=readme-ov-file#mobiscroll-jquery-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/jquery/select/multiple-select#).

## Demo description

Use it on mobile and desktop for listing different options with multiple select. It can be tied to an input, native select or rendered inline. Turn it on by setting `selectMultiple` to `true`.

As an alternative to the [checkbox list](https://demo.mobiscroll.com/jquery/forms/checkbox#) it works great for category filtering... eg. e-commerce solutions.

- **Looking for single value selection?** [Check out the previous example →](https://demo.mobiscroll.com/jquery/select/single-select#)

## Related demos

- [Check out the previous example →](https://demo.mobiscroll.com/jquery/select/single-select#)

## Implementation instructions

- Initialize the select on a native multi-select element, `<select multiple>`, with `$('#my-select').mobiscroll().select({ ... })`. The `multiple` attribute turns on the selection of several values. Its `<option value="1">Books</option>` elements are the option list, eight categories in the demo. The native element is hidden, and its selected options follow the picker.
- The value is an array of the selected values. From the markup they are strings, such as `['1', '3']`.
- `inputElement` is the DOM element of a separate `<input>`, which opens the picker and shows the selected text: `inputElement: document.getElementById('my-input')`. In the demo, this input has the attributes `mbsc-input`, `data-dropdown="true"` (the arrow icon), `data-input-style="outline"`, `data-label-style="stacked"`, and `placeholder`, inside a `<label>` with the text `Multi-select`.
- Once confirmed, each selected value renders as its own removable chip inside the input. For this, the Mobiscroll input needs the attribute `data-tags="true"` too. Without it, the input shows the texts separated by commas.
- Removing a chip from the input (via its close icon) deselects that option in the picker. No separate event handler is required to keep the input and the picker in sync.
- `display` and `touchUi` are not set, so the picker opens next to the input with a mouse, and on touch devices where the theme puts it: at the bottom in the iOS theme, in the center in the others.
- **Also possible, not in this demo: `data`.** Initialize the select on an `<input>`, and pass the options in the `data` option, as an array of `{ value, text }` objects, together with `selectMultiple: true`.

## What this demo shows

- Shows a select that lets users choose multiple options from a predefined list of product categories, such as `Books` or `Health & Beauty`. The label of the input is `Multi-select`.
- **Opening the picker** Clicking the input opens the picker, with a mouse next to the input. On touch devices, focusing the input opens it too, at the bottom of the screen over a darkened backdrop (in the iOS theme).
- **Closing the picker** Clicking outside the picker closes it. Selecting an option doesn't, so several can be selected one after the other.
- **Picker content** Shows a predefined list of options in a popup, with a mouse as a list, on touch devices as a wheel.
- **Hover state** Hovering over an option highlights it with a blue background.
- **Selection** Selecting an option adds a checkmark to indicate that it is selected. Selecting it again removes it from the selection.
- **Scrolling** The picker supports scrolling through the full list of options.
- **Footer actions** On touch devices, a gray `Cancel` button discards the change, and a blue `Set` button confirms the selection. With a mouse there are no buttons: each selection goes into the input at once.
- **Selected values** Selected options appear as chips inside the input.
- **Removing values** Each selected value can be removed individually using the close icon on its chip.

## Best for

- **Category filtering** Filter products or articles by several categories at once, such as in an online store.
- **Team member selection** Choose multiple people from a team directory.
- **Participant assignment** Add several attendees, collaborators, or assignees to an item.
- **Contact selection** Select multiple recipients from a contact list.
