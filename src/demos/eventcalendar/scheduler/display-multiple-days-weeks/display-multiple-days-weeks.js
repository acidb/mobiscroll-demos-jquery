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
      var inst = $('#demo-display-multiple-days-weeks-months')
        .mobiscroll()
        .eventcalendar({
          // context,
          // drag,
          view: {
            scheduler: {
              type: 'week',
              size: 2,
            },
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
<div id="demo-display-multiple-days-weeks-months"></div>
  `,
};
