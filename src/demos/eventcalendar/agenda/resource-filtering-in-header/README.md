To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-jquery?tab=readme-ov-file#mobiscroll-jquery-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/jquery/agenda/resource-filtering-in-header#).

## Demo description

The agenda doesn't have built in resource listing, however we can easily solve that inside the header using the segmented component.
The header of the agenda is a canvas and an opportunity for customization. You can add custom components and enable new interaction in context.

Such an example would be a custom filter block created with the help of a segmented control and placed between the standard UI components, which are:

- **Navigation component** - `&lt;div mbsc-calendar-nav&gt;&lt;/div&gt;`. Use the `.md-header-filter-controls` CSS class for custom overrides.
- **Today button** - `&lt;button mbsc-calendar-today&gt;&lt;/button&gt;`. Use the `.md-header-filter-today` CSS class for custom overrides.
- **Previous month button** - `&lt;button mbsc-calendar-prev&gt;&lt;/button&gt;`. Use the `.md-header-filter-prev` CSS class for custom overrides.
- **Next month button** - `&lt;button mbsc-calendar-next&gt;&lt;/button&gt;`. Use the `.md-header-filter-next` CSS class for custom overrides.

For changing the order the controls are laid out, you only need to set up the `renderHeader`.

**Overriding the order for specific themes**

For a custom order on a theme to theme basis, you will need to use a little CSS. [Flex layout](https://css-tricks.com/snippets/css/a-guide-to-flexbox/) makes reordering easy. It's just a matter of setting the order in CSS. For material use the `.mbsc-material`, for windows the `.mbsc-windows` prefix and for iOS it is `.mbsc-ios` class. Eg.:

```css
.mbsc-material .mds-header-filter-prev { order: 1; }
.mbsc-material .mds-header-filter-next { order: 2; }
.mbsc-material .mds-header-filter { order: 3; }
.mbsc-material .mds-header-filter-today { order: 4; }
```

- **Want to style and reorder the header?** [Take a look at the previous example →](https://demo.mobiscroll.com/jquery/agenda/customizing-calendar-header#)

## Related demos

- [Take a look at the previous example →](https://demo.mobiscroll.com/jquery/agenda/customizing-calendar-header#)

## Implementation instructions

- Use `view: { agenda: { type: 'month' } }`.
- Define the three people as an array of objects with `id`, `name`, `color`, and `img`: `1` Barry (`#328e39`, `https://img.mobiscroll.com/demos/m1.png`), `2` Hortense (`#00aabb`, `https://img.mobiscroll.com/demos/f1.png`), and `3` Carl (`#ea72c0`, `https://img.mobiscroll.com/demos/m2.png`). Pass the array to the `resources` option: the events get the color of their person from it.
- The demo loads its events once, as JSON, from `https://node.mobiscroll.com/trial/filter-resource-events/`. The answer is an array of events. Each event has a `resource` field, the id of the person. Keep the whole array, and give the calendar only the events of the selected people. At the start this is only Barry.
- Keep all events in a variable, and the selected people in an object, `{ 1: true }` at the start.
- Return the HTML of the header from `renderHeader: function () { ... }`, in this order: `<div mbsc-calendar-nav class="mds-header-filter-nav"></div>`, a `div` with the classes `mds-header-filter` and `mbsc-flex-1-0`, then `<button mbsc-calendar-prev class="mds-header-filter-prev"></button>`, `<button mbsc-calendar-today class="mds-header-filter-today"></button>`, and `<button mbsc-calendar-next class="mds-header-filter-next"></button>`. In the `div`, there is one label for each person, with the picture, the name, and a checkbox: `<label class="mds-header-filter-1"><img class="mds-header-filter-img" src="..."><span class="mds-header-filter-name">Barry</span><input type="checkbox" mbsc-segmented name="resource" value="1" checked></label>`. Only Barry's has `checked`. The same `name` and the type `checkbox` make them a group in which several can be selected.
- After the calendar is created, load the events with `$.getJSON(url, callback)`, and pass the filtered events to `inst.setEvents(filteredEvents)` in the callback. Get `inst` with `.mobiscroll('getInst')`, called on the element of the calendar.
- In the `change` event of the checkboxes, `ev.target.value` is the `id` (a text, make it a number) and `ev.target.checked` the new state. Update the selected people, call `inst.setEvents(filteredEvents)` with the events filtered again, and show the message with `mobiscroll.toast({ message: '...' })`.
- With the npm package, register the calendar and each component that the HTML uses once, otherwise `.eventcalendar()` is missing and the attributes do nothing: import `registerComponent` and the classes, and call `registerComponent(Eventcalendar)`, `registerComponent(Segmented)`, `registerComponent(SegmentedGroup)`, `registerComponent(CalendarNav)`, `registerComponent(CalendarPrev)`, `registerComponent(CalendarToday)` and `registerComponent(CalendarNext)`.
- The picture has the class `mds-header-filter-img` and the name `mds-header-filter-name`. The CSS of the filter: `.mds-header-filter-nav { width: 180px; }`, `.mds-header-filter-img { width: 25px; }`, `.mds-header-filter-name { margin-inline-start: 10px; }`, and `.mds-header-filter .mbsc-segmented { max-width: 400px; margin: 0 auto; }`. Without the sizes, the pictures are much larger and the header is much higher.
- Each selected option has the color of its person: `.mds-header-filter .mbsc-segmented-button.mbsc-selected { color: #fff; }`, and on `.mds-header-filter-1` three CSS variables: `--mbsc-segmented-selected-color: #328e39`, which the iOS theme uses, and `--mbsc-segmented-selected-bg-color: #328e39` and `--mbsc-segmented-selected-text-color: #fff`, which the Material and Windows themes use. `.mds-header-filter-2` has the same with `#00aabb`, and `.mds-header-filter-3` with `#ea72c0`.
- In the Material theme, the demo puts the arrows next to the title and the `Today` button at the right end: `.mbsc-material .mds-header-filter-prev { order: 1; }`, `.mbsc-material .mds-header-filter-next { order: 2; }`, `.mbsc-material .mds-header-filter { order: 3; }`, and `.mbsc-material .mds-header-filter-today { order: 4; }`.
- The calendar fills the height that it gets and scrolls inside it. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page. Without a height, the calendar is as tall as its content, and the page scrolls.

## What this demo shows

- Shows a monthly agenda view with events listed and grouped by date, and a resource filter in its header.
- **Header layout** The month and year are on the left; clicking them opens date navigation. The segmented resource filter is in the center. In the iOS and Windows themes, the previous and next arrows with a `Today` button between them are on the right. In the Material theme, the arrows follow the month and year, and only the `Today` button is on the right. The arrows move between months, and `Today` jumps back to the current date.
- **Resource filter** The segmented control contains three options, `Barry`, `Hortense`, and `Carl`, each with an avatar before the name. Several can be selected at the same time, and at the start only `Barry` is.
- **Resource filtering** Selecting a person adds their events to the agenda, and clicking the option again hides them. A toast message says what happened, such as `Showing Hortense events` or `Hiding Barry events`. When nobody is selected, the agenda is empty.
- **Color coding** `Barry`'s option and events use green, `Hortense` uses blue, and `Carl` uses pink, so the active filter and the visible events stay visually aligned.
- **Agenda list** The area below the header lists events for the selected month. Events in the agenda are grouped by date.
- **Sticky day headers** As the agenda scrolls vertically, each day stays visible with a sticky date header while its events appear underneath.
- **Events** Each event is an agenda card with its color at the left edge: a strip in the iOS and Windows themes, a dot in the Material theme. In the iOS and Material themes, the title stands next to it, and the start and end times are on the right side: stacked in the iOS theme, in one line in the Material theme. In the Windows theme, the times stand before the title. All-day events show the all-day label instead of the times. A timed event over several days shows its start time on the first day, and `End` with the end time on the last day.
- **Event interaction** Hovering an event highlights it.
- **Event selection** Clicking an event selects and highlights it.

## Best for

- **Resource-specific month planning** Viewing one person's month schedule at a time without leaving the agenda view.
- **Team agendas with simple filtering** Switching between a small set of people or resources from a compact header control.
- **Color-coded resource views** Making it easy to distinguish which events belong to which resource.
- **Operational dashboards** Internal scheduling tools where users need quick filtering and fast month-to-month navigation.
- **Custom agenda toolbars** Cases where the standard header needs extra controls without moving filtering outside the agenda.
