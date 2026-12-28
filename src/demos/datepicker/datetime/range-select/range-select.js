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
      $('#demo-range-selection')
        .mobiscroll()
        .datepicker({
          controls: ['datetime'],
          select: 'range',
          display: 'inline',
          showRangeLabels: true,
          rangeStartLabel: 'Outbound',
          rangeEndLabel: 'Return',
          minRange: 3 * 24 * 60 * 60 * 1000,
          maxRange: 10 * 24 * 60 * 60 * 1000,
        });
    });
  },
  // eslint-disable-next-line es5/no-template-literals
  markup: `
<div id="demo-range-selection"></div>
  `,
};
