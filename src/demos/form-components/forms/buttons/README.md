To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-jquery?tab=readme-ov-file#mobiscroll-jquery-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/jquery/forms/buttons#).

## Demo description

Use the buttons on any mobile and desktop form or page. The buttons come with several rendering modes and styles. Use it as:

- fluid-width buttons (the buttons grow with their content)
- justified
- full width buttons

Icon support is built in along with three different styles:

- filled buttons
- flat buttons
- outlined buttons

- **Customize the look & feel:** [See how to apply color presets →](https://demo.mobiscroll.com/jquery/forms/button-segmented-stepper-colors#)

## Related demos

- [See how to apply color presets →](https://demo.mobiscroll.com/jquery/forms/button-segmented-stepper-colors#)

## Implementation instructions

- Style is set via the `variant` option: unset (the default, `'standard'`) renders a filled button, `variant: 'flat'` renders a flat button without background and border, `variant: 'outline'` renders an outlined button.
- `icon` renders an icon-only button with no text; `startIcon` renders an icon before the button's text label. Both work with any `variant`. The icons of the demo are `tag`, `heart`, `flag`, `arrow-left5`, and `key2`.
- `disabled` disables a button in any style or icon combination.
- Layout is controlled by the class of the element around the buttons rather than a per-button option: `mbsc-button-group` holds fluid-width buttons that size to their content, `mbsc-button-group-block` stacks full-width buttons, and `mbsc-button-group-justified` stretches the buttons of a row until they fill the available width; a button with a longer text stays a little wider than the others.
- The six groups are elements with the `mbsc-form-group` class, each with a title in an element with the `mbsc-form-group-title` class.
- A button is a `<button>` with the `mbsc-button` attribute, and its options are `data-` attributes: `<button mbsc-button data-variant="flat" data-start-icon="arrow-left5">Flat & data-icon</button>`, an icon alone `<button mbsc-button data-variant="flat" data-icon="arrow-left5"></button>`. To disable it, use the native `disabled` attribute: `<button mbsc-button data-variant="flat" data-icon="key2" disabled></button>`. Put the groups inside an element with the `mbsc-page` attribute (`<div mbsc-page>`): it gives the titles the look of the theme.
- The click handler of the "Click for action" button shows a toast notification confirming the click: `$('#action-btn').click(function () { mobiscroll.toast({ message: 'Button was clicked' }); })`.
- The groups in detail: "Buttons" has "Button" and "Disabled" in one button group and "Click for action" in another one below it. "Full width buttons" has "Full width button" and "Disabled full width". "Icons" has the tag, the heart, and the disabled flag twice, as icons alone and below them with the texts "Tag", "Favorite", and "Flag".
- "Flat buttons" and "Outline buttons" have five buttons each: "Flat" or "Outline", the same with the arrow ("Flat & data-icon", "Outline & data-icon"), the arrow alone, the disabled key alone, and "Flat disabled" or "Outline disabled".

## What this demo shows

- Demonstrates button styles, content options, layouts, and states for mobile and desktop forms or pages, in six groups: "Buttons", "Full width buttons", "Justified buttons", "Icons", "Flat buttons", and "Outline buttons".
- **Width and layout** Fluid-width buttons grow with their content. Full-width buttons take a row each, and justified buttons ("Tag", "Favorite", "Flag") share the width of one row.
- **Button content** Buttons can display text, an icon, or a combination of an icon and text.
- **Styles** Filled, flat, and outlined variants provide different visual treatments.
- **Icons** Icons of the Mobiscroll icon font can be added to buttons: a tag, a heart, a flag, an arrow to the left, and a key.
- **States** Enabled and disabled states are shown across the different button styles.
- **Action** A click on "Click for action" shows a toast with the text "Button was clicked". The other buttons do nothing.

## Best for

- **Form actions** Presenting primary and secondary actions with distinct filled, flat, or outlined styles.
- **Responsive layouts** Arranging actions as content-width, justified, or full-width buttons on mobile and desktop screens.
- **Compact controls** Using icon-only buttons where space is limited and the action is recognizable from its icon.
- **Descriptive actions** Combining icons and text when an action benefits from both a visual cue and a clear label.
- **Unavailable actions** Keeping actions visible in a disabled state when they cannot currently be used.
