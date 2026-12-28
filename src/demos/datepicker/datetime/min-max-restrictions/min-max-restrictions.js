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
          controls: ['date'],
          display: 'inline',
          min: dyndatetime('y,m,d-2'),
          max: dyndatetime('y,m,d+14'),
        });

      $('#demo-time')
        .mobiscroll()
        .datepicker({
          controls: ['time'],
          display: 'inline',
          min: '10:30',
          max: '19:30',
        });

      $('#demo-timegrid')
        .mobiscroll()
        .datepicker({
          controls: ['timegrid'],
          display: 'inline',
          min: '10:30',
          max: '19:30',
        });

      $('#demo-datetime')
        .mobiscroll()
        .datepicker({
          controls: ['datetime'],
          display: 'inline',
          min: dyndatetime('y,m,d-2,12'),
          max: dyndatetime('y,m,d+14,12'),
        });
    });
  },
  // eslint-disable-next-line es5/no-template-literals
  markup: `
<div id="demo-date"></div>
<div id="demo-time"></div>
<div id="demo-timegrid"></div>
<div id="demo-datetime"></div>
  `,
};
