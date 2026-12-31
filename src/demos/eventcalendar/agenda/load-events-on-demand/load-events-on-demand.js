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

      $('#demo-on-demand-api')
        .mobiscroll()
        .eventcalendar({
          // context,
          view: {
            agenda: { type: 'month' },
          },
          onPageLoading: function (event, inst) {
            var request = ++lastRequest;
            var year = event.firstDay.getFullYear();
            var month = event.firstDay.getMonth();

            $.getJSON('https://node.mobiscroll.com/trial/monthlyevents/?year=' + year + '&month=' + month + '&vers=5', function (events) {
              // Skip outdated answers: only the last request counts
              if (request !== lastRequest) {
                return;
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
<div id="demo-on-demand-api"></div>
  `,
  // eslint-disable-next-line es5/no-template-literals
  css: `
/*<hidden>*/

.demo-load-events-on-demand {
    height: 100%;
}

/*</hidden>*/
  `,
};
