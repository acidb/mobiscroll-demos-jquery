To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-jquery?tab=readme-ov-file#mobiscroll-jquery-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/jquery/forms/mobile#).

## Demo description

Easily create single column layouts and render mobile forms using the various form elements like [buttons](https://demo.mobiscroll.com/jquery/forms/buttons#),
[inputs](https://demo.mobiscroll.com/jquery/forms/inputs-text-areas-date-fields#), [radio buttons](https://demo.mobiscroll.com/jquery/forms/radio-button#) and more.

Use the [global options](https://mobiscroll.com/docs/jquery/core-concepts/global-options) for setting the theme, localization options and everything that should be consistent across your app.

- **Building for larger screens?** [See how to make forms for tablets & desktops →](https://demo.mobiscroll.com/jquery/forms/desktop#)

## Related demos

- [See how to make forms for tablets & desktops →](https://demo.mobiscroll.com/jquery/forms/desktop#)

## Implementation instructions

- The single-column layout needs no grid classes: the input fields are stacked directly inside an element with the `mbsc-form-group` class and take the full width by default, which is what makes the layout mobile-friendly without any breakpoint-specific markup.
- Related fields are grouped into separate `mbsc-form-group` elements, each with an `mbsc-form-group-title` (a plain `<div>`) labeling the section: "User Data" and "Phone Number" as two adjacent groups.
- "User Data" has the fields "First name", "Last name", "User name", "Company", and "Email", with the placeholders "First Name", "Last Name", "User Name", "Company Name", and "Email Address". "Phone Number" has "Home", "Business", and "Fax", with the same words as placeholders. All are plain text fields.
- `label` sets each field's title text; `placeholder` sets the empty-state hint text shown inside the input.
- The checkbox comes after the two groups, outside of them. Its `label` is the title "Deduct Product/Consumable From Store", and its `description` the explanatory text below the title, "Remove the Product/Consumable from your store by work order product". Both are options of the checkbox, no elements of their own.
- Each field is a native input in a `<label>` of its own, with its options as `data-` attributes: `<label><input mbsc-input data-label="First name" type="text" placeholder="First Name" /></label>`, and the checkbox `<label><input mbsc-checkbox data-label="..." data-description="..." type="checkbox" checked /></label>`. The native `checked` attribute checks it at the start. Put everything into an element with the `mbsc-page` attribute, and in it into one more `div` (`<div mbsc-page><div>...</div></div>`): the page element gives the groups and their titles the look of the theme. Keep the inner `div`: the `<label>` of the checkbox must not be a direct child of the page element.
- No init call is needed, the attributes make the components. With the script file (`<script src="...">`) the markup is enough. With the npm package register each component once, otherwise the attributes do nothing: import `registerComponent` and the component classes, and call `registerComponent(Input)`, `registerComponent(Checkbox)`, and `registerComponent(Page)`.
- The five fields of "User Data" are also the single-column form of the [desktop demo](https://demo.mobiscroll.com/jquery/forms/desktop#), there in one centered grid column that limits their width. The other form of that demo uses the `mbsc-col-*` grid classes to put several fields into a row on wider screens.

## What this demo shows

- Shows a clean, single-column form designed for touch-friendly data entry on mobile devices.
- **Form sections** Related fields are organized into separate "User Data" and "Phone Number" sections.
- **Text inputs** Fields collect a first name, last name, user name, company, email address, and three phone numbers ("Home", "Business", "Fax").
- **Placeholder text** Descriptive placeholders indicate the expected value for each field.
- **Checkbox** A checkbox is paired with additional explanatory text. It stands below the two sections and is checked at the start.
- **Combined controls** Text inputs and a checkbox are presented together in one consistent mobile form.

## Best for

- **Account registration** Collecting identity, username, company, and contact details during mobile sign-up.
- **User profiles** Creating or editing personal and business contact information from a phone.
- **Customer onboarding** Gathering user and phone details in a clear mobile form, one field below the other.
- **Contact management** Adding or updating records that include email addresses and multiple phone numbers.
- **Forms with acknowledgments** Combining contact fields with a checkbox and supporting explanatory text.
