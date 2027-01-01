To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-jquery?tab=readme-ov-file#mobiscroll-jquery-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/jquery/agenda/sync-events-google-calendar#).

## Demo description

The event calendar comes with third party calendar integration support through the integration plugin. This needs to be added to the download package or installed separately from a dedicated NPM package.

It includes everything you need to authenticate your users, get their Google calendars and provides functions for CRUD operations. It takes care of loading the events and converts them to the required format so that they can be displayed on the Mobiscroll calendar separately or mixed with other calendars and events.

Customizing the interaction, event workflows, whether the events are read-only is up to you. This live demo only reads the events. To write changes back, use the `addEvent`, `updateEvent` and `deleteEvent` methods of the plugin.

> **Warning:** This example uses the **integration plugin** to connect to and load events from Google Calendar and it is not available in the trial. Give the live demo a try and see how it can be configured.

## Implementation instructions

- Install the `@mobiscroll/calendar-integration` package and import `googleCalendarSync` from it. Use `view: { agenda: { type: 'month' } }` with `exclusiveEndDates: true`.
- Call `googleCalendarSync.init({ apiKey: '<YOUR_GOOGLE_API_KEY>', clientId: '<YOUR_GOOGLE_CLIENT_ID>', onSignedIn: onSignedIn, onSignedOut: onSignedOut })` after the Eventcalendar and the popup were created.
- Maintain a `calendarIds` array for the currently enabled calendars. When a page is loading, store `viewStart` and `viewEnd` of the event argument as `startDate` and `endDate`, and debounce by 200ms. Then, if there is an ID in `calendarIds`, call `googleCalendarSync.getEvents(calendarIds, startDate, endDate)`. It returns a Promise with the events. Load the events in one function, also for the sign-in and the switches. Only the last request counts: give each request a number, and skip an answer, good or refused, when a newer request was sent after it. A skipped answer doesn't turn the loading off either.
- Do this in `onPageLoading`, and call `setEvents(events)` of the Eventcalendar instance when the events arrive.
- In `onSignedIn`: call `googleCalendarSync.getCalendars()` to get the user's calendar list, and sort it so that the calendar with `primary: true` is the first; initialise `calendarIds` with all calendar IDs (all enabled by default); call `googleCalendarSync.getEvents()` for the current view range. In `onSignedOut`: clear calendars, IDs, and events, turn the loading off, and close the popup. The answers of requests that still run don't count any more: raise the number of the requests here too. For `getCalendars()`, give each sign-in a number, raise it at the sign-out too, and skip an answer, good or refused, when the number has changed since the request.
- Build a custom header with `renderHeader`, which returns an HTML string. From left to right: a `div` with the `mbsc-calendar-nav` attribute, the loading spinner, a right-aligned block with three buttons (`mbsc-button`), and two buttons with `mbsc-calendar-prev` and `mbsc-calendar-next`. The three buttons are "Sync my Google calendars" (it calls `googleCalendarSync.signIn()`), "My Calendars" (it opens the popup with the calendar list), and "Today". "My Calendars" is hidden at the start: after the login, hide the first button and show the second, and the other way round after the logout.
- The "Today" button calls `navigate(new Date())` of the Eventcalendar instance.
- The right-aligned block of the header has the classes `mbsc-flex mbsc-flex-1-0 mbsc-justify-content-end`.
- Show the calendar list in a popup anchored to the "My Calendars" button: `display: 'anchored'`, `contentPadding: false`, `scrollLock: false`, `showOverlay: false`, `touchUi: false`, `width: 400`. It holds two groups (`mbsc-form-group-inset`): a title and one switch for each calendar, with its `summary` as the label, and a full-width sign-out button (`mbsc-button-block`), which calls `googleCalendarSync.signOut()`.
- Toggling a switch adds its ID to `calendarIds` or removes it, and re-fetches the events of all enabled calendars via `googleCalendarSync.getEvents()`. Do this also when no calendar is left on: with an empty array `getEvents()` asks nothing of Google and returns a Promise with no events, and the late answer of an earlier request is skipped.
- Create the popup on an element of the page, with the "My Calendars" button as `anchor`, and call `open()` and `close()` of its instance. The title is "My calendars", and the last button is "Sign out of my account". Write the calendars into the list as checkboxes with the `mbsc-switch` attribute, the calendar's ID as `value`, `data-label` and `checked`, and call `mobiscroll.enhance(element)` on the list, so that they become switches. Listen to their `change` event: `ev.target.checked` is the new value, `ev.target.value` the ID of the calendar.
- Show API errors with `mobiscroll.toast({ message: message })`. The message is in `resp.error` or in `resp.result.error.message`.
- When the user refuses the sign-in, the Promise of `signIn()` rejects with a string: that string is the message. The error can also be `undefined`: without a message show "An error occurred".
- The loading spinner is an empty `div`, styled in CSS: 32 x 32 px with `box-sizing: border-box`, `border: 4px solid #8c8c8c`, `border-bottom-color: transparent`, `border-radius: 50%`, and an `animation` that rotates it by 360 degrees in 1s, linear and infinite. It has `visibility: hidden`, and is `visible` only while events are loading. Hide it after an error too.

## What this demo shows

- Shows a monthly agenda view with events listed and grouped by date.
- **Header navigation** The month and year label in the top left opens date navigation. The previous and next arrows and the Today button on the right move between months and jump back to the current date.
- **Signed-out state** No events are loaded by default. The `Sync my Google calendars` button in the header prompts the user to sign in to Google Calendar.
- **Authentication flow** Clicking the Google sign-in button opens a popup window of the browser where the user can authenticate with their Google account.
- **Signed-in state** After sign-in, the header button changes to `My Calendars`. A round loading spinner turns next to the month and year while the events are loading.
- **Calendar list** The `My Calendars` popup opens at the button and shows a switch for each calendar, such as the user's personal calendar and country-specific holiday calendars. All of them are on after the sign-in. Turning a switch off removes the events of that calendar from the list, and turning it on brings them back.
- **Sign-out** The bottom of the popup includes a `Sign out of my account` button for disconnecting the Google Calendar account.
- **Agenda list** The area below the header lists events for the selected month. Events in the agenda are grouped by date.
- **Sticky day headers** As the agenda scrolls vertically, each day stays visible with a sticky date header while its events appear underneath.
- **Events** Events appear as agenda cards with a colored strip on the left and the event title next to it. Start and end times are stacked on the right side of timed events. All-day events show the all-day label on the right.
- **Event interaction** Hovering an event highlights it.
- **Event selection** Clicking an event selects and highlights it.
- **Errors** When the calendars or the events can't be loaded, a toast shows the error message.

## Best for

- **Personal calendars in an agenda** Building agenda views where users can browse events from their own Google Calendar.
- **Calendar visibility controls** Letting users toggle individual Google calendars on or off inside the same agenda view.
- **Read-only display** Listing the events of the connected calendars without a way to edit them: this demo only reads from Google Calendar.
