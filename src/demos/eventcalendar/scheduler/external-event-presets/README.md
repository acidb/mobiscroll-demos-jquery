To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-jquery?tab=readme-ov-file#mobiscroll-jquery-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/jquery/scheduler/external-event-presets#).

## Demo description

Use external draggable events to create preset tasks that people can quickly copy and spawn events from. A great example is an auto repair shop where among others, mechanics have to perform the same predefined tasks.

Print a list of predefined tasks and initialize them as `draggable` elements. Enable `externalDrop` for the scheduler and set up the predefined event skeletons for the `draggable` component.

Whenever there is more information to be captured, like detailed task notes, customer information, the name of the technician... you can trigger a `popup` with the task form in the `onEventCreated` lifecycle event. For failed drops (trying to schedule a task during lunch breaks or weekends) the `onEventCreateFailed` event will be triggered.

- **Want to see how external presets look & feel for a calendar?** [Check out this example &#8594;](https://demo.mobiscroll.com/jquery/eventcalendar/external-event-presets#)

## Implementation instructions

- Use `view: { scheduler: { type: 'week', allDay: false, startTime: '06:00', endTime: '20:00' } }` — no all-day row, 6am–8pm. Enable `externalDrop: true`, `dragToMove: true`. The calendar starts with no events.
- Define an `invalid` array with two recurring ranges: weekends, `{ recurring: { repeat: 'weekly', weekDays: 'SA,SU' } }`, and a lunch break, `{ start: '12:00', end: '12:30', title: 'Lunch break', recurring: { repeat: 'weekly', weekDays: 'MO,TU,WE,TH,FR' } }`.
- Define 6 static preset tasks, each with `title`, `color`, `start` and `end`: time strings that determine the event duration when dropped. All start at `'08:00'`; the drop decides when the event really starts. The list also shows the length as a text.
- The tasks: Tire change (`#7a5886`, ends `'08:30'`, "0.5 h"), Brake maintenance (`#9da721`, `'09:30'`, "1.5 h"), Fluid maintenance (`#cd6957`, `'10:00'`, "2 h"), Oil change (`#637e57`, `'10:00'`, "2 h"), Electrical inspection (`#50789d`, `'10:30'`, "2.5 h") and Engine inspection (`#6c5d45`, `'12:30'`, "4.5 h").
- Lay the page out with the grid classes: a `div` with `mbsc-grid mbsc-no-padding`, in it a `div` with `mbsc-row`, and in this one two columns: `mbsc-col-sm-9 external-event-calendar` for the calendar and `mbsc-col-sm-3` for the list. The title of the list is a `div` with the class `mbsc-form-group-title` and the text "Available tasks".
- Put the grid into an element with the `mbsc-page` attribute (`<div mbsc-page>`): only inside of it the title gets the look of the theme. The element of the popup stands after the page element, not in it. The attribute is read when the page loads, so write this markup into the HTML file.
- Render each task as a `div` with the class `external-event-task` and the color of the task as its background, with the title and the length below each other. Make it draggable, with the task object as its drag data. Tasks remain in the list after dropping — they are presets, not consumed items.
- Make a task draggable with `$(element).mobiscroll().draggable({ dragData: task })`, called for each task element.
- Define the popup with `display: 'anchored'`, `width: 400`, `headerText: 'Assign task'`, `buttons: ['ok']`, `contentPadding: false` and `touchUi: false`. Set `closeOnOverlayClick: false`, so that a click outside doesn't close the form and lose what was typed.
- The popup contains, in a `div` with the class `mbsc-form-group`: a read-only input ("Task") with the title of the event, a text area ("Details", placeholder "Add description..."), and a select ("Technician", placeholder "Please select...", `display: 'anchored'`, `touchUi: false`) with seven names: Roly Chester, Tucker Wayne, Baker Brielle, Jami Walter, Patrick Toby, Tranter Logan and Payton Sinclair, with the values 1 to 7.
- Keep the instances of the popup and the select: `.mobiscroll('getInst')`, called on the element after `.mobiscroll().popup({ ... })` and `.mobiscroll().select({ ... })`. The same call gives those of the input and the text area.
- After a successful drop, open the popup in `onEventCreated`: put `args.event.title` into the `value` of the first input's instance, set the `value` of the text area's instance to an empty text, empty the select with its method `setVal(null)`, call `setOptions({ anchor: args.target })` of the popup, where `args.target` is the element of the new event, and call `open()`. In `onClose` of the popup show the message "New task added".
- Show the messages with `mobiscroll.toast({ message })`.
- The fields are in the HTML of the popup, also in the HTML file: an input with `mbsc-input`, a text area with `mbsc-textarea`, and for the technician an input with `mbsc-input` and `data-dropdown="true"`. Put each of the three into a `<label>` element of its own, and give each its text with `data-label`. After the third `<label>` stands a `select` element with the seven options. Create the select on this element, with the input as `inputElement`.
- With the npm package, register each component once, otherwise `.eventcalendar()`, `.draggable()`, `.popup()` and `.select()` don't exist after `.mobiscroll()` and the attributes do nothing: import `registerComponent` and the classes, and call `registerComponent(Eventcalendar)`, `registerComponent(Draggable)`, `registerComponent(Popup)`, `registerComponent(Select)`, `registerComponent(Page)`, `registerComponent(Input)` and `registerComponent(Textarea)`.
- The messages stand at the bottom center of the page. The demo doesn't store the details and the technician: to keep them, copy the values into the event when the popup closes.
- In `onEventCreateFailed`, show the message "Can't create event on this date". In `onEventUpdateFailed`, which fires when an event that is already there is dragged onto a blocked time, show "Can't add event on this date".
- **CSS**: `.external-event-calendar` has `border-right: 1px solid #ccc`. `.external-event-task` has `color: #fff`, `padding: 10px`, `margin: 20px`, `border-radius: 8px` and the `font-family` `-apple-system, Segoe UI, Roboto, sans-serif`.
- Give the grid, the row and the column of the calendar `height: 100%`, and every element around them up to the page a height, so that the calendar fills the page.

## What this demo shows

- A desktop weekly scheduler layout with a fixed week strip at the top and a scrollable scheduler time grid from 6 AM to 8 PM. It has no all-day row.
- **Header navigation** The month and year label in the top left opens date navigation, while the previous and next arrows and the Today button on the right make it easy to move between weeks and jump back to the current day. They are blue in the iOS theme.
- **Week view** The fixed strip below the header displays the days of the selected week, with the current date highlighted, in the iOS and Material themes by a blue circle.
- **Time grid** The scheduler shows a 14-hour range from 6 AM to 8 PM and supports vertical scrolling. It starts with no events.
- **Invalid dates** Weekends and lunch breaks from 12 PM to 12:30 PM are disabled, so they cannot be used as drop targets for new tasks. The lunch break has the text `Lunch break`. When a user tries to drop a task on a restricted time, or so that it would reach into one, no event is created and a `Can't create event on this date` toast appears at the bottom center of the page.
- **External task list** A right-side panel titled `Available tasks` displays preset items: `Tire change 0.5 h`, `Brake maintenance 1.5 h`, `Fluid maintenance 2 h`, `Oil change 2 h`, `Electrical inspection 2.5 h`, and `Engine inspection 4.5 h`.
- **External drag & drop** Tasks can be dragged from the external list and dropped onto the scheduler to schedule predefined events. The task stays in the list and can be used again.
- **Created event display** Dropping the task creates the event and opens a popup next to it with the title `Assign task`.
- **Popup form** The popup includes a read-only `Task` text field prefilled with the task title, a `Details` text field with the `Add description...` placeholder, and a `Technician` select with the `Please select...` placeholder.
- **Popup confirmation** The popup footer contains an `Ok` button in the bottom-right corner that closes the form, blue in the iOS theme. A click outside the popup doesn't close it.
- **Scheduled task** After a successful drop the task appears on the time grid, as long as the list says. When the form is closed, a confirmation toast appears at the bottom center of the page with this message: `New task added`.
- **Event movement** A scheduled task can be dragged to another time. Dragged onto a restricted time, it goes back to its place, and a `Can't add event on this date` toast appears.
- **Timed events** Events are displayed as colored cards with the event title, and the exact start and end time below it. The iOS theme adds a colored stripe on the left side of the card and shows the title in bold.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts.
- **Current time** A line across the time grid marks the current time, which stands at its left end: in blue, and in the iOS theme in white on a blue label. A small blue dot on the line marks the current day.
- **Hover feedback** Hovering over the time grid shows the time at the pointer, in 15-minute increments.
- **Event interaction** Hovering over events highlights them.
- **Event selection** Clicking an event selects and highlights it.

## Best for

- **Service scheduling** Planning repeatable service tasks, such as auto repair or vehicle maintenance jobs, from predefined task templates.
- **Template-based booking** Letting teams create scheduler events by dragging standard task presets onto available dates and times.
- **Technician assignment workflows** Asking for extra scheduling details, such as task notes and a technician, when a task is placed.
- **Restricted availability** Preventing task creation during blocked periods, such as weekends or lunch breaks.
- **Dense weekly planning** Managing timed tasks in a weekly scheduler where overlapping events, current-time tracking, and drag interactions need to stay visible.
