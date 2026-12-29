To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-jquery?tab=readme-ov-file#mobiscroll-jquery-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/jquery/range/event-hooks#).

## Demo description

The date picker ships with different event hooks for deep customization. Events are triggered through the lifecycle of the component where you can tie in custom functionality and code.

While users interact with the UI events like `onChange`, `onOpen`, `onInit` ... will be triggered.

- **For a complete list of events go to the documentation** See available lifecycle events →

## Related demos

- See available lifecycle events →

## Implementation instructions

- Use an input-based datepicker with `controls: ['calendar']`, the default, and `select: 'range'`.
- No `display` is set: with a mouse the picker opens in a popup next to the input, on touch devices at the bottom of the screen (in the iOS theme).
- The clickable start and end fields above the calendar header are there by default (`showRangeLabels`).
- Initialize the picker on an `<input>` inside a `<label>` with the text `Range`. The input has the attributes `mbsc-input`, `data-label-style="stacked"`, `data-input-style="box"`, and a `placeholder`.
- Wire the lifecycle hooks as options: `onActiveDateChange`, `onCancel`, `onCellClick`, `onCellHoverIn`, `onCellHoverOut`, `onChange`, `onClose`, `onDestroy`, `onInit`, `onLabelClick`, `onOpen`, `onPageChange`, `onPageLoaded`, `onPageLoading`, and `onTempChange`. Each one is a function that receives `(event, inst)`: the data of the event, and the instance of the picker.
- `onInit` fires when the picker is created, and `onDestroy` when it is removed. `onOpen` fires when it opens, and `onClose` when it closes. `onCancel` fires too when it is closed with the `Cancel` button or by a click outside.
- Note the distinction between `onChange` (the value changes) and `onTempChange` (the selection in the picker changes). With a `Set` button, the default on touch devices, `onTempChange` fires at each selection, and `onChange` only when `Set` confirms it. With a mouse there is no `Set` button, so both fire at each selection.
- With a mouse, `onChange` therefore fires after the start is selected, and again after the end. The value is an array, `[start, end]`, and the end is `null` until it is selected.
- `onActiveDateChange` fires when the picker changes between selecting the start and the end, also when it is created.
- `onCellClick`, `onCellHoverIn`, and `onCellHoverOut` fire for the days of the calendar. The hover events need a mouse. They are there because this is a calendar-grid (month view) range picker, unlike a scroller-only view with no day cells.
- `onPageLoading` and `onPageLoaded` fire when the calendar opens and each time the month changes. `onPageChange` fires only when the month changes.
- `onLabelClick` fires only when the calendar has `labels`. This demo has none.
- **Also possible, not in this demo: calling the methods from code.** `inst.open()` fires `onOpen`, and `inst.close()` fires `onClose`. `inst.setVal(value)` doesn't fire `onChange`. A new range fires `onTempChange` instead. Get `inst` with `.mobiscroll('getInst')`.
- The selected start and end appear in the input in the picker's default date format, `MM/DD/YYYY`.

## What this demo shows

- Shows a date range picker example for selecting a start and end date from a monthly calendar, with a handler for each of its lifecycle events.
- **Event handlers** The demo has a handler for each event, as a place for your own code. The handlers are empty, so nothing is displayed when an event fires.
- **Date range picker with inputs** This example opens the range picker when the user clicks a standard input. The label of the input is `Range`.
- **Input behavior** The range picker opens in a popup next to the input. With a mouse, selecting the end of the range closes the popup. Clicking outside the popup closes it too.
- **Start and end inputs** Clickable `Start` and `End` fields appear above the calendar header. The active field has a white background, while the inactive field has a gray background. A clear button appears in the active field when it has a value.
- **Header navigation** The month and year label in the upper-left corner opens the month and year picker. The previous and next arrow buttons on the right navigate between months.
- **Month view** A fixed weekday header shows abbreviated day names from Sunday through Saturday, with dates arranged in a grid below.
- **Month navigation** Drag the calendar left or right to move between months.
- **Day cell states** Hovering over a day highlights its number with a gray background. The first selected day becomes the range start, and the second becomes the range end. Both are highlighted in blue, with a light blue band between them. The number of the current date is blue.
- **Adjacent months** Dates from the previous and next months use a muted style. They can be selected too.
- **Footer actions** On touch devices the picker opens at the bottom of the screen over a darkened backdrop (in the iOS theme). A gray `Cancel` button discards the change, and a blue `Set` button confirms the selected date range. Until a range is selected, the `Set` button remains inactive. With a mouse there are no buttons, because a selection goes into the input at once.
- **Input value** The selected range appears in the input in a month, day, and year format, such as `01/12/2027 - 01/15/2027`.

## Best for

- **Lifecycle event discovery** Understanding which date range picker lifecycle hooks fire during common user interactions.
