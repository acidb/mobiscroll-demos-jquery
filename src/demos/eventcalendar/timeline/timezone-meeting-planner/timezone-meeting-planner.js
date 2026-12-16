import * as mobiscroll from '@mobiscroll/jquery';
import dayjs from 'dayjs';
import timezone from 'dayjs/plugin/timezone';
import utc from 'dayjs/plugin/utc';
import $ from 'jquery';
import { dyndatetime } from '../../../../dyndatetime';

window.dayjs_plugin_utc = utc;
window.dayjs_plugin_timezone = timezone;

export default {
  // eslint-disable-next-line es5/no-shorthand-properties
  init() {
    dayjs.extend(window.dayjs_plugin_utc);
    dayjs.extend(window.dayjs_plugin_timezone);
    mobiscroll.dayjsTimezone.dayjs = dayjs;

    mobiscroll.setOptions({
      // locale,
      // theme
    });

    $(function () {
      var timeOffColor = '#ffbaba4d';
      var loadedStart;
      var offsets = {};

      var myResources = [
        {
          id: 1,
          name: 'Keila Delores',
          timezone: 'utc',
          city: 'UTC',
          img: 'https://img.mobiscroll.com/demos/f1.png',
          organizer: true,
        },
        {
          id: 2,
          name: 'Gene Cortez',
          timezone: 'America/Chicago',
          city: 'Chicago',
          img: 'https://img.mobiscroll.com/demos/m1.png',
        },
        {
          id: 3,
          name: 'Paula Bush',
          timezone: 'America/New_York',
          city: 'New York',
          img: 'https://img.mobiscroll.com/demos/f2.png',
        },
        {
          id: 4,
          name: 'Pete Nichols',
          timezone: 'Europe/London',
          city: 'London',
          img: 'https://img.mobiscroll.com/demos/m2.png',
        },
        {
          id: 5,
          name: 'Jean Pearson',
          timezone: 'Europe/Berlin',
          city: 'Berlin',
          img: 'https://img.mobiscroll.com/demos/m3.png',
        },
        {
          id: 6,
          name: 'Thelma Cain',
          timezone: 'Europe/Bucharest',
          city: 'Bucharest',
          img: 'https://img.mobiscroll.com/demos/f3.png',
        },
      ];

      var calendar = $('#demo-timezone-meeting-planner')
        .mobiscroll()
        .eventcalendar({
          cssClass: 'mds-meeting-planner',
          timezonePlugin: mobiscroll.dayjsTimezone,
          dataTimezone: 'utc',
          displayTimezone: 'utc',
          clickToCreate: true,
          dragToCreate: true,
          dragToMove: true,
          dragToResize: true,
          dragTimeStep: 60,
          view: {
            timeline: {
              type: 'week',
              timeLabelStep: 1440,
            },
          },
          data: [
            {
              start: dyndatetime('y,m,d,13'),
              end: dyndatetime('y,m,d,15'),
              title: 'General orientation',
              color: '#76c96a',
              resource: [1, 2, 3, 4, 5, 6],
            },
          ],
          resources: myResources,
          extendDefaultEvent: function () {
            return { color: '#76c96a', resource: [1, 2, 3, 4, 5, 6] };
          },
          onPageLoaded: function (args, inst) {
            var start = getUtcTime(args.firstDay);
            var end = getUtcTime(args.lastDay);

            // Update only when the displayed week changes, new options would trigger another page load
            if (start !== loadedStart) {
              loadedStart = start;
              inst.setOptions({ invalid: getTimeOff(myResources, start, end) });
            }
          },
          onEventCreated: function () {
            mobiscroll.toast({
              // context,
              message: 'Event created',
            });
          },
          onEventUpdated: function () {
            mobiscroll.toast({
              // context,
              message: 'Event updated',
            });
          },
          onEventCreateFailed: function (args) {
            createUpdateEvent(args.event, true);
          },
          onEventUpdateFailed: function (args) {
            createUpdateEvent(args.event);
          },
          renderTimelineEventContent: function (data) {
            var timezone = data.currentResource.timezone;

            return (
              '<div class="mds-meeting-planner-title">' +
              data.title +
              '</div>' +
              '<div class="mds-meeting-planner-time">' +
              getLocalTime(getUtcTime(data.startDate), timezone).format('hh:mm A') +
              ' - ' +
              getLocalTime(getUtcTime(data.endDate), timezone).format('hh:mm A') +
              '</div>'
            );
          },
          renderHeader: function () {
            return (
              '<div mbsc-calendar-nav></div>' +
              '<div class="mds-meeting-planner-header">' +
              '<div class="mds-meeting-planner-zone mds-meeting-planner-work">working hours</div>' +
              '<div class="mds-meeting-planner-zone mds-meeting-planner-flex">flex hours</div>' +
              '<div class="mds-meeting-planner-zone mds-meeting-planner-off">time off</div>' +
              '<div mbsc-calendar-prev></div>' +
              '<div mbsc-calendar-today></div>' +
              '<div mbsc-calendar-next></div>' +
              '</div>'
            );
          },
          renderResource: function (resource) {
            return (
              '<div class="mds-meeting-participant-cont">' +
              '<div class="mds-meeting-participant-name">' +
              resource.name +
              '</div>' +
              '<div>' +
              (resource.organizer ? '<span>Organizer </span>' : '') +
              '<span class="mds-meeting-participant-offset">' +
              resource.city +
              '</span></div>' +
              '<img class="mds-meeting-participant-avatar" src="' +
              resource.img +
              '"/>' +
              '</div>'
            );
          },
          // The cell background shows the working, flex and time off hours of the resource.
          // Painting them here is much faster than passing them in the colors option.
          renderCell: function (args) {
            var localTime = getLocalTime(getUtcTime(args.date), args.resource.timezone);

            return (
              '<div class="mds-meeting-planner-time-slot mbsc-flex mbsc-justify-content-center" style="background:' +
              getHourColor(localTime.hour()) +
              '"><div class="mds-meeting-planner-hour">' +
              localTime.format('h A') +
              '</div></div>'
            );
          },
        })
        .mobiscroll('getInst');

      function createUpdateEvent(event, isNew) {
        mobiscroll.confirm({
          // context,
          title: 'Are you sure you want to proceed?',
          message: "It looks like someone from the team won't be able to join the meeting.",
          okText: 'Yes',
          cancelText: 'No',
          callback: function (res) {
            if (res) {
              if (isNew) {
                calendar.addEvent(event);
              } else {
                calendar.updateEvent(event);
              }

              mobiscroll.toast({
                // context,
                message: isNew ? 'Event created' : 'Event updated',
              });
            }
          },
        });
      }

      // The calendar dates hold the wall-clock time of the display time zone, which is UTC
      function getUtcTime(date) {
        return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), date.getHours(), date.getMinutes());
      }

      // The time in the resource's time zone, with the offset applied in UTC mode.
      // A local date cannot hold the hour that the browser's own daylight saving change skips.
      // The offsets are cached, the time zone conversion is slow and the cells are rendered often.
      function getLocalTime(time, timezone) {
        var key = timezone + time;

        if (offsets[key] === undefined) {
          offsets[key] = dayjs(time).tz(timezone).utcOffset();
        }
        return dayjs.utc(time).add(offsets[key], 'minute');
      }

      function getHourColor(hour) {
        if (hour < 6 || hour >= 22) {
          return timeOffColor;
        }
        if (hour < 8 || hour >= 18) {
          return '#a5ceff4d'; // Flex hours
        }
        return '#f7f7bb4d'; // Working hours
      }

      // The time off hours of the displayed range, as invalids.
      // They use the same hour colors as the cells, so the time off cells always match the closed hours.
      function getTimeOff(resources, start, end) {
        var invalid = [];

        resources.forEach(function (resource) {
          var rangeStart = null;

          // Check every displayed hour in the resource's own time zone
          for (var time = start; time <= end; time += 3600000) {
            var isOff = time < end && getHourColor(getLocalTime(time, resource.timezone).hour()) === timeOffColor;

            if (isOff && rangeStart === null) {
              rangeStart = time;
            } else if (!isOff && rangeStart !== null) {
              invalid.push({ start: new Date(rangeStart), end: new Date(time), resource: resource.id });
              rangeStart = null;
            }
          }
        });
        return invalid;
      }
    });
  },
  // eslint-disable-next-line es5/no-template-literals
  markup: `
<div id="demo-timezone-meeting-planner"></div>
  `,
  // eslint-disable-next-line es5/no-template-literals
  css: `
/* The event content shows the times in the resource's time zone, so the original times are hidden */
.mds-meeting-planner .mbsc-schedule-event-range {
    display: none;
}

/* The iOS and Windows themes tint the event background with transparency, a solid base keeps the hour labels from showing through */
.mds-meeting-planner .mbsc-ios.mbsc-schedule-event-background,
.mds-meeting-planner .mbsc-windows.mbsc-schedule-event-background {
    background: var(--mbsc-eventcalendar-bg-color);
}

.mds-meeting-planner .mbsc-schedule-event-bar {
    z-index: 1;
}

.mds-meeting-planner-time {
    font-weight: normal;
    font-size: 10px;
    opacity: .7;
}

.mds-meeting-planner-title,
.mds-meeting-planner-time {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.mds-meeting-planner-header {
    display: flex;
    align-items: center;
    margin-left: auto;
}

.mds-meeting-planner-zone {
    font-size: 12px;
    padding: 3px 6px;
    margin: 0 5px;
    border-radius: 16px;
    color: #888;
}

.mds-meeting-planner-work {
    background: #f7f7bb4d;
}

.mds-meeting-planner-flex {
    background: #a5ceff4d;
}

.mds-meeting-planner-off {
    background: #ffbaba4d;
}

.mds-meeting-participant-cont {
    position: relative;
    padding-left: 50px;
    max-height: 40px;
    line-height: 20px;
}

.mds-meeting-participant-avatar {
    position: absolute;
    max-height: 40px;
    max-width: 40px;
    top: 18px;
    -webkit-transform: translate(-50%, -50%);
    transform: translate(-50%, -50%);
    left: 20px;
}

.mds-meeting-participant-name {
    font-size: 16px;
}

.mds-meeting-participant-offset {
    font-weight: normal;
    font-size: 12px;
    opacity: 0.6;
}

.mds-meeting-planner-time-slot {
  font-size: 12px;
  line-height: 50px;
  height: 100%;
  pointer-events: none;
}

.mds-meeting-planner-hour {
  opacity: 0.7;
}
  `,
};
