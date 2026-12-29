To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-jquery?tab=readme-ov-file#mobiscroll-jquery-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/jquery/calendar/mobile-desktop-usage#).

## Demo description

Use the calendar for both mobile and desktop or set it up responsively.

The main difference between the two rendering modes is how the picker is laid out. Set the `touchUi` option to `false` and the component shows up suitable for larger screens and pointer interaction while setting it to `true` renders it suitable for touch screens.

Use the date picker on an existing form field, custom input or use it on Mobiscroll form fields. You can also embed it directly into your page.
When linked to an input, the component will be shown when someone clicks on the field, and on touch devices also on focus. Alternatively, you can leave the input editable and show the component only on a button click.

- **Handle different screen sizes by setting it up responsively** [Check out the responsive demo →](https://demo.mobiscroll.com/jquery/calendar/responsive#)

## Related demos

- [Check out the responsive demo →](https://demo.mobiscroll.com/jquery/calendar/responsive#)

## Implementation instructions

- Four separate date pickers, all with `controls: ['calendar']`.
- Put a short, muted caption above each example that says how its picker is used.
- **Bind to a plain input**: initialize the picker on an existing `<input>`: `$('#my-input').mobiscroll().datepicker({ controls: ['calendar'] })`.
- The picker opens when the input is clicked, and on touch devices also when it gets the focus. This is the default, it needs no option.
- **Trigger-button only**: set `showOnClick: false` and `showOnFocus: false` so the input no longer opens the picker on its own. A button next to the input opens it.
- Call `inst.open()` in the click handler of the button. Get `inst` with `.mobiscroll('getInst')`.
- `inst.setVal(new Date())` sets the current date as its initial value.
- **Mobiscroll-styled input**: add the `mbsc-input` attribute to the `<input>`, with `data-input-style="box"`, `data-label-style="stacked"`, and `placeholder`, inside a `<label>`. Initialize the picker on it in the same way as on the plain input, no extra picker option is needed.
- **Inline, no input**: initialize the picker on an empty `<div>` instead of an input, with `display: 'inline'`, to embed the calendar directly in the page.
- The demo sets `touchUi: true` on all four pickers, so they have the touch-optimized layout with a mouse too. By default (`'auto'`), the touch-optimized layout is used on touch devices, and the pointer-optimized one with a mouse.

## What this demo shows

- Four monthly date picker examples for selecting a single date: on a standard input, opened from a button, on a Mobiscroll input, and inline.
- **Captions** A short, muted caption above each example says how its picker is used.
- **Date picker with inputs** The first example opens the picker when the user clicks a standard input, and on touch devices also when the input gets the focus. The second opens it only from the `Show picker` button next to the input. The third uses a Mobiscroll input.
- **Initial value** The input next to the `Show picker` button starts with the current date. The other pickers start without a value.
- **Input behavior** In the three input-based examples, the picker opens at the bottom of the screen over a darkened backdrop (in the iOS theme), with a mouse too. Clicking outside the picker closes it.
- **Inline date picker** The fourth example embeds the date picker directly in the page without an input by using inline display mode.
- **Header navigation** The month and year label in the top left opens a month and year picker. The blue previous and next arrow buttons on the right navigate between months.
- **Month view** A fixed weekday header displays abbreviated day names from Sunday through Saturday, with the dates arranged in a grid below it.
- **Month navigation** The month can be changed by clicking and dragging the calendar left or right.
- **Day cell states** Hovering a day highlights the day number with a gray background. Selecting a day highlights the day number with a blue background. The current date is preselected in the inline picker and in the pickers that have a `Set` button. Its number remains blue when the user selects another date.
- **Adjacent months** Dates from the previous and next months appear with a muted style. Selecting one navigates the calendar to the corresponding month.
- **Footer actions** In the input-based examples, the gray `Cancel` button discards the change, while the blue `Set` button confirms the selected date.
- **Input value** In the input-based examples, the selected date appears in the input in a month, day, and year format.

## Best for

- **Booking systems** Letting users choose a single date as part of a reservation flow.
- **Appointment creation** Selecting a date when scheduling an appointment.
- **Travel planning** Choosing dates for travel-related forms and workflows.
- **Event management** Assigning a calendar date when creating or updating an event.
- **Responsive forms** Supporting single-date selection across touch and desktop layouts.
