To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-jquery?tab=readme-ov-file#mobiscroll-jquery-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/jquery/timeline/create-read-update-delete-CRUD#).

## Demo description

**Create new events**

Drag to create and click to create is enabled. Events can be created by dragging or with double clicks. As soon as the initial position is confirmed, a temporary event is created and a custom edit dialog is shown for refinement. On cancel the temporary event will be removed and on confirmation the event will stay in the calendar.

**Edit existing events**

Drag to resize and drag to move is enabled. Events can be moved and resized. In addition to that, clicking on the event will open a custom dialog that enables editing the various properties.

**Delete events**

Delete can be implemented inside the edit dialog with a button. It's just a matter of removing it from the data object. If a dialog is not shown on click, focused events can be deleted with the *backspace* and *delete* keys.

- **Interested in adding recurrence configuration?** [Check out this example &#8594;](https://demo.mobiscroll.com/jquery/eventcalendar/recurring-event-add-edit-dialog#)

## Implementation instructions

- Use `timeline: { type: 'day' }` — a single-day timeline with each resource as a row.
- Enable all four interaction modes: `clickToCreate: true` (a double click, the same as `'double'`), `dragToCreate: true`, `dragToMove: true`, `dragToResize: true`.
- Define 5 resources (A–E) with `id`, `name`, and `color`.
- Start with 4 sample events for today. Each event carries: `id`, `title`, `description`, `allDay`, `start`, `end`, `free`, and `resource`. Three of them also have a `bufferBefore`.
- Handle three calendar events: `onEventClick` → opens the edit popup; `onEventCreated` → opens the add popup; `onEventDeleted` → shows a snackbar ("Event deleted") with an "Undo" button that adds the event back.
- The edit popup gets `args.event`, `args.domEvent.currentTarget` as anchor and `args.resourceObj.color` as fallback color. The add popup gets `args.event`, `args.target` as anchor and `args.resourceObj.color`; the event is already temporarily placed on the calendar by Mobiscroll.
- The instance methods below need the instances. Get `calendar`, the popups, the date picker and the form fields with `.mobiscroll('getInst')`.
- Maintain the form values and an `editedEvent` in variables, and update them in the `input` and `change` listeners of the form fields. `fillPopup` also writes them into the fields, through their instances: `value` for the inputs, `checked` for the switch and the segmented items, `setVal([start, end])` for the date picker.
- A `fillPopup(event, resourceColor)` helper populates all form fields from the event object, falling back to `resourceColor` for color when the event has none.
- **Edit mode** (`createEditPopup`): store `editedEvent`, call `setOptions()` on the popup with the clicked element as `anchor`, "Edit event" as `headerText` and a "Save" button in `buttons`, call `fillPopup`, then `open()`.
- **Add mode** (`createAddPopup`): set a `success` flag to `false`, call `setOptions()` on the popup with `args.target` as `anchor`, "New event" as `headerText`, an "Add" button in `buttons` and an `onClose` handler, call `fillPopup`, then `open()`.
- **On popup close (add mode, not confirmed):** when `success` is false in `onClose`, call `calendar.removeEvent(event)` — this removes the temporary event Mobiscroll placed on the calendar. The flag is needed because `close()` triggers `onClose` after "Add" too.
- **"Add" button:** build the event from the form values (`getEventData()`), call `calendar.updateEvent(newEvent)`, because the event is already on the calendar, call `calendar.navigateToEvent(newEvent)`, set `success = true`, then close popup with `close()`.
- **"Save" button:** build updated event from the form values, call `calendar.updateEvent(updatedEvent)` and `calendar.navigateToEvent(updatedEvent)`, close popup.
- **Missing dates ("Add" and "Save"):** when only one of the two dates is set, use it for both `start` and `end`. When the user emptied both, the value of the date picker is `null`: keep the event's own `start` and `end`.
- The popup form contains HTML elements with these attributes: **Title** (`mbsc-input`), **Description** (`mbsc-textarea`), **All-day** (`mbsc-switch`), **Starts/Ends** (a datepicker and two separate `mbsc-input` fields), **Travel time** (`mbsc-dropdown`), **Color** (a row with a color circle), **Show as busy / Show as free** (two radio inputs with `mbsc-segmented` and the same `name`), and a **Delete event** button (`mbsc-button`).
- **All-day:** when on, switches the date picker to date-only controls and removes the Travel time dropdown from the DOM; when off, restores both.
- Switch the date picker with `setOptions({ controls, responsive })`.
- **Starts/Ends:** the date picker is in range mode (`select: 'range'`), with `startInput`/`endInput` pointing to the two separate inputs. Controls are `['datetime']` normally, `['date']` when all-day. On medium+ screens (`responsive`) it uses an anchored calendar+time picker (`['calendar', 'time']`, or `['calendar']` when all-day) with `touchUi: false`.
- The date picker also has `showRangeLabels: false`, and outside of `responsive`, for the smaller screens, `touchUi: true`.
- **Travel time:** bound to `bufferBefore` in minutes: None/5/15/30 min/1 h/1.5 h/2 h — hidden when all-day is on.
- **Color:** a row with a filled circle showing the current event color; clicking the color circle opens the color picker popup, anchored there.
- **Show as busy / Show as free:** `value="busy"`/`value="free"`, maps to the `free` boolean, which is `true` for `'free'`.
- **Delete event:** a danger/outline button, visible in edit mode only.
- The popup has `display: 'bottom'` and `fullScreen: true`. For larger screens, `responsive` has `medium: { display: 'anchored', width: 400, fullScreen: false, touchUi: false }`. The `anchor` only works with `display: 'anchored'`.
- The popup also has `contentPadding: false`, so that the form fields control their own spacing, and `scrollLock: false`.
- Set `closeOnOverlayClick: false` on the popup, so that a click outside doesn't close the form and lose what was typed.
- The color picker is a separate popup with `contentPadding: false`, `showArrow: false` and `showOverlay: false`. It has 10 color swatches in 2 rows of 5: `#ffeb3c`, `#ff9900`, `#f44437`, `#ea1e63`, `#9c26b0` / `#3f51b5`, empty string (no color), `#009788`, `#4baf4f`, `#7e5d4e`. Each swatch is a `div` with `data-value`. On desktop (`display: 'anchored'`, no buttons): clicking applies and closes immediately. On mobile: bottom-sheet with "Set"/"Cancel" — clicking only changes `selectedColor`, which starts as the current event color, and "Set" applies it. The active swatch is highlighted with the `mds-crud-color-value-selected` CSS class.
- **Delete from popup:** keep the event in a variable of its own (`var deletedEvent = editedEvent`), call `calendar.removeEvent(deletedEvent)`, close the popup, show a snackbar ("Event deleted") with "Undo" that calls `calendar.addEvent(deletedEvent)`. `editedEvent` can be another event by then.
- The snackbar is `mobiscroll.snackbar({ message, button })`.

## What this demo shows

- A desktop daily timeline where hours are arranged horizontally and a list of resources is arranged vertically on the left.
- **Header navigation** The month and year label opens date navigation, while the previous and next arrows move between days and the Today button returns to the current date.
- **Day view** The strip below the header shows one day, highlighted when it is the current date. The timeline displays 24 hourly columns, from 12 AM to 11 PM.
- **Resources** Multiple resources are shown as separate timeline rows.
- **Current time** A vertical blue line with a time label marks the current time.
- **Hover behavior** Hovering over the time grid shows a time indicator that follows the cursor in 15-minute increments.
- **Event cards** Events appear as colored cards with a colored stripe on the left, the event title in bold, and the exact start and end time displayed below the title.
- **Date positioning** Events are positioned by their assigned resource and exact date and time range.
- **Event interaction** Events highlight on hover and show drag and resize handles for repositioning or changing duration.
- **Event creation** Double-clicking the time grid or clicking and dragging on it creates a new event.
- **New event dialog** Creating an event opens a dialog with fields for title, description, all-day, start and end date selection, travel time, event color, and busy or free status.
- **Date selection** The start and end inputs open a date picker calendar with range selection.
- **Cancel behavior** Pressing Cancel or Escape closes the dialog and removes the temporary event from the timeline.
- **Event editing** Clicking or tapping an existing event opens the same dialog in edit mode with the current values prefilled.
- **Editable properties** In edit mode, the event details and event color can be changed before saving.
- **Save and close behavior** Pressing Cancel or Escape closes the editor without applying changes, while Save updates the event. A click outside the dialog keeps it open with what was typed.
- **Delete flow** The edit dialog includes a Delete event action that removes the event from the timeline.
- **Undo feedback** After deletion, a centered bottom toast appears with an Undo action so the deleted event can be restored.
- **Responsive behavior** The dialog adapts to screen size and device type, using touch-optimized controls such as scrollers on smaller or touch devices.
- **Mobile presentation** On smaller screens, the dialog opens from the bottom and fills the screen instead of being a popover.
- **Scrolling** The timeline supports horizontal and vertical scrolling for navigating through time and resources.

## Best for

- **Daily event management** Managing create, read, update, and delete workflows in a daily-based timeline view.
- **General scheduling** Applications where users need to add, edit, and remove events directly from the timeline.
- **Mixed event types** Timelines that need to handle single-day, multi-day, all-day, and timed events in the same interface.
- **Responsive scheduling UIs** Products that need the same event management flow to work well on desktop and touch devices.
