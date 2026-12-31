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
      $('#demo-custom-event-sort')
        .mobiscroll()
        .eventcalendar({
          // context,
          // drag,
          height: 270,
          view: {
            calendar: {
              type: 'week',
            },
          },
          data: [
            {
              start: dyndatetime('y,m,d-2'),
              title: 'Kate OFF (PROPOSED)',
              color: '#e7b300',
              allDay: true,
              accepted: false,
              order: 1,
            },
            {
              start: dyndatetime('y,m,d-2'),
              title: 'John OFF (APPROVED)',
              color: '#00ca10',
              allDay: true,
              accepted: true,
              order: 2,
            },
            {
              start: dyndatetime('y,m,d-2'),
              title: 'Mark OFF (PROPOSED)',
              color: '#e7b300',
              allDay: true,
              accepted: false,
              order: 1,
            },
            {
              start: dyndatetime('y,m,d-2'),
              title: 'Emma OFF (PROPOSED)',
              color: '#e7b300',
              allDay: true,
              accepted: false,
              order: 1,
            },
            {
              start: dyndatetime('y,m,d-1'),
              title: 'Mark OFF (APPROVED)',
              color: '#00ca10',
              allDay: true,
              accepted: true,
              order: 2,
            },
            {
              start: dyndatetime('y,m,d-1'),
              title: 'Carol OFF (PROPOSED)',
              color: '#e7b300',
              allDay: true,
              accepted: false,
              order: 1,
            },
            {
              start: dyndatetime('y,m,d'),
              title: 'Luke OFF (PROPOSED)',
              color: '#e7b300',
              allDay: true,
              accepted: false,
              order: 1,
            },
            {
              start: dyndatetime('y,m,d'),
              title: 'Carol OFF (APPROVED)',
              color: '#00ca10',
              allDay: true,
              accepted: true,
              order: 2,
            },
            {
              start: dyndatetime('y,m,d'),
              title: 'Kate OFF (APPROVED)',
              color: '#00ca10',
              allDay: true,
              accepted: true,
              order: 2,
            },
            {
              start: dyndatetime('y,m,d'),
              title: 'Dean OFF (PROPOSED)',
              color: '#e7b300',
              allDay: true,
              accepted: false,
              order: 1,
            },
            {
              start: dyndatetime('y,m,d'),
              title: 'Emma OFF (APPROVED)',
              color: '#00ca10',
              allDay: true,
              accepted: true,
              order: 2,
            },
            {
              start: dyndatetime('y,m,d'),
              title: 'Jason OFF (APPROVED)',
              color: '#00ca10',
              allDay: true,
              accepted: true,
              order: 2,
            },
            {
              start: dyndatetime('y,m,d+1'),
              title: 'Jason OFF (APPROVED)',
              color: '#00ca10',
              allDay: true,
              accepted: true,
              order: 2,
            },
            {
              start: dyndatetime('y,m,d+2'),
              title: 'Ryan OFF (PROPOSED)',
              color: '#e7b300',
              allDay: true,
              accepted: false,
              order: 1,
            },
            {
              start: dyndatetime('y,m,d+2'),
              title: 'John OFF (APPROVED)',
              color: '#00ca10',
              allDay: true,
              accepted: true,
              order: 2,
            },
            {
              start: dyndatetime('y,m,d+2'),
              title: 'Dean OFF (PROPOSED)',
              color: '#e7b300',
              allDay: true,
              accepted: false,
              order: 1,
            },
          ],
        });
    });
  },
  // eslint-disable-next-line es5/no-template-literals
  markup: `
<div id="demo-custom-event-sort"></div>
  `,
  // eslint-disable-next-line es5/no-template-literals
  css: `
  /*<hidden>*/
  .demo-custom-event-sort {
      height: 270px;
  }
  /*</hidden>*/
  `,
};
