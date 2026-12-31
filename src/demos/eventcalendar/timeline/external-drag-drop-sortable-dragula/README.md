To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-jquery?tab=readme-ov-file#mobiscroll-jquery-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/jquery/timeline/external-drag-drop-sortable-dragula#).

## Demo description

**Dragging events and resources on the Mobiscroll event calendar**

Events and resources can be scheduled by dragging and dropping an external item onto the timeline with Mobiscroll `draggable`.
In order for that to work you will need to have two things set up:

- Enable the timeline to receive external events and/or resources by setting `externalDrop`  and/or  `externalResourceDrop` to `true`.
- Initialize the external events or/and resources (containers) as `draggable` components.

Set up a container as draggable with the `mbsc-draggable` attribute. Pass a skeleton event definition through the `data-drag-data` attribute as a stringified json object. This will be added to the event calendar on drop. If omitted, a default event will be created. For a more programmatic approach you might want to use the component initialization where the `draggable` is initialized in js code and the `dragData` can be passed as an object.

**Working together with SortableJS and Dragula lists**

Mobiscroll provides built-in support for two widely used reorderable drag-and-drop list libraries: [SortableJS](https://sortablejs.github.io/Sortable/) and 
[Dragula](https://bevacqua.github.io/dragula/). If you are already using any of these libraries to reorder list items,
they can be seamlessly integrated with the timeline. This integration enables a smooth workflow where items can be dragged from external lists and scheduled directly onto the calendar.

Events and resources can be created and scheduled by dragging items from third-party lists into the event calendar. To enable this behavior you will need to:

- Allow the timeline to receive external drops by setting `externalDrop` or/and  `externalResourceDrop`to `true`.
- Use the `sortableJsDraggable` or `dragulaDraggable` plugins to connect the third-party list with the scheduler. The event data will be read from the dragged element's `data-drag-data` attribute, or the plugin's options expose an `eventData` function where the event definition (title, start, end, resource, etc.) can be specified.

You can then handle the calendars lifecycle events such as `onEventCreate`, `onEventCreated` or `onEventCreateFailed` to run custom logic (e.g. showing a toast) when a drop succeeds or fails.

**Unscheduling events and resources (or dragging them off a calendar)**

Additionally events and resources can be unscheduled by dragging them out from the timeline and dropping them
onto an external drop container. To activate this, you will need to:

- Enable the timeline to allow dragging events or resources out by setting `externalDrag`  or `externalResourceDrag` to `true`.

- Initialize the `dropcontainer`.

Use the `dropcontainer` component and its `onItemDrop` event to handle dropped events.

Events can also be dropped on another event calendar with `externalDrop` enabled.

When an event is dropped into an external drop container or another calendar, it will be deleted from the original calendar and the `onEventDelete` will be fired.

You can also use the `onEventDragLeave` and `onEventDragEnter`, and the drop container's `onItemDragEnter` and `onItemDragLeave` events to provide visual feedback or running custom logic during drag.

Learn more from the external drag & drop documentation.

**Unscheduling events or resources to SortableJS and Dragula lists**

Dropping events or resources from the Eventcalendar to [SortableJS](https://sortablejs.github.io/Sortable/) and 
[Dragula](https://bevacqua.github.io/dragula/) lists is also possible with the `sortableJsDraggable` and `dragulaDraggable` plugins. 
To enable this behavior you will need to set the following under the `options` configuration:

- Allow the list to receive external drops by setting `externalDrop` to `true`
- Use the `onExternalDrop` callback to update the content of the third-party list. The function arguments return the `afterElement` - the list element before which the clone is dropped, `container` - the list container, `dragData` - the dragged event data,  `position` - the index where the clone is dropped on the list.

For details, and option lists see the [Third-party dragging support](https://mobiscroll.com/docs/jquery/eventcalendar/drag-and-drop#third-party-dragging-support) section in the documentation

## Implementation instructions

- Use `view: { timeline: { type: 'day' } }` with 5 fixed calendar resources, `id` `res-1` to `res-5` and `name` Resource A to Resource E. Enable `externalDrop: true`, `externalDrag: true`, `externalResourceDrop: true`, `dragToMove: true` and `dragToCreate: true`. The timeline starts with no events.
- Lay the page out with the grid classes: a `div` with `mbsc-grid mbsc-no-padding mds-drag-drop-sort`, in it a `div` with `mbsc-row`, and in this one two columns: `mbsc-col-sm-3 mds-drag-drop-sort-container-wrapper` for the lists on the left, and `mbsc-col-sm-9 mds-drag-drop-sort-calendar` for the timeline.
- The panel has three sections below each other, for Mobiscroll, SortableJS and Dragula: a title (`mbsc-txt-muted mds-third-party-title`), and below it, side by side in an element with `mbsc-flex`, two columns `mbsc-col-sm-6 mbsc-flex-col` with an **Event list** and a **Resource list** (these titles have `mbsc-txt-muted mds-third-party-list-title`). Each list stands together with its title in a `div` with `mds-drag-drop-sort-container mbsc-flex-col mbsc-flex-1-0`. For SortableJS and Dragula the items are in a second `div` in it, below the title, with `mbsc-flex-col mbsc-flex-1-0`: this inner one is the list that the plugins get, so that the title isn't one of its items. Each item is a `div` with `mds-drag-drop-sort-task`: an event with its color as the background, its title and its length ("4 hours"), a resource with the background `#80808099` and its name.
- The tasks, each with `title`, `color`, `start` and `end`, all on the current day. Mobiscroll list (`#cf4343`): Task 1 8:00–9:30, Task 2 8:00–10:00, Task 3 10:00–14:00, Task 4 12:00–18:00. SortableJS list (`#d1891f`): Task 5 8:00–9:30, Task 6 12:00–15:00, Task 7 8:30–11:00, Task 8 16:00–21:00. Dragula list (`#1ca11a`): Task 9 8:00–9:30, Task 10 12:00–15:00, Task 11 8:30–11:00, Task 12 16:00–20:30. The times give the length of the event; the drop decides when it starts.
- The resources, each with `id` and `name`: Resource 1 to 4 in the first section, 5 to 8 in the second, 9 to 12 in the third.
- **Mobiscroll list**: make an item draggable with the `mbsc-draggable` attribute and `data-drag-data` on its element: the event object as a JSON string, with an `id` and with the times as texts, such as `"start": "08:00"`. For a resource add `data-type="resource"`.
- With the npm package, register each component once, otherwise `.eventcalendar()`, `.draggable()` and `.dropcontainer()` don't exist after `.mobiscroll()` and the attribute does nothing: import `registerComponent` and the classes, and call `registerComponent(Eventcalendar)`, `registerComponent(Draggable)` and `registerComponent(Dropcontainer)`.
- Make the element around the list a drop container with `$(selector).mobiscroll().dropcontainer({ onItemDrop })`. In `onItemDrop`, `args.data` is the event that is dragged back from the calendar: append an element for it to the list, and make it draggable with `$(element).mobiscroll().draggable({ dragData: args.data })`.
- **Both plugins** read the event from the `data-drag-data` attribute of the dragged item, the event object as a JSON string, so each item of these lists needs it.
- **SortableJS**: create `new Sortable(element, { animation: 150, forceFallback: true, onStart, onEnd })`, then call `mobiscroll.sortableJsDraggable.init(sortable, { cloneSelector: '.sortable-drag', externalDrop: true, onExternalDrop })`. It works only with `forceFallback: true` and the `cloneSelector`.
- **Dragula**: create `dragula([element])`, then call `mobiscroll.dragulaDraggable.init(drake, { externalDrop: true, onExternalDrop })`. Also load its styles, `dragula/dist/dragula.css`.
- `externalDrop: true` allows events to be dropped back into the list. In `onExternalDrop`, create an element for `args.dragData`, with its `data-drag-data` attribute, and put it into `args.container` before `args.afterElement`, or at the end when there is none.
- Remember the item that is being dragged in a variable, to remove it after the drop: set it in `onStart` of SortableJS (`e.item`) and in the `drag` event of Dragula, and clear it in `onEnd`, and in the `cancel` and `drop` events of Dragula, in a `setTimeout`, because the calendar creates the event right after them.
- Connect the resource lists of both plugins in the same way, but with `type: 'resource'` and without `externalDrop` and `onExternalDrop`: resources can't be dragged back.
- In `onEventCreated`, remove the item from its list: the one in the variable when `args.action === 'externalDrop'`, and the one of the Mobiscroll list by the `id` of `args.event`. Show a message with `args.event.title + ' added'`, in the demo for every new event, also for one that is created by dragging. In `onEventDeleted`, which fires when an event is dragged out or deleted with the keyboard, show `args.event.title + ' unscheduled'`.
- In `onResourceCreated`, remove the item of the resource from its list in the same way, and show `args.resource.name + ' added'`. Remember the dragged resource in a variable of its own.
- Show the messages with `mobiscroll.toast({ message })`.
- **CSS**: `.mds-drag-drop-sort-calendar` has `border-left: 1px solid #ccc`, `.mds-drag-drop-sort .mbsc-timeline-resource-col` has `width: 100px`, `.mds-drag-drop-sort-container-wrapper` has `overflow: auto`, `.mds-drag-drop-sort-container` has `margin: 5px`. The titles of the sections have `margin-top: 12px`, `padding: 0 10px`, `font-size: 16px` and `font-weight: 600`, those of the lists `padding: 0 5px`, `font-size: 12px`, `font-weight: 600` and `text-transform: none`.
- **CSS of the items**: `margin-top: 5px`, `padding: 10px 12px`, `align-content: center`, `flex: 0 0 4.2em`, `font-size: 12px` (the length `10px`), `color: #fff`, `border-radius: 8px`, the `font-family` `-apple-system, Segoe UI, Roboto, sans-serif`, and `touch-action: none`, which dragging on a touch screen needs.
- Give the columns, the row and the grid `height: 100%` (`.mds-full-height`), and every element around them up to the page a height, so that the calendar and the panel scroll separately.

## What this demo shows

- A desktop daily timeline where hours are arranged horizontally and resources are listed as rows on the left.
- **Header navigation** The month and year label opens date navigation, while the previous and next arrows move between days and the Today button returns to the current date.
- **Day view** The strip below the header shows the selected day, with the current date highlighted. The timeline displays 24 hourly columns, from 12 AM to 11 PM, and opens at the current time. It starts with no events.
- **Resources** Five resources, `Resource A` to `Resource E`, are shown as separate timeline rows.
- **Current time** A vertical line marks the current time, which stands at its top: in blue, and in the iOS theme in white on a blue label.
- **Hover feedback** Hovering over the time grid shows the time at the pointer, in 15-minute increments.
- **External lists** A scrollable panel on the left contains three lists of events: `Mobiscroll draggable` with four red items, `SortableJS (externally sortable)` with four orange items, and `Dragula (externally sortable)` with four green items. Beside each of them stands a list with four gray resources, `Resource 1` to `Resource 12`. Each event shows its title, `Task 1` to `Task 12`, and its length in hours.
- **Scheduling from lists** Any event from the external lists can be dragged onto the timeline to create and schedule that event on the target time and resource. A resource can be dropped onto the resource column, where it becomes a new row.
- **Unscheduling back to lists** Scheduled events can be dragged out of the timeline and dropped back into any of the event lists, removing them from the day view.
- **Sorting** The items of the SortableJS and Dragula lists can also be dragged to another place in their list. An event that comes back goes to the place where it is dropped, in the first list to its end.
- **List behavior** When an item is scheduled from an external list, it disappears from that list and appears on the timeline.
- **Feedback on drop** After an event is scheduled from an external list, a toast appears at the bottom center of the page showing the event title and the `added` message.
- **Feedback on external list drop** After an event is unscheduled from the timeline and dropped on an external list, a toast appears at the bottom center of the page showing the event title and the `unscheduled` message.
- **New resources** A resource that is dropped onto the timeline also disappears from its list, and the toast shows its name and `added`. Resources can't be dragged back.
- **Event cards** Events are shown as colored cards with the title, and the start and end time below it. The iOS theme adds a colored stripe on the left side of the card and shows the title in bold.
- **Date positioning** Events are positioned by their assigned resource and exact time range.
- **Event interaction** Events highlight on hover.
- **Event selection** Clicking an event selects and highlights it.
- **Event creation** New events can be created by clicking and dragging across a time range.
- **Feedback on create** After a new event is created by dragging, the toast shows `New event added`.
- **Event movement** Events can be dragged to another time or resource.
- **Event deletion** The focused event can be deleted with the Delete or Backspace key. The `unscheduled` message appears then too.
- **Scrolling** The timeline supports horizontal and vertical scrolling for navigating through time and resources.

## Best for

- **Unscheduled work queues** Managing tasks, appointments, or resources that start in an external backlog and need to be placed onto specific times.
- **Desktop planning workflows** Daily timeline experiences where users need a time-grid view together with a side panel of draggable events and resources.
- **Schedule and unschedule flows** Use cases where users assign items to the timeline, then move them back out to return them to an unscheduled state.
- **Third-party drag-and-drop integration** Projects that combine Mobiscroll timeline with existing `SortableJS` or `Dragula` list implementations.
