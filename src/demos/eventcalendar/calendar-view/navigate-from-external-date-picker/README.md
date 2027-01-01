To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-jquery?tab=readme-ov-file#mobiscroll-jquery-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/jquery/eventcalendar/navigate-from-external-date-picker#).

## Demo description

This example demonstrates how the Eventcalendar can be navigated externally. Here we have a two-pane layout with a Datepicker on the left and a Calendar on the right. Changing the date on the Datepicker will trigger the date change on the Calendar.

The Datepicker calls the `navigate` method of the Calendar in its `onChange` event,
while the Calendar sets the datepicker value with the `setVal` method from its `onSelectedDateChange` event.

## Implementation instructions

- The event calendar needs no `view` option: its default is the month view with event labels, like `view: { calendar: { labels: true } }`.
- Put two panes next to each other: a `div` with the class `mds-external-nav-calendar` and `mbsc-flex` around a `div` with the class `mds-external-nav-dp` for the date picker, and a `div` with the classes `mds-external-nav-ec` and `mbsc-flex-1-1` for the calendar. The date picker keeps its own width, about 280 pixels, and the calendar takes the rest.
- The CSS of the layout: `.mds-external-nav-calendar { height: 100%; }`, `.mds-external-nav-dp .mbsc-datepicker-inline { height: auto; }`, and `.mds-external-nav-ec { border-left: 1px solid #ccc; }`. With `@media screen and (max-width: 700px) { .mds-external-nav-calendar { display: block; } }`, the panes stand below each other on small screens.
- `height: 100%` works only when every element around the layout has a height, too. The height decides how many labels fit into a day cell before the `X more` label appears.
- The date picker needs only `display: 'inline'`, which shows its calendar on the page, without an input. Both components work with the same selected date.
- With the npm package, register both components once, before you create them, otherwise `.datepicker()` and `.eventcalendar()` are missing: import `registerComponent` and the two classes, and call `registerComponent(Datepicker)` and `registerComponent(Eventcalendar)`.
- Create the date picker with `.mobiscroll().datepicker({ ... })` and the calendar with `.mobiscroll().eventcalendar({ ... })`, and get both instances with `.mobiscroll('getInst')`. In `onChange` of the date picker, call `navigate(args.value)` on the calendar. In `onSelectedDateChange` of the calendar, call `setVal(args.date)` on the date picker.
- The demo loads its events once, as JSON, from `https://node.mobiscroll.com/trial/events/?vers=5`. The answer is an array of events, which can be passed on as it is.
- Create the calendar first, and get `inst` with `.mobiscroll('getInst')`, called on the element after `.mobiscroll().eventcalendar({ ... })`. Then call `$.getJSON(url, callback)`, and call `inst.setEvents(events)` in the callback.

## What this demo shows

- This demo shows external navigation between a date picker and a month view event calendar in a two-pane desktop layout.
- **Layout** The date picker is displayed in a separate pane on the left, while the event calendar month view fills the right side. On screens up to 700 pixels wide, the date picker stands above the event calendar.
- **External navigation** Selecting a date in the date picker selects it on the event calendar, which moves to its month. Selecting a day or changing the month on the event calendar updates the date picker.
- **Event labels** Days with events display labels directly inside the month cells. Labels use different styles and colors to distinguish all-day, multi-day, and timed events.
- **Overflow handling** The number of visible event labels depends on the available vertical space in the day cell. When there are more, an `X more` label appears, where `X` is the number of hidden events. Clicking it opens a popover that lists all events of that day, also those that are visible in the cell.
- **Label interaction** Hovering over an event label highlights it, and clicking it selects it.
- **Day cell states** Hovering a day cell highlights the day number with a gray background, while clicking the empty part of the cell selects the day and highlights the day number with a blue background.
- **Month navigation** The month can be changed by clicking and dragging the calendar left or right.
- **Calendar header** The top-left side shows the current month and year, while the top-right side includes previous and next navigation arrows with a `Today` button between them.
- **Date picker header** The date picker header shows the current month and year with previous and next navigation arrows. They change only the month of the date picker.

## Best for

- **External calendar controls** Apps where users need to navigate the event calendar from a secondary navigation surface.
- **Desktop scheduling layouts** Interfaces that use a two-pane layout to keep date navigation and event overview visible at the same time.
- **Selection-driven workflows** Scheduling and planning experiences where users need clear hover, selection, and active-event states while browsing the calendar.
- **Custom navigation patterns** Products that need to keep multiple calendar-related components in sync when the visible date changes.
