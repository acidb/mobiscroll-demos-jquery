To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-jquery?tab=readme-ov-file#mobiscroll-jquery-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/jquery/scheduler/customizing-header#).

## Demo description

You can customize how the header of the scheduler looks and how the components are arranged. Besides that you can also add custom functionality, like a segmented control that lets people switch between scheduler and calendar.

Use the `renderHeader` option for passing a custom header layout. There are predefined components - shorthands if you will - that can be used to assemble the header:

- **Navigation component** - `<div mbsc-calendar-nav></div>`. Give it a CSS class of your own for custom overrides, for example `.my-header-nav`.
- **Today button** - `<button mbsc-calendar-today></button>`. Give it a CSS class of your own for custom overrides, for example `.my-header-today`.
- **Previous month button** - `<button mbsc-calendar-prev></button>`. Give it a CSS class of your own for custom overrides, for example `.my-header-prev`.
- **Next month button** - `<button mbsc-calendar-next></button>`. Give it a CSS class of your own for custom overrides, for example `.my-header-next`.

This example uses its own buttons in their place, so that they can move by a month or by a week.

For changing the order the controls are laid out, you only need to set up the `renderHeader`. This example sets a consistent order and layout across all themes and shows a custom control at the far right end.

**Overriding the order for specific themes**

For a custom order on a theme to theme basis, you will need to use a little CSS. [Flex layout](https://css-tricks.com/snippets/css/a-guide-to-flexbox/) makes reordering easy. It's just a matter of setting the order in CSS. For material use the `.mbsc-material`, for windows the `.mbsc-windows` prefix and for iOS it is `.mbsc-ios` class. Eg.:

```css
.mbsc-material .my-header-prev { order: 1; }
.mbsc-material .my-header-next { order: 2; }
.mbsc-material .my-header-nav { order: 3; }
.mbsc-material .my-header-today { order: 4; }
```

- **Want to add a filter to the header?** [Check out the next example &#8594;](https://demo.mobiscroll.com/jquery/scheduler/resource-filtering-in-header#)

## Related demos

- [Check out the next example &#8594;](https://demo.mobiscroll.com/jquery/scheduler/resource-filtering-in-header#)

## Implementation instructions

- Use two views, and start with the schedule: `view: { scheduler: { type: 'week' } }`, and `view: { calendar: { labels: true } }` for the calendar.
- Replace the default header with your own. It has three sections: the month and year label, a centered `div` with the class `md-custom-header-controls` for the two arrow buttons with the `Today` button between them, and the segmented control. Its first item has the value `schedule` and the icon `material-list`, the second one the value `calendar` and the icon `calendar`.
- Return the HTML of the header from `renderHeader: function () { ... }`: a `<div mbsc-calendar-nav class="md-custom-header-nav"></div>`, the centered `div` with `<button mbsc-button data-variant="flat" data-icon="material-arrow-back" class="md-custom-header-button"></button>`, `<div mbsc-calendar-today></div>`, and the same button with `data-icon="material-arrow-forward"`, then a `div` with the class `md-custom-header-view` around two radio inputs of the same `name`: `<label><input mbsc-segmented type="radio" name="view" data-icon="..." value="..." checked></label>`, the second one without `checked`. Give each arrow button an `id`.
- After the calendar is created, listen to the `change` event of the two inputs, and call `setOptions({ view: ... })` on the instance with the view of the selected value.
- The arrow buttons are the demo's own: they compute a new date from the current one, and the calendar moves there. In the scheduler view, the new date is the Sunday of the previous or next week (`d` is the current date): copy the current date with `date = new Date(d)`, and move the copy with `date.setDate(d.getDate() - d.getDay() - 7)`, or with `+ 7` for the next week. The copy keeps the time of the day. This matters, because the scheduler scrolls to the time of the date it gets: with a date at midnight, it would jump to 12 AM at every click. In the calendar view, it is the first day of the previous or next month: `new Date(d.getFullYear(), d.getMonth() - 1, 1)`, and with `+ 1` for the next one. Keep the current date up to date also when the user moves the calendar in another way, for example with the `Today` button, otherwise the arrows continue from an old date.
- Keep the current date in a variable, starting with `new Date()`. Set it from `args.date` in `onSelectedDateChange`. When an arrow button is clicked, set the new date and call `navigate(date)` on the instance.
- With the npm package, register the calendar and each component that the HTML uses once, otherwise `.eventcalendar()` is missing and the attributes do nothing: import `registerComponent` and the classes, and call `registerComponent(Eventcalendar)`, `registerComponent(Button)`, `registerComponent(Segmented)`, `registerComponent(SegmentedGroup)`, `registerComponent(CalendarNav)` and `registerComponent(CalendarToday)`.
- Give the element of the calendar the class `md-custom-header`. The CSS of the switch uses it.
- The CSS of the three sections: `.md-custom-header-nav, .md-custom-header-view { width: 180px; }` for the left and the right one, and `.md-custom-header-controls { display: flex; flex: 1 0 auto; justify-content: center; align-items: center; }` for the `div` in the center, which has this class.
- The CSS of the arrow buttons and of the switch: `.md-custom-header-button.mbsc-button { font-size: 20px; height: auto; padding: 0; margin: 0; }`, `.md-custom-header .mbsc-segmented { width: 110px; float: right; margin-top: 0; margin-bottom: 0; }`, and `.md-custom-header .mbsc-segmented .mbsc-segmented-button { font-size: 20px; height: 32px; padding: 0; }`. The Material and Windows themes need `.md-custom-header .mbsc-material.mbsc-segmented, .md-custom-header .mbsc-windows.mbsc-segmented { padding: 0; }` as well. Without the CSS, the header is higher, and its three sections stand next to each other on the left.
- The demo loads its events once, as JSON, from `https://node.mobiscroll.com/trial/events/?vers=5`. The answer is an array of events, which can be passed on as it is.
- Create the calendar first, and get `inst` with `.mobiscroll('getInst')`, called on the element after `.mobiscroll().eventcalendar({ ... })`. Then call `$.getJSON(url, callback)`, and call `inst.setEvents(events)` in the callback.
- The calendar fills the height that it gets and scrolls inside it. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page. Without a height, the calendar is as tall as its content, and the page scrolls.

## What this demo shows

- A desktop weekly scheduler layout with a custom header and a view switcher that toggles between scheduler and calendar layouts.
- **Header** The left side shows the currently displayed month and year; clicking it opens date navigation. The center contains previous and next navigation arrows with a `Today` button between them for jumping back to the current date. The arrows move by a week in the scheduler view and by a month in the calendar view. The right side contains a segmented control with a list icon selected by default and a calendar icon for switching views.
- **Week view** The strip below the header displays the days of the selected week, Sunday to Saturday, with the current date highlighted: by a blue circle in the iOS and Material themes, by a bold number and a blue line above the day in the Windows theme.
- **All-day events** All-day events appear in a dedicated row above the time grid.
- **Time grid** The scheduler grid shows all hours of the selected week. When the height of the scheduler is limited, the grid scrolls vertically, and the strip and the all-day row stay in place.
- **Timed events** Timed events are displayed in the weekly scheduler grid as colored cards with the event title and, below it, the exact start and end time. In the iOS and Windows themes, a card is a light shade of its color, with a stripe in the full color on the left. In the Material theme, the whole card has the full color. The title is bold only in the iOS theme.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts.
- **Current time** A blue current-time line appears across the time grid, with a small blue dot at the start of the current day.
- **Event interaction** Hovering over events highlights them.
- **Event selection** Clicking an event selects and highlights it.
- **Event calendar view** Selecting the calendar option from the segmented control switches the layout to a monthly calendar view.
- **Event labels** Days with events display labels directly inside the month cells. Labels use different styles and colors to distinguish all-day, multi-day, and timed events.
- **Overflow handling** The number of visible event labels depends on the available vertical space in the day cell. When there are more, an `X more` label appears, where `X` is the number of hidden events. Clicking it opens a popover that lists all events of that day, also those that are visible in the cell.
- **Label interaction** Hovering over an event label highlights it, and clicking it selects it. This is true in both views, the event calendar month view and the scheduler week view.
- **Day cell states** Hovering a day cell highlights the day number with a gray background, while clicking the empty part of the cell selects the day and highlights the day number with a blue background.
- **Month navigation** In the calendar view, the month can also be changed by clicking and dragging the calendar left or right.

## Best for

- **Calendar and schedule switching** Interfaces where users need to move between a month overview and a more detailed weekly schedule from the same header control.
- **Desktop planning tools** Scheduling and planning screens designed for desktop use, where a full month grid and richer header controls fit naturally.
- **Operational scheduling** Team, booking, or internal planning tools where users switch between high-level monthly planning and time-precise weekly scheduling.
