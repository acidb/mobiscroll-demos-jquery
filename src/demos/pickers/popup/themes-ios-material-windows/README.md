To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-jquery?tab=readme-ov-file#mobiscroll-jquery-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/jquery/popup/themes-ios-material-windows#).

## Demo description

The look and feel of the popover can be deeply customized. There are four levels of customization:

- **Base themes:** Choose between **iOS**, **Material** and **Windows**.
- **Light or dark:** Every theme has a `light` and `dark` variant. Setting the `themeVariant` to `'auto'` will switch based on system settings.
- **Custom themes:** Use the [theme builder](https://mobiscroll.com/themebuilder) to customize the colors and make it match your brand.
- **Custom CSS:** If you need further customization, the sky is the limit with CSS overrides.

You can also see every example in another theme by changing the `theme` and `themeVariant` options.

## Implementation instructions

- Set `theme` to pick the base theme. The demo uses `'material'`. The other values are `'ios'`, `'windows'`, and `'auto'`, which chooses the theme based on the platform.
- Set `themeVariant` to pick the variant of the theme. The demo uses `'dark'`. The other values are `'light'` and `'auto'`, which follows the light or dark setting of the system.
- Set both in the options object of the popup.
- Put the content (the logo, the heading, and the text) into a hidden `<div>`, and create the popup from it: `$('#my-popup').mobiscroll().popup({ ... })`. Get the instance with `.mobiscroll('getInst')`.
- `display: 'anchored'` anchors the popup to the button instead of centering it. `anchor` supplies the DOM element it positions against.
- `anchor` is the DOM element of the button, not a jQuery object: `anchor: $('#my-button')[0]`.
- Call `popup.open()` on the instance in the click handler of the button. The popup closes by itself. `popup.close()` closes it from the code.
- `buttons: ['ok', 'cancel']` shows the two predefined buttons at the bottom of the popup.
- **Also possible, not in this demo: a custom theme.** Create it from a base theme, with the [theme builder](https://mobiscroll.com/themebuilder) or with the Sass function `mbsc-custom-theme`. A theme made with Sass has to be registered before you use it, with `mobiscroll.createCustomTheme('my-theme', 'material')`. Pass its name as `theme`. For a dark variant, create a second theme with the same name and `-dark` at the end (`'my-theme-dark'`), and `themeVariant` switches between the two.
- **Also possible, not in this demo: changing the theme later.** Call `popup.setOptions({ theme: 'ios', themeVariant: 'light' })` on the instance.
- **Also possible, not in this demo: one theme for all components.** Call `mobiscroll.setOptions({ theme: 'material', themeVariant: 'dark' })` once. It sets them for every component of the page that has no own theme.

## What this demo shows

- This demo shows a popup in the dark variant of the Material theme, opened with a button.
- **Theme** The popup uses the `Material` base theme on every platform. The theme is set on the popup only, the button on the page keeps its own.
- **Theme variant** The dark variant shows light text on a dark gray background.
- **Opening and closing** The `Open popup` button opens the popup. Its `Ok` and `Cancel` buttons, a click outside, and the Esc key close it.
- **Anchored layout** The popup appears next to the button, below it if there is enough space, with an arrow that points at the button.
- **Custom content** The popup contains a logo, the heading `Welcome to our website!`, and a line of text.
- **Button actions** The `Ok` and `Cancel` buttons are light blue texts at the bottom right.
- **Visual separation** A shadow separates the popup from the underlying content. On touch devices, a modal overlay darkens the page too.

## Best for

- **Theme comparison** Evaluating how the popup looks with the `iOS`, `Material`, and `Windows` base themes.
- **Light and dark mode previewing** Checking how a popup setup behaves across light and dark theme variants.
- **Branded popup experiences** Exploring how a base theme can be extended with theme builder, Sass, or custom CSS to match a product's visual style.
