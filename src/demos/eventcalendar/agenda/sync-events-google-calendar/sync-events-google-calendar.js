import { googleCalendarSync as googleSync } from '@mobiscroll/calendar-integration';
import * as m from '@mobiscroll/jquery';
import $ from 'jquery';

var mobiscroll = Object.assign({}, m);
mobiscroll.googleCalendarSync = googleSync;

export default {
  // eslint-disable-next-line es5/no-shorthand-properties
  init() {
    mobiscroll.setOptions({
      // locale,
      // theme
    });

    $(function () {
      var googleCalendarSync = mobiscroll.googleCalendarSync;
      var calendarIds = [];
      var lastRequest = 0;
      var lastSession = 0;
      var myEvents = [];
      var startDate;
      var endDate;
      var loader;
      var timer;

      function isLoading(loading) {
        loader = loader || $('#demo-sync-google-cal-loader');
        loader.css('visibility', loading ? 'visible' : 'hidden');
      }

      function toggleButtons(loggedIn) {
        if (loggedIn) {
          $btnSignIn.hide();
          $btnCalPopup.show();
        } else {
          $btnSignIn.show();
          $btnCalPopup.hide();
        }
      }

      function loadEvents() {
        var request = ++lastRequest;

        isLoading(true);
        googleCalendarSync
          .getEvents(calendarIds, startDate, endDate)
          .then(function (resp) {
            // Skip outdated answers: only the last request counts
            if (request !== lastRequest) {
              return;
            }

            myEvents = resp;
            inst.setEvents(myEvents);
            isLoading(false);
          })
          .catch(function (error) {
            if (request === lastRequest) {
              onError(error);
            }
          });
      }

      function toggleCalendar(checked, calendarId) {
        if (checked) {
          calendarIds.push(calendarId);
        } else {
          calendarIds = calendarIds.filter(function (id) {
            return id !== calendarId;
          });
        }
        loadEvents();
      }

      function onError(resp) {
        var error = resp && (resp.error || (resp.result && resp.result.error && resp.result.error.message));

        isLoading(false);
        mobiscroll.toast({
          //<hidden>
          // theme,//</hidden>
          // context,
          message: typeof resp === 'string' ? resp : error || 'An error occurred',
        });
      }

      function onSignedIn() {
        var session = ++lastSession;

        toggleButtons(true);
        calendarIds = [];
        googleCalendarSync
          .getCalendars()
          .then(function (calendars) {
            // Skip the answer after a log-out
            if (session !== lastSession) {
              return;
            }

            var calList = '';

            calendars.sort(function (c) {
              return c.primary ? -1 : 1;
            });

            calendars.forEach(function (c) {
              calList +=
                '<label>' +
                '<input mbsc-switch value="' +
                c.id +
                '" data-label="' +
                c.summary +
                '" type="checkbox" class="mds-google-cal-switch" checked />' +
                '</label>';

              calendarIds.push(c.id);
            });

            $calendarList.html(calList);
            mobiscroll.enhance($calendarList[0]);

            loadEvents();
          })
          .catch(function (error) {
            if (session === lastSession) {
              onError(error);
            }
          });
      }

      function onSignedOut() {
        // The answers of running requests are outdated too
        ++lastRequest;
        ++lastSession;
        isLoading(false);
        toggleButtons(false);
        calendarIds = [];
        myEvents = [];
        inst.setEvents([]);
        popup.close();
        $calendarList.empty();
      }

      var inst = $('#demo-sync-google-cal')
        .mobiscroll()
        .eventcalendar({
          // context,
          view: {
            agenda: { type: 'month' },
          },
          exclusiveEndDates: true,
          onPageLoading: function (args) {
            startDate = args.viewStart;
            endDate = args.viewEnd;
            clearTimeout(timer);
            timer = setTimeout(function () {
              if (calendarIds.length) {
                loadEvents();
              }
            }, 200);
          },
          renderHeader: function () {
            return (
              '<div mbsc-calendar-nav></div>' +
              '<div id="demo-sync-google-cal-loader" class="mds-loader"></div>' +
              '<div class="mbsc-flex mbsc-flex-1-0 mbsc-justify-content-end">' +
              '<button mbsc-button id="demo-sync-google-cal-sign-in">Sync my Google calendars</button>' +
              '<button mbsc-button id="demo-sync-google-cal-popup-btn" style="display:none">My Calendars</button>' +
              '<button mbsc-button id="demo-sync-google-cal-today">Today</button></div>' +
              '</div>' +
              '<button mbsc-calendar-prev></button>' +
              '<button mbsc-calendar-next></button>'
            );
          },
        })
        .mobiscroll('getInst');

      var $btnSignIn = $('#demo-sync-google-cal-sign-in');
      var $btnSignOut = $('#demo-sync-google-cal-sign-out');
      var $btnCalPopup = $('#demo-sync-google-cal-popup-btn');
      var $btnCalToday = $('#demo-sync-google-cal-today');
      var $calendarList = $('#demo-sync-google-cal-list');

      var popup = $('#demo-sync-google-cal-popup')
        .mobiscroll()
        .popup({
          anchor: $btnCalPopup[0],
          contentPadding: false,
          display: 'anchored',
          scrollLock: false,
          showOverlay: false,
          touchUi: false,
          width: 400,
        })
        .mobiscroll('getInst');

      $btnCalPopup.on('click', function () {
        popup.open();
      });

      $btnCalToday.on('click', function () {
        inst.navigate(new Date());
      });

      $btnSignIn.on('click', function () {
        if (!googleCalendarSync.isSignedIn()) {
          googleCalendarSync.signIn().catch(onError);
        }
      });

      $btnSignOut.on('click', function () {
        googleCalendarSync.signOut().catch(onError);
      });

      $calendarList.on('change', '.mds-google-cal-switch', function (ev) {
        toggleCalendar(ev.target.checked, ev.target.value);
      });

      // Init Google Client
      googleCalendarSync.init({
        apiKey: '<YOUR_GOOGLE_API_KEY>',
        clientId: '<YOUR_GOOGLE_CLIENT_ID>',
        onSignedIn: onSignedIn,
        onSignedOut: onSignedOut,
      });
    });
  },
  // eslint-disable-next-line es5/no-template-literals
  markup: `
<div id="demo-sync-google-cal"></div>
<div id="demo-sync-google-cal-popup">
  <div class="mbsc-form-group-inset">
    <div class="mbsc-form-group-title">My calendars</div>
    <div id="demo-sync-google-cal-list"></div>
  </div>
  <div class="mbsc-form-group-inset">
    <button mbsc-button id="demo-sync-google-cal-sign-out" class="mbsc-button-block">Sign out of my account</button>
  </div>
</div>
  `,
  // eslint-disable-next-line es5/no-template-literals
  css: `
.mds-loader {
  width: 32px;
  height: 32px;
  border: 4px solid #8c8c8c;
  border-bottom-color: transparent;
  border-radius: 50%;
  display: inline-block;
  box-sizing: border-box;
  animation: mds-loader-rotation 1s linear infinite;
  visibility: hidden;
}

@keyframes mds-loader-rotation {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
  `,
};
