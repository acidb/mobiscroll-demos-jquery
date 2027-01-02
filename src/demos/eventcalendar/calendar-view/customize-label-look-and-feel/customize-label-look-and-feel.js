import * as mobiscroll from '@mobiscroll/jquery';
import $ from 'jquery';

export default {
  // eslint-disable-next-line es5/no-shorthand-properties
  init() {
    mobiscroll.setOptions({
      // locale,
      // theme
    });

    $(function () {
      var inst = $('#demo-mobile-month-view')
        .mobiscroll()
        .eventcalendar({
          // drag,
          view: {
            calendar: { labels: true },
          },
          renderCalendarEvent: function (data) {
            if (data.isMultiDay) {
              return (
                '<div class="mds-custom-label mds-custom-label-long" style="background:' +
                data.original.color +
                '">' +
                '<div class="mds-custom-label-title">' +
                data.original.title +
                '</div>' +
                '</div>'
              );
            } else {
              return (
                '<div class="mds-custom-label" style="background:' +
                data.original.color +
                '">' +
                '<div class="mds-custom-label-time">' +
                (data.start || '') +
                '</div>' +
                '<div class="mds-custom-label-title">' +
                data.original.title +
                '</div>' +
                '</div>'
              );
            }
          },
          onEventClick: function (args) {
            mobiscroll.toast({
              //<hidden>
              // theme,//</hidden>
              // context,
              message: args.event.title,
            });
          },
        })
        .mobiscroll('getInst');

      $.getJSON('https://node.mobiscroll.com/trial/events/?vers=5', function (events) {
        inst.setEvents(events);
      });
    });
  },
  // eslint-disable-next-line es5/no-template-literals
  markup: `
<div id="demo-mobile-month-view"></div>
  `,
  // eslint-disable-next-line es5/no-template-literals
  css: `
.mds-custom-label {
    display: flex;
    position: absolute;
    inset: 0;
    overflow: hidden;
    border-radius: 4px;
}

.mbsc-calendar-label-hover .mds-custom-label {
    opacity: 0.8;
}

.mds-custom-label-long {
    border: solid rgba(0, 0, 0, 0.55);
    border-width: 0 8px;
    font-weight: 600;
}

.mds-custom-label-time {
    padding: 0 4px;
    color: #fff;
    background: rgba(0, 0, 0, 0.55);
}

.mds-custom-label-title {
    flex: 1;
    padding: 0 5px;
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: 12px;
    color: #000;
    background: rgba(255, 255, 255, 0.55);
}

@media (max-width: 767px) {
    .mds-custom-label-time {
        font-size: 0;
    }
}
  `,
};
