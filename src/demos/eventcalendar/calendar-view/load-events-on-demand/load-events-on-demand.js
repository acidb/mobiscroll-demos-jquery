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
            calendar: {
              labels: true,
            },
          },
          onPageLoading: function (event, inst) {
            var request = ++lastRequest;
            var year = event.month.getFullYear();
            var month = event.month.getMonth();

            $.getJSON('https://node.mobiscroll.com/trial/monthlyevents/?year=' + year + '&month=' + month + '&vers=5', function (data) {
              // Skip outdated answers: only the last request counts
              if (request !== lastRequest) {
                return;
              }

              inst.setEvents(data);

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
