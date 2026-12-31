To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-jquery?tab=readme-ov-file#mobiscroll-jquery-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/jquery/forms/input-label-types#).

## Demo description

The three input styles: `underline`, `box` and `outline` can be combined with three label styles: `stacked`, `inline` or `floating`. Compare the nine combinations to find what's right for you.

## Implementation instructions

- `inputStyle` accepts `underline`, `box`, or `outline`; `labelStyle` accepts `stacked`, `inline`, or `floating`. Both options apply uniformly to text inputs, text areas, and dropdowns (and to a file upload, which is just an input with `type="file"`) and can be combined freely. Without them, the theme decides.
- `startIcon` and `endIcon` place an icon inside the field, before or after the value: `user4`, `material-email`, `lock2`, `bubble` (the text area), and `plus` with `close` (the select). The field without a label has the name `empty` as its start icon. There is no icon with this name, so the place of the icon stays blank. With stacked and floating labels, the text is then in line with the other fields that have a start icon.
- `error` (boolean) applies error styling to a field; `errorMessage` adds explanatory text shown below it, only while `error` is `true`.
- `passwordToggle` (boolean), combined with `type="password"`, adds a show/hide toggle control to a password field.
- The label is the text in the `<label>` element around the field. Omitting it renders the field with no label, keeping only its `placeholder`.
- `<select mbsc-dropdown>` takes the same `data-input-style`, `data-label-style`, `data-start-icon`, and `data-end-icon` attributes as `<input mbsc-input>`; its options are plain `<option>` elements, the first one is "Select with icons".
- Markup of the fields, with the options as `data-` attributes and the native `type` and `placeholder` without the prefix: `<label>Name <input mbsc-input data-input-style="underline" data-label-style="stacked" data-start-icon="user4" type="text" placeholder="Input with label" /></label>`, the password: `<label>Password <input mbsc-input data-input-style="underline" data-label-style="stacked" data-start-icon="lock2" type="password" data-password-toggle="true" data-error="true" data-error-message="An error occurred" placeholder="With icons and error message" /></label>`, and the text area: `<label>About me <textarea mbsc-textarea data-input-style="underline" data-label-style="stacked" data-start-icon="bubble" placeholder="Textarea with left icon"></textarea></label>`.
- Put everything inside an element with the `mbsc-page` attribute (`<div mbsc-page>`): it gives the groups and their titles the look of the theme.
- Lay out the nine groups with the CSS classes of the grid: an `mbsc-grid` element holds three rows (`mbsc-row mbsc-justify-content-center`), one for each input style, and each row three columns (`mbsc-col-sm-12 mbsc-col-md-8 mbsc-col-xl-4`), one for each label style. In each column, an element with the `mbsc-form-group` class holds a title (`mbsc-form-group-title`) and the seven fields.

## What this demo shows

- This demo shows examples for different input and label styles: nine groups, one for each combination, such as "Underline inputs with stacked labels". On a screen of 1200 pixels or wider, three groups stand side by side: one row for each input style, one column for each label style. On a narrower one they stand below each other.
- **Input styles** Underline, box, and outline styling for form controls.
- **Label styles** Stacked, inline, and floating labels combined with each input style. A stacked label is above the value, an inline one before it. A floating label is in the place of the value while the field is empty, and moves up when the field gets the focus or a value; the placeholder shows only then.
- **Field types** Consistent styling across text inputs, text areas, select inputs, and file uploads. Each group has the same seven fields: "Name", "Email" (its placeholder is "With error styling"), "Password", a text field without a label (its placeholder is "Without label"), "About me" (a text area), a select ("Select with icons", then the car brands "Opel", "Renault", "Citroen", and "Lotus"), and "File upload" (its placeholder is "Select file...").
- **Field variations** Fields with icons, validation error styling ("Email" and "Password"; "Password" also with the message "An error occurred" and an eye icon that shows or hides the typed text), and no labels.

## Best for

- **Brand-aligned forms** Comparing input and label combinations when adapting forms to a product's visual style.
- **Mixed-field forms** Applying consistent styling across text inputs, text areas, selects, and file uploads.
- **Compact and spacious layouts** Evaluating inline, stacked, and floating labels for forms with different space constraints.
- **Validation states** Styling fields that need clear error feedback alongside their standard state.
- **Icon-supported inputs** Presenting fields that use icons to provide additional visual context.
