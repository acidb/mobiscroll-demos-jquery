To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-jquery?tab=readme-ov-file#mobiscroll-jquery-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/jquery/forms/checkbox#).

## Demo description

Use checkboxes for multiple choice lists or properties or `true/false` properties of an event. Different color presets are available.

## Implementation instructions

- Build two groups: elements with the `mbsc-form-group` class, each with a title in an element with the `mbsc-form-group-title` class ("Checkbox" and "Checkbox colors") and the checkboxes under it.
- Put the groups inside an element with the `mbsc-page` attribute (`<div mbsc-page>`): it gives the groups and their titles the look of the theme.
- `label` sets the checkbox's primary text; `description` adds secondary supporting text below it. The checkboxes of the color group have only a label.
- `disabled` (boolean) disables the checkbox in either its checked or unchecked state; it does not change the checked value.
- `color` accepts a preset. The demo shows six: `primary`, `secondary`, `success`, `danger`, `warning`, `info`; `light` and `dark` are available too.
- Set the initial state with the native `checked` attribute of the `<input type="checkbox">`. Read its `checked` property and listen to its `change` event to follow the state.
- Markup of a checkbox: an `<input>` with the `mbsc-checkbox` attribute in a `<label>` of its own, with the options as `data-` attributes and the native `checked` and `disabled` attributes without the prefix: `<label><input mbsc-checkbox type="checkbox" data-label="Option 4" data-description="Disabled and checked checkbox" checked disabled /></label>`, and with a color: `<label><input mbsc-checkbox type="checkbox" data-label="Primary" data-color="primary" checked /></label>`.

## What this demo shows

- This demo shows different examples for checkboxes, in two groups: "Checkbox" and "Checkbox colors".
- **Checkbox states** Checkboxes in checked ("Option 1") and unchecked ("Option 2") states. A click on the checkbox or on its text changes the state.
- **Disabled states** Disabled checkboxes in both unchecked ("Option 3") and checked ("Option 4") states. They look faded and a click doesn't change them.
- **Supporting content** Checkboxes with titles, and in the first group with descriptive text under the title, such as "Checked checkbox".
- **Color presets** The primary, secondary, success, danger, warning, and info checkbox colors, one checkbox for each. All six are checked at the start.
- **Selection patterns** Every checkbox is independent, so any number of them can be checked at once: the pattern for selecting multiple options and for setting `true/false` event properties.

## Best for

- **Multiple-choice lists** Letting users select any number of options from a list.
- **Event properties** Setting independent `true/false` properties for an event.
- **Settings forms** Pairing checkbox titles with descriptive text when an option needs additional context.
- **Unavailable options** Showing checked or unchecked values that users cannot currently change.
- **Color-coded options** Applying preset colors when checkboxes need distinct visual meaning.
