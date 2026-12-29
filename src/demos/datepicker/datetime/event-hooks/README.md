To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-jquery?tab=readme-ov-file#mobiscroll-jquery-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/jquery/datetime/event-hooks#).

## Demo description

The date picker ships with different event hooks for deep customization. Events are triggered through the lifecycle of the component where you can tie in custom functionality and code.

While users interact with the UI events like `onChange`, `onSet`, `onInit` ... will be triggered.

- **For a complete list of events go to the documentation** See available lifecycle events →

## Related demos

- See available lifecycle events →

## Implementation instructions

- Use an input-based datepicker with `controls: ['date']`, which shows the date on wheels.
- No `display` is set: with a mouse the picker opens in a popup next to the input, on touch devices at the bottom of the screen (in the iOS theme).
- Initialize the picker on an `<input>` inside a `<label>` with the text `Date`. The input has the attributes `mbsc-input`, `data-label-style="stacked"`, `data-input-style="box"`, and a `placeholder`.
- Wire the lifecycle hooks as options: `onCancel`, `onChange`, `onClose`, `onDestroy`, `onInit`, `onOpen`, `onPageChange`, `onPageLoaded`, `onPageLoading`, and `onTempChange`. Each one is a function that receives `(event, inst)`: the data of the event, and the instance of the picker.
- `onInit` fires when the picker is created, and `onDestroy` when it is removed. `onOpen` fires when it opens, and `onClose` when it closes. `onCancel` fires too when it is closed with the `Cancel` button or by a click outside.
- Note the distinction between `onChange` (the value changes) and `onTempChange` (the selection in the picker changes). With a `Set` button, the default on touch devices, `onTempChange` fires at each selection, and `onChange` only when `Set` confirms it. With a mouse there is no `Set` button, so both fire at each selection.
- On touch devices `onTempChange` also fires when the picker is created. `onChange` doesn't fire then.
- `onPageChange`, `onPageLoaded`, and `onPageLoading` belong to the pages of a calendar. They don't fire with the wheels alone, only when `controls` contains `'calendar'`.
- `onCellClick`, `onCellHoverIn`, `onCellHoverOut`, and `onLabelClick` are not in the list of this demo, since there is no month grid with cells to hover and click.
- **Also possible, not in this demo: calling the methods from code.** `inst.open()` fires `onOpen`, and `inst.close()` fires `onClose`. `inst.setVal(value)` doesn't fire `onChange`. A new date fires `onTempChange` instead. Get `inst` with `.mobiscroll('getInst')`.
- The selected value appears in the input in the picker's default date format, `MM/DD/YYYY`.

## What this demo shows

- Shows an input-based, wheel-style date picker for selecting a single date, with a handler for its lifecycle events.
- **Event handlers** The handlers are a place for your own code. They are empty, so nothing is displayed when an event fires.
- **Date picker with inputs** This example opens the picker when the user clicks the input. The label of the input is `Date`.
- **Input behavior** The picker opens in a popup next to the input. With a mouse, scrolling a wheel updates the input at once. Clicking outside the popup closes it.
- **Date selection** Separate scrollable wheels let users select the month, day, and year. The selected values appear in a central selection area, with the neighboring values above and below them.
- **Scrolling behavior** Users can scroll vertically through neighboring values to move between dates, including dates in other months or years.
- **Footer actions** On touch devices the picker opens at the bottom of the screen over a darkened backdrop (in the iOS theme). A gray `Cancel` button discards the change, and a blue `Set` button confirms the selected date. With a mouse there are no buttons, because a selection goes into the input at once.
- **Input value** The selected date appears in the input in a month, day, and year format, such as `12/18/2026`.

## Best for

- **Lifecycle event discovery** Understanding which date picker lifecycle hooks fire during common user interactions.
