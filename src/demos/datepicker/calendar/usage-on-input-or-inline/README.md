To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-jquery?tab=readme-ov-file#mobiscroll-jquery-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/jquery/calendar/usage-on-input-or-inline#).

## Demo description

The calendar can be used on a Mobiscroll input or any other input part of an existing form.

There are two ways to use the calendar:

- Initialize it on a single input, either Mobiscroll or non-Mobiscroll input.
- Embed the picker without an input. This can be the page itself or a more complex popup

Set the inlineStyle option to match the embedded picker to the outline or box inputs of a form, and try the three styles with the Standard, Outline and Box switch in the demo.

## Implementation instructions

- Three separate date pickers, all with `controls: ['calendar']`. They differ in how they are attached to the page.
- **On an existing input**: initialize the picker on any `<input>` element: `$('#my-input').mobiscroll().datepicker({ controls: ['calendar'] })`.
- **On a Mobiscroll input**: add the `mbsc-input` attribute to the `<input>`, inside a `<label>` with the label text (`Calendar`). Set `data-label-style="stacked"`, `data-input-style="outline"`, and `placeholder` on it, and initialize the picker on it in the same way.
- The picker opens when the input is clicked, and on touch devices also when it gets the focus. The formatted value is written into the input.
- `display` is not set on the pickers with an input. With a mouse they open next to the input (`'anchored'`). On touch devices the theme decides: `'bottom'` in the iOS theme, `'center'` in the others. Set `display: 'anchored'` to open them next to the input there too.
- **Inline, no input**: initialize the picker on an empty `<div>` instead of an input, with `controls: ['calendar']` and `display: 'inline'`.
- **Inline style**: `inlineStyle` (`'standard'`, `'outline'` or `'box'`, new in 6.4.0) sets the look of an inline picker to match the inputs: `'outline'` adds a border, rounded corners and margins, `'box'` the rounded corners and margins without the border (in the Windows theme the two look the same). The demo starts with `'outline'` and switches it with a segmented control, together with the `inputStyle` of the Mobiscroll input (`'underline'` for Standard).
- Build the switch from radio inputs with the `mbsc-segmented` attribute in an element with `mbsc-segmented-group`. In their `change` handler, call `inlinePicker.setOptions({ inlineStyle: value })`, where `value` is `event.target.value`. Get `inlinePicker` with `.mobiscroll('getInst')`.
- On the input, the style belongs to the Mobiscroll input and not to the picker: call `mobiscroll.getInst($('#my-input')[0], true).setOptions({ inputStyle: 'box' })`. The `true` returns the instance of the input. Without it you get the picker that is initialized on the same element.
- **Also possible, not in this demo: several dates.** With `selectMultiple: true`, users can select more than one date. Set `data-tags="true"` on the Mobiscroll input to show them as removable chips.

## What this demo shows

- Three monthly date picker examples for selecting a single date, on two kinds of inputs and in an inline display.
- **Date picker with inputs** The first example is on a standard input (`External input`), the second one on a Mobiscroll input (`Calendar`).
- **Input behavior** Clicking an input opens its picker, with a mouse in a popup next to the input. On touch devices focusing the input opens it too, at the bottom of the screen over a darkened backdrop (in the iOS theme). Clicking outside the picker closes it.
- **Inline date picker** The third example embeds the date picker directly in the page without an input by using inline display mode.
- **Header navigation** The month and year label in the top left opens a month and year picker. The blue previous and next arrow buttons on the right navigate between months.
- **Month view** A fixed weekday header displays abbreviated day names from Sunday through Saturday, with the dates arranged in a grid below it.
- **Month navigation** The month can be changed by clicking and dragging the calendar left or right.
- **Day cell states** Hovering a day highlights the day number with a gray background. Selecting a day highlights the day number with a blue background. The current date is preselected in the inline picker and in the pickers that have a `Set` button. Its number remains blue when the user selects another date.
- **Adjacent months** Dates from the previous and next months appear with a muted style. Selecting one navigates the calendar to the corresponding month. In a popup without buttons, it closes the picker instead.
- **Footer actions** On touch devices, the input-based pickers have a gray `Cancel` button, which discards the change, and a blue `Set` button, which confirms the selected date. With a mouse there are no buttons: a selection goes into the input at once, and selecting a date closes the picker.
- **Input value** In the input-based examples, the selected date appears in the input in a month, day, and year format.
- **Inline style** A `Standard`, `Outline`, and `Box` segmented control switches the look of the inline picker: `Outline` gives it a border, rounded corners and margins that match the outline inputs, `Box` the rounded corners and margins without the border, and `Standard` the theme's default look. It also switches the style of the Mobiscroll input (`Standard` uses the underline input style). It starts with `Outline`.

## Best for

- **Single-date form fields** Choosing one date for an appointment, reservation, delivery, or deadline from an input-based picker.
- **Compact forms** Keeping the date picker hidden until the user clicks a date field.
- **Always-visible date selection** Embedding a monthly picker directly in a page when users need immediate access to calendar navigation and date selection.
- **Forms with outline or box inputs** Embedding an always-visible picker that matches the style of the inputs around it.
