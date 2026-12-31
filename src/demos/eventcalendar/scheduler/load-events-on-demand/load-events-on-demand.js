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
      var lastRequest = 0;

      $('#demo')
        .mobiscroll()
        .eventcalendar({
          // context,
          // drag,
          view: {
            scheduler: { type: 'day' },
          },
          onPageLoading: function (event, inst) {
            var request = ++lastRequest;
            var year = event.firstDay.getFullYear();
            var month = event.firstDay.getMonth();
            var day = event.firstDay.getDate();

            $.getJSON('https://node.mobiscroll.com/trial/weeklyevents/?year=' + year + '&month=' + month + '&day=' + day, function (data) {
              // Skip outdated answers: only the last request counts
              if (request !== lastRequest) {
                return;
              }

              var events = [];

              for (var i = 0; i < data.length; i++) {
                events.push({
                  start: data[i].start,
                  end: data[i].end || '',
                  allDay: data[i].allDay,
                  title: data[i].title,
                  color: data[i].color,
                });
              }

              inst.setEvents(events);

              mobiscroll.toast({
                //<hidden>
                // theme,//</hidden>
                // context,
                message: 'New events loaded',
              });
            });
          },
        });
    });
  },
  // eslint-disable-next-line es5/no-template-literals
  markup: `
<div id="demo"></div>
  `,
};
