To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-jquery?tab=readme-ov-file#mobiscroll-jquery-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/jquery/eventcalendar/external-drag-drop-sortable-dragula#).

## Demo description

**Dragging events on the Mobiscroll event calendar**

Events can be scheduled by dragging and dropping an external item onto the event calendar with Mobiscroll `draggable`.
In order for that to work you will need to have two things set up:

- Enable the event calendar to receive external events by setting `externalDrop` to `true`.
- Initialize the external events (containers) as `draggable` components.

Set up a container as draggable with the `mbsc-draggable` attribute. Pass a skeleton event definition through the `data-drag-data` attribute as a stringified json object. This will be added to the event calendar on drop. If omitted, a default event will be created. For a more programmatic approach you might want to use the component initialization where the `draggable` is initialized in js code and the `dragData` can be passed as an object.

**Working together with SortableJS and Dragula lists**

Mobiscroll provides built-in support for two widely used reorderable drag-and-drop list libraries: [SortableJS](https://sortablejs.github.io/Sortable/) and 
[Dragula](https://bevacqua.github.io/dragula/). If you are already using any of these libraries to reorder list items,
they can be seamlessly integrated with the event calendar. This integration enables a smooth workflow where items can be dragged from external lists and scheduled directly onto the calendar.

Events can be created and scheduled by dragging items from third-party lists into the event calendar. To enable this behavior you will need to:

- Allow the event calendar to receive external drops by setting `externalDrop` to `true`.
- Use the `sortableJsDraggable` or `dragulaDraggable` plugins to connect the third-party list with the scheduler. The event data will be read from the dragged element's `data-drag-data` attribute, or the plugin's options expose an `eventData` function where the event definition (title, start, end, resource, etc.) can be specified.

You can then handle the calendars lifecycle events such as `onEventCreate`, `onEventCreated` or `onEventCreateFailed` to run custom logic (e.g. showing a toast) when a drop succeeds or fails.

**Unscheduling events (or dragging them off a calendar)**

Additionally events can be unscheduled by dragging them out from the calendar and dropping them
onto an external drop container. To activate this, you will need to:

- Enable the calendar to allow dragging events out by setting `externalDrag` to `true`.

- Initialize the `dropcontainer`.

Use the `dropcontainer` component and its `onItemDrop` event to handle dropped events.

Events can also be dropped on another event calendar with `externalDrop` enabled.

When an event is dropped into an external drop container or another calendar, it will be deleted from the original calendar and the `onEventDelete` will be fired.

You can also use the `onEventDragLeave` and `onEventDragEnter`, and the drop container's `onItemDragEnter` and `onItemDragLeave` events to provide visual feedback or running custom logic during drag.

Learn more from the external drag & drop documentation.

**Unscheduling events to SortableJS and Dragula lists**

Dropping events from the Eventcalendar to [SortableJS](https://sortablejs.github.io/Sortable/) and 
[Dragula](https://bevacqua.github.io/dragula/) lists is also possible with the `sortableJsDraggable` and 
`dragulaDraggable` plugins. To enable this behavior you will need to set the following under the `options` configuration:

- Allow the list to receive external drops by setting `externalDrop` to `true`
- Use the `onExternalDrop` callback to update the content of the third-party list. The function arguments return the `afterElement` - the list element before which the clone is dropped, `container` - the list container, `dragData` - the dragged event data,  `position` - the index where the clone is dropped on the list.

For details, and option lists see the [Third-party dragging support](https://mobiscroll.com/docs/jquery/eventcalendar/drag-and-drop#third-party-dragging-support) section in the documentation

- **Looking for external drag into a scheduler?** [Check out this example &#8594;](https://demo.mobiscroll.com/jquery/scheduler/external-drag-drop-sortable-dragula#)

## Related demos

- [Check out this example &#8594;](https://demo.mobiscroll.com/jquery/scheduler/external-drag-drop-sortable-dragula#)

## Implementation instructions

- Set `view: { calendar: { labels: true } }`. Enable `externalDrop: true` and `externalDrag: true` to allow events to be dropped in from and dragged out to external lists. Also set `dragToMove: true` and `dragToCreate: true`.
- Load the events as JSON from `https://node.mobiscroll.com/trial/drag-drop-events/`. Their dates are around the current day.
- Create the calendar first, and get its instance with `.mobiscroll('getInst')`, called on the element after `.mobiscroll().eventcalendar({ ... })`. Then call `$.getJSON(url, callback)`, and call `inst.setEvents(events)` in the callback.
- Lay the page out with the grid classes: a `div` with `mbsc-grid mbsc-no-padding`, in it a `div` with `mbsc-row`, and in this one two columns: `mbsc-col-sm-9 mds-drag-drop-sort-calendar` for the calendar on the left, and `mbsc-col-sm-3 mds-drag-drop-sort-container-wrapper` for the lists. Above each list stands its title, a `div` with `mbsc-txt-muted mds-third-party-title`, the list is a `div` with `mds-drag-drop-sort-container`, and each item a `div` with `mds-drag-drop-sort-task` and its color as the background, with the title and the length ("4 hours") below each other.
- The tasks, each with `title`, `color`, `start` and `end`, all on the current day. Mobiscroll list (`#cf4343`): Task 1 8:00–9:30, Task 2 8:00–10:00, Task 3 10:00–14:00, Task 4 12:00–18:00. SortableJS list (`#e49516`): Task 5 8:00–9:30, Task 6 12:00–15:00, Task 7 8:30–11:00, Task 8 16:00–17:00. Dragula list (`#1ca11a`): Task 9 8:00–9:30, Task 10 12:00–15:00, Task 11 8:30–11:00, Task 12 16:00–17:00. The times give the length of the event; the drop decides when it starts.
- **Mobiscroll list**: make an item draggable with the `mbsc-draggable` attribute and `data-drag-data` on its element: the event object as a JSON string, with an `id` and with the times as texts, such as `"start": "08:00"`.
- With the npm package, register each component once, otherwise `.eventcalendar()`, `.draggable()` and `.dropcontainer()` don't exist after `.mobiscroll()` and the attribute does nothing: import `registerComponent` and the classes, and call `registerComponent(Eventcalendar)`, `registerComponent(Draggable)` and `registerComponent(Dropcontainer)`.
- Make the element around the list a drop container with `$(selector).mobiscroll().dropcontainer({ onItemDrop })`. In `onItemDrop`, `args.data` is the event that is dragged back from the calendar: append an element for it to the list, and make it draggable with `$(element).mobiscroll().draggable({ dragData: args.data })`.
- **Both plugins** read the event from the `data-drag-data` attribute of the dragged item, the event object as a JSON string, so each item of these lists needs it.
- **SortableJS**: create `new Sortable(element, { animation: 150, forceFallback: true, onStart, onEnd })`, then call `mobiscroll.sortableJsDraggable.init(sortable, { cloneSelector: '.sortable-drag', externalDrop: true, onExternalDrop })`. It works only with `forceFallback: true` and the `cloneSelector`.
- **Dragula**: create `dragula([element])`, then call `mobiscroll.dragulaDraggable.init(drake, { externalDrop: true, onExternalDrop })`. Also load its styles, `dragula/dist/dragula.css`.
- `externalDrop: true` allows events to be dropped back into the list. In `onExternalDrop`, create an element for `args.dragData`, with its `data-drag-data` attribute, and put it into `args.container` before `args.afterElement`, or at the end when there is none.
- Remember the item that is being dragged in a variable, to remove it after the drop: set it in `onStart` of SortableJS (`e.item`) and in the `drag` event of Dragula, and clear it in `onEnd`, and in the `cancel` and `drop` events of Dragula, in a `setTimeout`, because the calendar creates the event right after them.
- In `onEventCreated`, remove the item from its list: the one in the variable when `args.action === 'externalDrop'`, and the one of the Mobiscroll list by the `id` of `args.event`. Show a message with `args.event.title + ' added'`, in the demo for every new event, also for one that is created by dragging. In `onEventDeleted`, which fires when an event is dragged out or deleted with the keyboard, show `args.event.title + ' unscheduled'`.
- Show the messages with `mobiscroll.toast({ message })`.
- **CSS**: `.mds-drag-drop-sort-calendar` has `border-right: 1px solid #ccc`, `.mds-drag-drop-sort-container-wrapper` has `overflow: auto`, `.mds-drag-drop-sort-container` has `margin: 10px`. The titles have `margin-top: 12px`, `padding: 0 20px`, `font-size: 16px` and `font-weight: 600`. The items have `margin: 10px`, `padding: 10px`, `color: #fff`, `border-radius: 8px`, the `font-family` `-apple-system, Segoe UI, Roboto, sans-serif`, and `touch-action: none`, which dragging on a touch screen needs.
- Give the columns, the row and the grid `height: 100%` (`.mds-full-height`), and every element around them up to the page a height, so that the calendar and the panel scroll separately.

## What this demo shows

- This demo shows a desktop month view event calendar with a separate external event panel for scheduling and unscheduling events by drag and drop.
- **Calendar header** The header shows the current month and year on the left, and month navigation arrows with a `Today` button between them on the right, blue in the iOS theme.
- **External lists** A scrollable panel on the right contains three lists of events: `Mobiscroll draggable` with four red items, `SortableJS list (externally sortable)` with four orange items, and `Dragula list (externally sortable)` with four green items. Each event shows its title, `Task 1` to `Task 12`, and its length in hours.
- **Scheduling from lists** Any item from the external lists can be dragged onto the month view to create and schedule that event on the target day.
- **Unscheduling back to lists** Scheduled events can be dragged out of the calendar and dropped back into any of the event lists, removing them from the month view.
- **Sorting** The items of the SortableJS and Dragula lists can also be dragged to another place in their list. An event that comes back goes to the place where it is dropped, in the first list to its end.
- **List behavior** When an item is scheduled from an external list, it disappears from that list and appears on the calendar.
- **Feedback on drop** After an event is scheduled from an external list, a toast appears at the bottom center of the page showing the event title and the `added` message.
- **Feedback on external list drop** After an event is unscheduled from the calendar and dropped on an external list, a toast appears at the bottom center of the page showing the event title and the `unscheduled` message.
- **Event label rendering** Day cells display event labels with different visual styles for all-day, multi-day, and time-specific events.
- **Overflow handling** The number of visible event labels in a day cell depends on the available vertical space.
- **More events popup** When not all events fit in a day cell, an `X more` label appears; selecting it opens a popup that lists all events of that day.
- **Event interaction** Event labels are highlighted on hover and on selection.
- **Day cell states** Hovering a day cell highlights the day number with a gray background, while clicking the empty part of the cell selects the day and highlights the day number with a blue background.
- **Drag to create** New events can be created directly on the calendar by clicking and dragging across the empty space of the day cells.
- **Feedback on create** After a new event is created by dragging, the toast shows `New event added`.
- **Event movement** Events can be dragged to another day.
- **Event deletion** The focused event can be deleted with the Delete or Backspace key. The `unscheduled` message appears then too.

## Best for

- **Unscheduled work queues** Managing tasks, appointments, or work items that start in an external backlog and need to be placed onto calendar dates.
- **Desktop planning workflows** Month-based planning experiences where users need a broad date overview together with a side panel of draggable items.
- **Schedule and unschedule flows** Use cases where users move items onto the calendar to assign dates, then move them back out to return them to an unscheduled state.
- **Third-party drag-and-drop integration** Projects that combine Mobiscroll Eventcalendar with existing `SortableJS` or `Dragula` list implementations.
