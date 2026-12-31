To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-jquery?tab=readme-ov-file#mobiscroll-jquery-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/jquery/forms/button-segmented-stepper-colors#).

## Demo description

Use presets with pre-defined colors on top of the theme colors. Every theme ships with eight customizable presets that can be used across various components including buttons, segmented and steppers:

- Primary
- Secondary
- Success
- Danger
- Warning
- Info
- Light
- Dark

- **Customize the colors or use your own colors:** [Learn how to change the Sass variables for the presets →](https://mobiscroll.com/docs/jquery/theming/sass-variables)

## Related demos

- [Learn how to change the Sass variables for the presets →](https://mobiscroll.com/docs/jquery/theming/sass-variables)

## Implementation instructions

- `color` accepts eight presets on a button: `primary`, `secondary`, `success`, `danger`, `warning`, `info`, `light`, `dark`.
- The same `color` option applies to segmented controls and to steppers. They accept the same eight presets; the demo shows six of them there: `primary`, `secondary`, `success`, `danger`, `warning`, `info`.
- The three segments of each segmented control have an icon before their text: `home` for "Desktop" (selected at the start), `mobile` for "Mobile", and `cloud-upload` for "Cloud".
- The steppers also take `label`, `min`, `max`, and `step`; this demo sets `min: -500`, `max: 500`, `step: 100` with an initial value of `100`. The label is the name of the color ("Primary").
- The three groups are elements with the `mbsc-form-group` class, each with a title in an element with the `mbsc-form-group-title` class. Put the buttons in an element with the `mbsc-button-group` class: it gives them the margin that lines them up with the title.
- The options are `data-` attributes, `color` is `data-color`. Buttons: `<button mbsc-button data-color="primary">Primary</button>`.
- Segmented controls: a `<div mbsc-segmented-group data-color="primary">` with three segments in it, each in a `<label>` of its own: `<label>Desktop <input mbsc-segmented data-color="primary" type="radio" data-icon="home" name="group-primary" checked /></label>`. Set the color on the group and on each segment: the iOS theme takes it from the group, the Material and Windows themes from the segments. The segments of a control have the same `name`, another one for each control, and the native `checked` attribute marks the initially selected segment.
- Steppers: `<label><input mbsc-stepper data-label="Primary" data-color="primary" min="-500" step="100" max="500" value="100" /></label>`. `min`, `max`, `step`, and `value` are native attributes, without the prefix.
- Put the three form groups inside an element with the `mbsc-page` attribute (`<div mbsc-page>`): it gives them and their titles the look of the theme.
- No init call is needed, the attributes make the components. With the script file (`<script src="...">`) the markup is enough. With the npm package register each component once, otherwise the attributes do nothing: import `registerComponent` and the component classes, and call `registerComponent(Button)`, `registerComponent(Segmented)`, `registerComponent(SegmentedGroup)`, `registerComponent(Stepper)`, and `registerComponent(Page)`.

## What this demo shows

- This example demonstrates the available preset colors (primary, secondary, success, danger, warning, info, light, and dark) in three groups: "Button colors", "Segmented colors", and "Stepper colors".
- **Buttons** Shows each of the eight preset colors applied to a button that has the name of its color as its text.
- **Segmented controls** Applies six of the preset colors, all but light and dark, to segmented controls with text and icons: "Desktop", "Mobile", and "Cloud" in each.
- **Selection** Keeps the selected segment visually distinct in every color variant: in the Material and Windows themes it has the color, in the iOS theme it is white and the rest of the control has the color. "Desktop" is selected at the start.
- **Steppers** Demonstrates primary, secondary, success, danger, warning, and info color variants for steppers. The color is on the two buttons and on the border; each stepper starts at 100.
- **Consistent styling** Shows how preset colors provide consistent styling across buttons, segmented controls, and steppers.

## Best for

- **Action hierarchy** Distinguishing primary actions from secondary or lower-priority actions.
- **Outcome-based actions** Using success, danger, or warning colors for confirm, delete, and caution-related buttons.
- **Informational actions** Applying the info preset to actions that open help, details, or supporting information.
- **Contrasting controls** Using light and dark presets where controls need to stand out against different backgrounds.
- **Consistent control states** Carrying the same color meaning across buttons, segmented controls, and steppers.
