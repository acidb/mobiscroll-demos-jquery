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
      $('#demo')
        .mobiscroll()
        .datepicker({
          controls: ['calendar'],
          select: 'range',
          display: 'inline',
          invalid: [
            dyndatetime('y,m,d-2'),
            dyndatetime('y,m,d+2'),
            {
              recurring: {
                repeat: 'weekly',
                weekDays: 'SA,SU',
              },
            },
            {
              recurring: {
                repeat: 'yearly',
                day: 24,
                month: 12,
              },
            },
            {
              recurring: {
                repeat: 'yearly',
                day: 31,
                month: 12,
              },
            },
            {
              recurring: {
                repeat: 'monthly',
                day: 1,
              },
            },
            {
              recurring: {
                repeat: 'monthly',
                day: -1,
              },
            },
            {
              start: dyndatetime('y,m,d-12'),
              end: dyndatetime('y,m,d-6'),
            },
            {
              start: dyndatetime('y,m,d+6'),
              end: dyndatetime('y,m,d+12'),
            },
          ],
        });
    });
  },
  // eslint-disable-next-line es5/no-template-literals
  markup: `
<div id="demo"></div>
  `,
};
