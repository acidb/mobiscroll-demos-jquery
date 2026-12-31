To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-jquery?tab=readme-ov-file#mobiscroll-jquery-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/jquery/forms/popup#).

## Demo description

When working with the [event calendar](https://demo.mobiscroll.com/jquery/eventcalendar/#) you will usually want to show an add/edit form in a popup rather than render it directly into the page markup. Simply configure the popup and add your form fields to it.

- **Interested in add/edit screens for events?** [Check out this example of a fully functional event form →](https://demo.mobiscroll.com/jquery/eventcalendar/create-read-update-delete-CRUD#)

## Related demos

- [Check out this example of a fully functional event form →](https://demo.mobiscroll.com/jquery/eventcalendar/create-read-update-delete-CRUD#)

## Implementation instructions

- The popup renders arbitrary content; the demo places two elements with the `mbsc-form-group` class inside it. The first contains a text input ("Title") and a text area ("Description"), the second a switch ("All-day"), two more text inputs ("Starts" and "Ends"), and a segmented control with two segments ("Show as busy" and "Show as free").
- `buttons: ['set', 'cancel']` renders the Set and Cancel buttons at the bottom of the popup. `closeOnOverlayClick: false` keeps the form open when the user clicks outside it, so what was typed isn't lost.
- `display: 'anchored'` places the popup at a trigger element rather than in the center; `anchor` is the DOM element it is placed at. Set `anchor` only in the click handler of the button, from the target of the click event, before the popup opens: until the page is rendered there is no button to give.
- `contentPadding: false` removes the popup's default inner padding so the form fields control their own spacing.
- `fullScreen: true` makes the popup as large as the screen allows, at most 600px wide; `responsive: { medium: { display: 'anchored', width: 400, fullScreen: false, touchUi: false } }` overrides this from the `medium` breakpoint (768px) up, so larger screens get an anchored panel with a fixed width and the desktop (non-touch) behavior, which doesn't dim the page, instead of the full-screen mobile layout.
- The content is an element in the page, `<div id="my-popup">`; creating the popup on it hides it until the popup opens. `$('#my-popup').mobiscroll().popup({ ... }).mobiscroll('getInst')` creates it with the options above and gives the instance: keep it in a variable, `popup`.
- Opening the popup is imperative: the click handler of the button calls `popup.setOptions({ anchor: event.target })` and then `popup.open()`. The buttons of the popup close it by themselves.
- The button is `<button mbsc-button id="show-popup">Show modal</button>`, and the `<div id="my-popup">` stands after it. To give the page the background and the font of the theme, put the button into an element with the `mbsc-page` attribute, and in it into one more `div` (`<div mbsc-page><div>...</div></div>`), and leave the `<div id="my-popup">` outside of it. Keep the inner `div`: the button must not be a direct child of the page element.
- Each field stands in a `<label>` of its own: `<input mbsc-input data-label="Title" />`, `<textarea mbsc-textarea data-label="Description"></textarea>`, `<input mbsc-switch type="checkbox" data-label="All-day" />`. The two segments are `<label>Show as busy <input mbsc-segmented name="status" type="radio" checked /></label>` and `<label>Show as free <input mbsc-segmented name="status" type="radio" /></label>`: the same `name` makes them a mutually exclusive pair, and the native `checked` attribute marks the default selection.
- The fields keep what was entered, also after Cancel. In a form for more than one entry set them again before you open the popup, each one through its instance: `value` for the text fields, `checked` for the switch and for the segment to select.
- You get the instance of a field from its element, here with an `id` of its own: `$('#title').mobiscroll('getInst').value = ''`.

## What this demo shows

- This demo shows a "Show modal" button which opens a form in a responsive popup.
- **Form fields** Includes fields for the title, the description, the start ("Starts"), and the end ("Ends"). All four are plain text fields.
- **All-day setting** Uses a switch, off at the start, to mark the entry as an all-day one. It doesn't change the other fields.
- **Availability** Uses a segmented control to mark the entry as busy or free. "Show as busy" is selected at the start.
- **Form actions** Provides Cancel and Set actions for dismissing or confirming the form. In the demo both only close the popup, nothing is saved.
- **Closing** A click beside the popup doesn't close it, so what was typed isn't lost by mistake. The Escape key closes it.
- **Responsive layout** Combines multiple form controls within an interface that adapts to the available screen size: a panel at the button, 400 pixels wide, with an arrow that points to the button; on screens narrower than 768 pixels a popup nearly as large as the screen, at most 600 pixels wide.

## Best for

- **Calendar event forms** Create or edit event details without navigating away from the calendar.
- **Appointment scheduling** Collect a title, notes, timing, and availability in a focused popup workflow.
- **Availability management** Let users define timed or all-day availability and mark it as busy or free.
- **Compact data entry** Keep short forms accessible from the current page while preserving the surrounding context.
- **Responsive workflows** Present the same modal form across desktop and mobile layouts.
