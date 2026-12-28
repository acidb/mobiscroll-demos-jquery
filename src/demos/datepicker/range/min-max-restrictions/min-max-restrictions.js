import * as mobiscroll from '@mobiscroll/jquery';
import $ from 'jquery';
import { dyndatetime } from '../../../../dyndatetime';

export default {
  // eslint-disable-next-line es5/no-shorthand-properties
  init() {
    mobiscroll.setOptions({
      // locale,
      // theme
    });

    $(function () {
      $('#demo-date')
        .mobiscroll()
        .datepicker({
          controls: ['calendar'],
          select: 'range',
          display: 'inline',
          min: dyndatetime('y,m,d-2'),
          max: dyndatetime('y,m,d+14'),
        });

      $('#demo-datetime')
        .mobiscroll()
        .datepicker({
          controls: ['calendar', 'time'],
          select: 'range',
          display: 'inline',
          min: dyndatetime('y,m,d-2,12'),
          max: dyndatetime('y,m,d+14,12'),
        });
    });
  },
  // eslint-disable-next-line es5/no-template-literals
  markup: `
<div id="demo-date"></div>
<div id="demo-datetime"></div>
  `,
};
