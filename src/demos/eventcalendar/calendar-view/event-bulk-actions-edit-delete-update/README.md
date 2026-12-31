To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-jquery?tab=readme-ov-file#mobiscroll-jquery-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/jquery/eventcalendar/event-bulk-actions-edit-delete-update#).

## Demo description

Multiple event selection can be turned on with the `selectMultipleEvents` option. Selecting multiple events can be done through user interaction with `CTRL`/`SHIFT`/`CMD` + click or programmatically eg. click of a button or 'select all' checkbox.

Bulk operations like delete and update can be applied to the selected events. Deleting with the `backspace` or `delete` keys works when event creation or the `eventDelete` option is turned on, and custom actions can be also applied. The selection can be easily retrieved and updated with the `getSelectedEvents` and `setSelectedEvents` method.

Custom actions can be performed with external buttons or with context menu activated on right-click.

- **Interested in moving events between two separate calendars?** [Check out the next example for cut, copy, paste events &#8594;](https://demo.mobiscroll.com/jquery/eventcalendar/cut-copy-paste-events-between-calendars#)

## Related demos

- [Check out the next example for cut, copy, paste events &#8594;](https://demo.mobiscroll.com/jquery/eventcalendar/cut-copy-paste-events-between-calendars#)

## Implementation instructions

- Use `view: { calendar: { labels: 'all' } }`.
- Set `selectMultipleEvents: true` to enable multi-event selection with `CTRL`/`SHIFT`/`CMD` + click.
- Load the events as JSON from `https://node.mobiscroll.com/trial/events/?vers=5`.
- Call `$.getJSON(url, callback)`, and `inst.setEvents(events)` in the callback. `inst` is the instance of the calendar: `.mobiscroll('getInst')`.
- **Created events**: if users can create events in the calendar, the instance keeps them. Nothing has to be added in your code.
- Use a two-column layout in a Mobiscroll page, which has the background of the theme. In it is an element with `mbsc-grid mbsc-no-padding`, and in that one `mbsc-row`: the calendar takes 9 of 12 columns and stands on the right (`mbsc-col-sm-9 mbsc-push-sm-3`), the side panel takes 3 and stands on the left (`mbsc-col-sm-3 mbsc-pull-sm-9`). The panel contains three action buttons ("Select all from view", "Reset selection", "Update selected") in an `mbsc-button-group-block`, the title "Currently selected" (`mbsc-form-group-title`), and a scrollable list of the titles of the selected events.
- The page is a `div` with the `mbsc-page` attribute.
- CSS: the list of titles has `height: 500px`, `overflow: auto` and no padding at the top and the bottom. The calendar has `border-left: 1px solid #ccc` as a line between the columns.
- The calendar keeps the selection: read it with `inst.getSelectedEvents()` and change it with `inst.setSelectedEvents(events)`. Write one function that sets the selection and draws the list of titles, and call it for each change in your code and in `onSelectedEventsChange` with `args.events`.
- Keep the first and the last day of the view, `args.firstDay` and `args.lastDay` of `onPageLoading`, for "Select all from view".
- **"Select all from view"**: get the visible events with `getEvents(firstDay, lastDay)` of the calendar instance, set them as the selection, and show the toast "All events selected from view".
- **"Reset selection"**: set the selection to `[]`, and show the toast "Selection cleared".
- **"Update selected"**: with no event to act on, do nothing. Otherwise change the color of each event to orange, set the selection to `[]`, and show the toast "All selected events' color changed to orange".
- **Non-recurring**: pass a copy with `color: 'orange'` to `inst.updateEvent()`. **Occurrence of a recurring event** (`event.recurring` is set): add `event.start` to the `recurringException` array of the original event, `event.original` (start with an empty array when it has none yet), and pass it to `inst.updateEvent()`. Then pass a copy of the occurrence to `inst.addEvent()`, with `color: 'orange'`, `recurring: undefined` and `'_' + mobiscroll.formatDate('YYYY-MM-DD', event.start)` added to its `id`. Both methods take an array too.
- **Delete**: with no event to act on, do nothing. Otherwise show a confirm dialog with the title "Are you sure you want to delete the following events?", the titles of the events joined by `', '` as the message, and "Delete" as `okText`. Delete when its result is `true`, then set the selection to `[]` and show the toast "Deleted".
- Pass the **non-recurring** events to `inst.removeEvent()`. For an **occurrence of a recurring event**, add `event.start` to the `recurringException` array of `event.original` (start with an empty array when it has none yet), and pass that to `inst.updateEvent()`.
- The dialog is `mobiscroll.confirm({ title, message, okText, onClose })`, with the result as the argument of `onClose`. The toast is `mobiscroll.toast({ message })`.
- **Delete with the keyboard**: add a `keydown` listener to the container of the page, and call the delete function when Delete or Backspace is pressed and the dialog isn't open. It works with the focus on an event, and also after a click on "Select all from view".
- When users can create events (`clickToCreate` or `dragToCreate`), or with `eventDelete: true`, the calendar deletes the focused event with these keys by itself. It fires `onEventDelete` before that, or `onEventUpdate` with `args.isDelete` for a recurring event. Call the delete function in both, and return `false`, so nothing is deleted before the answer. Return `false` also when the dialog is already open, and keep a flag for that, so it doesn't open twice.
- **Right-click context menu**: in `onEventRightClick`, call `args.domEvent.preventDefault()`, and open a select with the options "Update" and "Delete", anchored to `args.domEvent.target`. If `args.event` is not one of the selected events (compare `id` and `start`, the occurrences of a recurring event share the `id`), keep it as `selectedEvent`: update and delete act on it instead of on the selection. Clear `selectedEvent` when the menu closes, so the buttons only act on the selection.
- Create the select on a `<select>` with the two options, and set `inputElement` to an `<input type="hidden">`, so that no field shows. Put both into the column of the calendar: the select must not be a direct child of the page element. Set `display: 'anchored'`, `touchUi: false` and `buttons: []`. In the right-click handler, call `setOptions({ anchor: args.domEvent.target })` on it, then `open()` in a `setTimeout`. Act in `onChange` on `args.value`. In `onClose`, empty its value with `setVal(null)`, so that the same action can be chosen again.

## What this demo shows

- A desktop month view event calendar that supports selecting and managing multiple events from the current view.
- **Calendar** A full month calendar displays multiple events, with all events visible and row height expanding to fit the content.
- **Calendar header** The header shows the current month and year on the left, and blue month navigation arrows with a `Today` button (for jumping back to the current date) between them on the right. 
- **Bulk action panel** A side panel on the left of the calendar contains `Select all from view`, `Reset selection`, and `Update selected` actions. Below a width of 576px, it stands under the calendar.
- **Select all from view** Clicking this action selects all events currently visible, highlights them in the month view, and shows a bottom-centered toast message: `All events selected from view`.
- **Reset selection** Clicking this action clears the current selection and shows a bottom-centered toast message: `Selection cleared`.
- **Update selected** Clicking this action changes the color of all selected events to orange and shows a bottom-centered toast message: `All selected events' color changed to orange`. With nothing selected, nothing happens.
- **Currently selected** The side panel includes a `Currently selected` section that is empty by default and lists the titles of all selected events when one or more events are selected.
- **Multi-selection** Users can select multiple events with `CTRL`/`SHIFT`/`CMD` + click.
- **Context menu** Right-clicking an event opens a small popup with `Update` and `Delete` actions for that event, or for all selected events if it is one of them.
- **Delete** The `Delete` action of the context menu and the Delete and Backspace keys open a confirm dialog, `Are you sure you want to delete the following events?`, with the titles of the events and the buttons `Cancel` and `Delete`. After `Delete`, a toast message says `Deleted`.
- **Label interaction** Hovering over an event label highlights it, and clicking it selects it.
- **Day cell states** Hovering a day cell highlights the day number with a gray background, while clicking the empty part of the cell selects the day and highlights the day number with a blue background.

## Best for

- **Scheduling tools** Calendar-based scheduling interfaces where users need to review and manage many visible events in a month view.
- **Resource management** Resource planning workflows that require selecting and adjusting multiple bookings, assignments, or availability blocks together.
- **Operations teams** Internal tools for managing appointments, team shifts, project deadlines, or other time-based records in batches.
- **Mixed individual and batch actions** Use cases that need both multi-event actions and single-event actions from a contextual right-click menu.
