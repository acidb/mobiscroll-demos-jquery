To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-jquery?tab=readme-ov-file#mobiscroll-jquery-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/jquery/forms/switch#).

## Demo description

Use the switch for turning options and setting fields on/off. Different color presets are available.

## Implementation instructions

- `label` sets the switch's title text.
- `description` sets secondary helper text shown under the label.
- `disabled` renders the switch non-interactive in either the on or off state.
- `color` applies a preset accent color to the track when the switch is on. The demo shows six: `primary`, `secondary`, `success`, `danger`, `warning`, and `info`; `light` and `dark` are available too.
- Set the initial on/off state with the native `checked` attribute of the `<input type="checkbox">`.
- Combine the native `disabled` and `checked` attributes to show a disabled-on switch.
- The demo doesn't read or change the state from code. To do it, use the `checked` property of the instance: `$(element).mobiscroll('getInst').checked` reads it, and setting it to `true` or `false` turns the switch on or off without a `change` event. To react to the user, listen to the `change` event of the input.
- Markup of a switch: an `<input type="checkbox">` with the `mbsc-switch` attribute in a `<label>` of its own, with `label`, `description` and `color` as `data-` attributes: `<label><input mbsc-switch type="checkbox" data-label="Switch On" data-description="This is description for Switch 2" checked /></label>`, disabled and on: `<label><input mbsc-switch type="checkbox" data-label="Disabled Switch On" checked disabled /></label>`, and with a color: `<label><input mbsc-switch type="checkbox" data-label="Primary" data-color="primary" checked /></label>`.
- Grouping switches under a shared `mbsc-form-group` with an `mbsc-form-group-title` (CSS classes; the titles are "Switch" and "Switch colors") is a layout convention for the demo, not a switch option — each switch instance is independently configured.
- Put the groups inside an element with the `mbsc-page` attribute (`<div mbsc-page>`): it gives the groups and their titles the look of the theme.

## What this demo shows

- This demo shows examples for the switch component, in two groups: "Switch", with "Switch Off", "Switch On", "Disabled Switch Off", and "Disabled Switch On" in this order, and "Switch colors".
- **Switch states** Switch controls displayed in both on ("Switch On") and off ("Switch Off") states. A click on the switch or on its text turns it on or off.
- **Labels and descriptions** Switches paired with titles, the first two also with descriptive text under the title: "This is description for Switch" and "This is description for Switch 2".
- **Disabled states** Disabled switches displayed in both on ("Disabled Switch On") and off ("Disabled Switch Off") states. They look faded and a click doesn't change them.
- **Color presets** Switches using the primary, secondary, success, danger, warning, and info color presets, one switch for each. All six are on at the start.

## Best for

- **Settings and preferences** Let users enable or disable configurable options.
- **Feature controls** Turn individual features or modes on and off.
- **Notification preferences** Manage binary choices for notification categories such as email, push, or reminders.
- **Privacy and permissions** Present clear on/off choices for consent, visibility, or access settings.
