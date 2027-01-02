To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-jquery?tab=readme-ov-file#mobiscroll-jquery-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/jquery/timeline/resource-management-with-dynamic-team-creation#).

## Demo description

By combining the `resourceReorder` feature with external resource drag-and-drop, you can easily organize, group, and adjust resources by dragging them into or out of the timeline view.

**Dragging resources onto the timeline**

Resources can be created by dragging and dropping an external element onto the timeline. In order for that to work you will need to have two things set up:

- Enable the timeline to receive external resources by setting `externalResourceDrop` to `true`.
- Initialize the external resources (containers) as `draggable` components.

Set up a container as draggable with the `mbsc-draggable` attribute. Set its `data-type` to `resource`, and pass a resource definition through the `data-drag-data` attribute as a stringified json object. This will be added to the timeline on drop. For a more programmatic approach you might want to use the component initialization where the `draggable` is initialized in js code and the `dragData` can be passed as an object.

Use the `onResourceCreate` for triggering a custom logic on drop like showing a toast.

**Dragging resources off the timeline**

Additionally resource can be removed by dragging them out from the timeline and dropping them
onto an external drop container. To activate this, you will need to:

- Enable the timeline to allow dragging resources out by setting `externalResourceDrag` to `true`.

- Initialize the `dropcontainer`.

Use the `dropcontainer` component and its `onItemDrop` event to handle dropped resources.

Resources can also be dropped on another timeline with `externalResourceDrop` enabled.

When a resource is dropped into an external drop container or another timeline, it will be deleted from the original calendar and the `onResourceDelete` will be fired.

You can also use the `onResourceDragLeave` and `onResourceDragEnter`, and the drop container's `onItemDragEnter` and `onItemDragLeave` events to provide visual feedback or running custom logic during drag.

- **Looking for external event drag & drop?** [Check out this example &#8594;](https://demo.mobiscroll.com/jquery/timeline/external-drag-drop-sortable-dragula#)

## Implementation instructions

- Use `view: { timeline: { type: 'day', startTime: '07:00', endTime: '18:00', resourceReorder: true } }`. `resourceReorder: true` allows drag-reordering of resources within the timeline, with a drag handle in each row.
- Set `externalResourceDrop: true` to allow resources dragged from the sidebar to be added to the timeline, and `externalResourceDrag: true` to allow timeline resources to be dragged back out.
- Set `dragBetweenResources: false` to prevent events from being reassigned across team members. It counts as soon as events can be moved, with `dragToMove: true`, which the demo doesn't set.
- Define the timeline resources as a two-level tree of team groups (`eventCreation: false`, `reorder: false`) with installer leaf nodes in `children` (`id`, `name`, `color`, and a custom `title`). When a team has no members, give it a single placeholder child (`placeholder: true`, `reorder: false`) with a descriptive name like "Drag Technicians here".
- Add two tasks of the day for each technician, also for those in the list: `resource` is the `id` of the technician, so the tasks appear as soon as the technician is in a team.
- Lay out the page with the grid classes: an element with `mbsc-grid mbsc-no-padding`, in it one with `mbsc-row`, and in that the list with `mbsc-col-sm-3` and the timeline with `mbsc-col-sm-9`. From a width of 576px they stand side by side.
- Keep the available installers of the sidebar list in a separate array. Render each available installer as a card, and make the element of the card a draggable with `dragData` set to the resource object, `type: 'resource'`, and `context` set to the element around the list and the timeline, in which the dragged copy of the card is drawn.
- Make the element around the sidebar list a drop container. In its `onItemDrop`, check that `args.dataType === 'resource'`, add `args.data` back to the array of the available installers, add its card to the list again, and call `scrollIntoView()` on the card to bring the returned installer into view.
- In `onResourceCreate`, remove the dropped installer from the array by ID, remove the card, and call `mobiscroll.toast({ message })` to announce that the person was added to `args.parent.name`.
- In `onResourceDelete`, show a toast announcing the removal from `args.parent.name`.
- In `onResourceOrderUpdate`, keep `args.resources` as the array of the teams, and show a toast when `args.parent` and `args.oldParent` both exist (a move to another team, or to another place in the same team). It also comes when a technician is added or removed: then only one of the two exists. Remove the placeholder child from the destination team (`args.parent.children`) and, if the source team is now empty, push a new placeholder child onto its `children` array.
- Use `renderResourceHeader` to render a "Set up teams" label alongside an "Add team" button (`mbsc-button`, `data-variant="outline"`), as an HTML string. Listen for its click on the element of the calendar.
- Use `renderResource` to handle three cases, each as an HTML string: parent/group nodes (they have `children`) return just the team name; placeholder nodes return a styled placeholder label; leaf nodes return a colored avatar (first letter of the name), the installer's name, and their job title.
- In the Add team handler, append a new group with a placeholder child to the array of the teams, pass a copy of it to `setOptions({ resources: ... })` of the calendar instance, and then, in a `setTimeout`, call its `navigateToEvent({ start: new Date(), resource })` with the new resource ID to scroll the timeline to the newly added team.
- The toasts say "NAME added to TEAM" and "NAME removed from TEAM".
- The toast after a move to another team says "NAME moved to TEAM".
- **CSS for the timeline**, with the class of the element around it in front: `.mbsc-timeline-resource-col { width: 250px }`, `.mbsc-timeline-row { height: 50px }`, after it `.mbsc-timeline-parent { height: 32px }` for the rows of the teams, `.mbsc-timeline-row-gutter { height: 8px }`, and `align-items: center` and `align-content: center` for `.mbsc-timeline-resource`, so that the drag handle and the text stand in the middle of the row. The "Add team" button gets a class of its own with `margin: 0`, also with the class of the element around the timeline in front, or the button is cut off at the bottom of the header.
- **CSS for the page**: the grid, the row, the list and the element around the timeline have `height: 100%`, and the list has `overflow: auto`, so that it scrolls by itself. The element around the timeline has `border-left: 1px solid #ccc`.
- **CSS for the cards**: `padding: 10px`, `margin: 16px`, `border-radius: 8px`, on `rgba(128, 128, 128, .6)`. The avatar is a circle of `36px` in the color of the technician, with a white letter of `22px`. The name is `14px` with `font-weight: 600`, the job title `12px` with `line-height: 16px` and `font-weight: 400`; the rows of the timeline use the same classes. The placeholder is in italics with `opacity: 0.4`.

## What this demo shows

- A desktop day timeline for dynamic resource management, with the selected day arranged horizontally and a hierarchical installer team resource tree arranged vertically on the left.
- **External technician list** An external list on the left of the timeline, "Available technicians", shows 11 technicians that can be dragged into installer teams.
- **Header navigation** The month and year label opens date navigation, while the previous and next arrows and the Today button move between days or return to the current day.
- **Day strip** The fixed strip below the header shows the selected day using the `D DDD MMM YYYY` date format, such as "30 Wed Dec 2026", with the current date highlighted.
- **Time grid** The timeline shows working hours from 7 AM to 6 PM with hourly columns.
- **Resources** The resource column shows expandable and collapsible installer teams with technician child resources: 6 teams with one or two technicians each.
- **Resource rendering** Technician rows display a drag handle, a colored avatar with the first letter of the name, the technician name, and the job title or specialization. The cards of the list look the same, on a gray background.
- **Adding teams** The resource header, "Set up teams", includes an Add team button for creating new empty installer teams. The timeline scrolls to the new team.
- **Empty teams** Empty teams display a "Drag Technicians here" placeholder to indicate valid drop targets. A team whose last technician leaves gets it too.
- **Team assignment** Technicians can be dragged from the external list into installer teams. Their tasks of the day appear in the new row.
- **Team reorganization** Technicians can be dragged between teams to update team composition, or back to the list on the left.
- **Drag-and-drop feedback** The place where the technician lands is shown in the timeline while the technician is being dragged.
- **Confirmation feedback** A toast notification confirms each change, such as "Isabella Martinez added to Installer team 2", "Alexander Roberts moved to Installer team 7", or "Daniel Wilson removed from Installer team 3".
- **Current time** A vertical line with a time label marks the current time.
- **Event cards** Events appear as colored cards with a left color stripe, job name, and exact start and end time.
- **Event positioning** Events are placed by assigned resource, date, start time, and end time.
- **Event interaction** Events highlight on hover. Creating, moving, resizing and deleting events is not turned on.
- **Event selection** Clicking an event selects and highlights it.
- **Scrolling** Horizontal and vertical scrolling support larger technician lists, multiple installer teams, and extended schedules.

## Best for

- **Construction workforce planning** Organizing installers into teams and seeing their scheduled work in the same timeline interface.
- **Field service dispatching** Managing technician availability, team assignments, and time-based jobs in a resource timeline.
- **Installer team management** Creating empty teams, filling them by drag and drop, and reorganizing team composition as plans change.
- **Crew scheduling** Coordinating multiple teams and technicians across a single workday with visible job timing.
- **Operational scheduling tools** Building scheduling interfaces where resource grouping, external resource drag and drop, and a timeline of the jobs need to work together.
