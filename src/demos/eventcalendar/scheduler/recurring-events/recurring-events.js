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
      $('#demo-recurring-events')
        .mobiscroll()
        .eventcalendar({
          // context,
          // drag,
          view: {
            scheduler: { type: 'week' },
          },
          data: [
            {
              recurring: {
                repeat: 'daily', // Possible values: 'daily', 'weekly', 'monthly', 'yearly'
                from: dyndatetime('y,m-1,1'), // The start date of the occurrences
                until: dyndatetime('y,m+1,20'), // The end date of the occurrences
              },
              recurringException: [dyndatetime('y,m,d-1'), new Date(dyndatetime('y,m,d+1'))], // Can contain string or date object
              recurringExceptionRule: {
                repeat: 'monthly',
                day: 1,
              },
              title: 'Holiday',
              allDay: true,
              color: 'green',
            },
            {
              recurring: {
                repeat: 'weekly',
                weekDays: 'SA', // Comma separated list of the week days, possible values: 'SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'
                interval: 2, // The time interval for the rule (every 2 weeks in this example)
              },
              title: 'Shopping day',
              color: 'orange',
            },
            {
              recurring: {
                repeat: 'monthly',
                day: 15,
                count: 12, // The number of occurrences
              },
              title: 'Pay day',
              color: 'red',
            },
            {
              recurring: {
                repeat: 'yearly',
                day: 1,
                month: 1,
              },
              title: "New Year's Day",
              color: 'blue',
            },
          ],
        });
    });
  },
  // eslint-disable-next-line es5/no-template-literals
  markup: `
<div id="demo-recurring-events"></div>
  `,
};
