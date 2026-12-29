To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-jquery?tab=readme-ov-file#mobiscroll-jquery-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/jquery/popup/showing-the-popover#).

## Demo description

Use the popup to render any content or form in a modal box that can be programmatically shown or hidden. For that the `open` and `close` methods can be used.

To check whether the popup is opened or not, use the `isVisible` method.

## Implementation instructions

- The popup is opened and closed with the `open()` and `close()` instance methods. Get the popup instance once with `.mobiscroll('getInst')`; `open()`/`close()` is called on it from the trigger/close buttons' click handlers.
- The content of the popup (image, heading, paragraph, Close button) is the markup inside the target container element (`<div id="demo-popup">`) that the popup is initialized on. Keep this element in a hidden container (`display: none`), so it is not on the page before the popup opens.
- `isVisible()` (a method on the popup instance) returns whether the popup is currently open, for cases where code needs to check state rather than react to the open and close events. The demo doesn't use it.
- `display: 'center'` renders the popup as a centered modal (used in this demo).
- Two more options that this demo doesn't set: `showOverlay: false` removes the dimmed backdrop that normally sits behind the popup, and `closeOnOverlayClick: false` prevents clicking outside the popup from dismissing it. The `Close` button and the Escape key still dismiss it then.
- `focusOnOpen: false`, which the demo doesn't set either, prevents the popup from getting the focus when it opens.

## What this demo shows

- This demo shows a popup which can be opened and closed with buttons.
- **Opening and closing** Buttons programmatically open and close the popup. A click outside the popup or the Escape key closes it too.
- **Modal layout** The popup appears as a centered modal with a custom layout and content.
- **Custom content** The popup contains a custom image or logo, a heading, and descriptive text.
- **Close action** A Close button dismisses the popup.
- **Visual separation** A modal overlay and shadow separate the popup from the underlying content.

## Best for

- **Welcome messages** Present introductory content when users enter a page or workflow.
- **Announcements** Display important updates or notices in a focused modal.
- **Confirmations** Ask users to acknowledge information or confirm an action.
- **Promotional content** Highlight a promotion with custom imagery and supporting text.
- **Custom modal interactions** Present focused content that users can dismiss before returning to the underlying page.
