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
      var draggedEventStart;
      var draggedEventEnd;
      var draggedEventResource;
      var availableSlotOnHover = null;
      var missingShiftColors = [];
      var crewsWithoutShift = {};
      var generatedDays = {};
      var firstDay;
      var lastDay;

      var resources = [
        { id: 'A', name: 'Crew A' },
        { id: 'B', name: 'Crew B' },
        { id: 'C', name: 'Crew C' },
      ];

      var shifts = {
        morning: { startHour: 6, endHour: 14, title: 'Morning Shift', color: '#4a8c4d' },
        afternoon: { startHour: 14, endHour: 22, title: 'Afternoon Shift', color: '#f87c6b' },
        night: { startHour: 22, endHour: 6, nextDay: true, title: 'Night Shift', color: '#8567AD' },
      };

      // Crews working the morning, afternoon and night shift, rotating every 3 days
      var crewRotations = [
        ['A', 'B', 'C'],
        ['C', 'A', 'B'],
        ['B', 'C', 'A'],
      ];

      function getShiftByHour(hour) {
        if (hour >= 6 && hour < 14) {
          return shifts.morning;
        }
        if (hour >= 14 && hour < 22) {
          return shifts.afternoon;
        }
        if (hour >= 22 || hour < 6) {
          return shifts.night;
        }
        return shifts.afternoon;
      }

      function calculateStart(start) {
        var d = new Date(start);
        var originalHour = d.getHours();
        var shift = getShiftByHour(originalHour);
        d.setHours(shift.startHour, 0, 0, 0);
        if (shift.startHour === 22 && originalHour < 6) {
          d.setDate(d.getDate() - 1);
        }
        return d;
      }

      function calculateEnd(start) {
        var d = new Date(start);
        var startHour = d.getHours();
        var shift = getShiftByHour(d.getHours());
        d.setHours(shift.endHour, 0, 0, 0);
        if (shift.nextDay && startHour === 22) {
          d.setDate(d.getDate() + 1);
        }
        return d;
      }

      function getTitle(startHours) {
        return getShiftByHour(startHours).title;
      }

      function getColor(startHours) {
        return getShiftByHour(startHours).color;
      }

      // Returns the midnight of the day column a time belongs to, since the columns run from 06:00 to 06:00
      function getShiftDay(date) {
        var day = new Date(date);
        if (day.getHours() < 6) {
          day.setDate(day.getDate() - 1);
        }
        day.setHours(0, 0, 0, 0);
        return day;
      }

      function getMidnight(date) {
        var day = new Date(date);
        day.setHours(0, 0, 0, 0);
        return day;
      }

      function generateShifts(day) {
        var dayNr = Math.floor(Date.UTC(day.getFullYear(), day.getMonth(), day.getDate()) / 864e5);
        var crews = crewRotations[Math.floor(dayNr / 3) % 3];
        return ['morning', 'afternoon', 'night'].map(function (key, i) {
          var start = new Date(day);
          start.setHours(shifts[key].startHour, 0, 0, 0);
          return { resource: crews[i], title: shifts[key].title, start: start, end: calculateEnd(start), color: shifts[key].color };
        });
      }

      // Generates the sample shifts for the visible days that were not visited before
      function loadShifts(inst) {
        var newShifts = [];
        for (var day = new Date(firstDay); day < lastDay; day.setDate(day.getDate() + 1)) {
          var key = day.toISOString();
          if (!generatedDays[key]) {
            generatedDays[key] = true;
            newShifts = newShifts.concat(generateShifts(day));
          }
        }
        if (newShifts.length) {
          inst.addEvent(newShifts);
        }
      }

      function updateColors(inst) {
        inst.setOptions({ colors: availableSlotOnHover ? missingShiftColors.concat([availableSlotOnHover]) : missingShiftColors });
      }

      // Collects the crews without a shift on the visible days and highlights their columns in red
      function updateMissingShifts(inst) {
        var covered = {};
        inst.getEvents(firstDay, lastDay).forEach(function (event) {
          covered[event.resource + getShiftDay(event.start).toISOString()] = true;
        });
        crewsWithoutShift = {};
        missingShiftColors = [];
        for (var day = new Date(firstDay); day < lastDay; day.setDate(day.getDate() + 1)) {
          for (var i = 0; i < resources.length; i++) {
            var key = resources[i].id + day.toISOString();
            if (!covered[key]) {
              var colorStart = new Date(day);
              colorStart.setHours(6, 0, 0, 0);
              var colorEnd = new Date(colorStart);
              colorEnd.setDate(colorEnd.getDate() + 1);
              crewsWithoutShift[key] = true;
              missingShiftColors.push({ start: colorStart, end: colorEnd, background: '#ffdbd280', resource: resources[i].id });
            }
          }
        }
        updateColors(inst);
      }

      function getAvailableSlots(inst, resourceId, dayStart) {
        var dayEnd = new Date(dayStart);
        dayEnd.setDate(dayEnd.getDate() + 1);
        dayEnd.setHours(6, 0, 0, 0);
        var dayEvents = inst.getEvents(dayStart, dayEnd);
        var slots = { morning: true, afternoon: true, night: true };
        dayEvents.forEach(function (e) {
          if (e.resource === resourceId) {
            slots.morning = slots.afternoon = slots.night = false;
          } else {
            var startHour = new Date(e.start).getHours();
            if (startHour === 6) {
              slots.morning = false;
            } else if (startHour === 14) {
              slots.afternoon = false;
            } else if (startHour === 22) {
              slots.night = false;
            }
          }
        });
        return slots;
      }

      $('#demo-24-hour-manufacturing-shift-rota-planning')
        .mobiscroll()
        .eventcalendar({
          cssClass: 'mds-24-hour-manufacturing-calendar',
          dragToMove: true,
          dragToCreate: false,
          clickToCreate: 'single',
          dragToResize: false,
          dragTimeStep: 480,
          dragTimeStepBase: 'viewStart',
          eventDelete: true,
          eventOverlap: false,
          extendDefaultEvent: function (args) {
            var start = new Date(args.start);
            var newStart = calculateStart(start);
            var newEnd = calculateEnd(start);
            var title = getTitle(newStart.getHours());
            var color = getColor(newStart.getHours());
            return {
              title: title,
              start: newStart,
              end: newEnd,
              color: color,
            };
          },
          onPageLoading: function (args, inst) {
            setTimeout(function () {
              firstDay = getMidnight(args.firstDay);
              lastDay = getMidnight(args.lastDay);
              loadShifts(inst);
              updateMissingShifts(inst);
            });
          },
          onCellHoverIn: function (args, inst) {
            var shift = getShiftByHour(new Date(args.date).getHours());
            var dayStart = getShiftDay(args.date);
            dayStart.setHours(6, 0, 0, 0);
            var availableSlots = getAvailableSlots(inst, args.resource.id, dayStart);
            var slotKey = Object.keys(availableSlots).find(function (key) {
              return availableSlots[key] && shifts[key].startHour === shift.startHour;
            });
            var slot = null;
            if (slotKey) {
              var startTime = new Date(dayStart);
              startTime.setHours(shifts[slotKey].startHour, 0, 0, 0);
              slot = {
                background: '#c1ffe180',
                cssClass: 'available-slot mbsc-font-icon mbsc-icon-plus',
                start: +startTime + 1,
                end: new Date(+startTime + 8 * 60 * 60 * 1000 - 1),
                resource: args.resource.id,
              };
            }
            if (slot || availableSlotOnHover) {
              availableSlotOnHover = slot;
              updateColors(inst);
            }
          },
          onCellHoverOut: function (args, inst) {
            if (availableSlotOnHover) {
              availableSlotOnHover = null;
              updateColors(inst);
            }
          },
          onEventCreate: function (args, inst) {
            var event = args.event;
            var dayStart = new Date(event.start);
            dayStart.setHours(6, 0, 0, 0);
            var dayEnd = new Date(dayStart);
            dayEnd.setDate(dayEnd.getDate() + 1);
            dayEnd.setHours(6, 0, 0, 0);
            var dayEvents = inst.getEvents(dayStart, dayEnd);
            var conflict = dayEvents.find(function (ev) {
              return ev.resource === event.resource || +new Date(ev.start) === +new Date(event.start);
            });
            if (conflict) {
              mobiscroll.toast({
                //<hidden>
                // theme,//</hidden>
                // context,
                message: 'Already assigned',
              });
              return false;
            }
            availableSlotOnHover = null;
          },
          onEventCreated: function (args, inst) {
            updateMissingShifts(inst);
          },
          onEventDelete: function (args) {
            mobiscroll.toast({
              //<hidden>
              // theme,//</hidden>
              // context,
              message: args.event.title + ' deleted',
            });
          },
          onEventDeleted: function (args, inst) {
            updateMissingShifts(inst);
          },
          onEventDragStart: function (args) {
            draggedEventStart = args.event.start;
            draggedEventEnd = args.event.end;
            draggedEventResource = args.event.resource;
          },
          onEventUpdateFailed: function () {
            mobiscroll.toast({
              //<hidden>
              // theme,//</hidden>
              // context,
              message: 'Already assigned',
            });
          },
          onEventUpdate: function (args, inst) {
            var event = args.event;
            var dayStart = new Date(event.start);
            dayStart.setHours(6, 0, 0, 0);
            var dragStartDay = new Date(draggedEventStart);
            dragStartDay.setHours(6, 0, 0, 0);
            if (+dayStart !== +dragStartDay) {
              return false;
            }

            var dayEvents = inst.getEvents(dayStart);
            var conflicts = dayEvents.filter(function (ev) {
              return ev.id !== event.id && (ev.resource === event.resource || +new Date(ev.start) === +new Date(event.start));
            });
            var evStart = new Date(event.start);
            event.title = getTitle(evStart.getHours());
            event.color = getColor(evStart.getHours());

            if (conflicts.length) {
              var shouldReturn = false;
              conflicts.forEach(function (sh, i) {
                if (sh.resource === event.resource) {
                  if (+event.start === +new Date(sh.start)) {
                    shouldReturn = true;
                  }
                  sh.resource = draggedEventResource;
                  conflicts[i] = sh;
                } else {
                  sh.start = draggedEventStart;
                  sh.end = draggedEventEnd;
                  var start = new Date(draggedEventStart);
                  sh.title = getTitle(start.getHours());
                  sh.color = getColor(start.getHours());
                  conflicts[i] = sh;
                }
              });
              if (shouldReturn) {
                return false;
              }
              inst.updateEvent([].concat(conflicts, [event]));
            } else {
              if (
                dayEvents.some(function (ev) {
                  return ev.id === event.id;
                })
              ) {
                inst.updateEvent([event]);
              }
            }

            draggedEventStart = null;
            draggedEventEnd = null;
            draggedEventResource = null;
          },
          onEventUpdated: function (args, inst) {
            updateMissingShifts(inst);
          },
          groupBy: 'date',
          resources: resources,
          renderResource: function (res, day) {
            var style = crewsWithoutShift[res.id + day.toISOString()]
              ? ' style="color: #53000080; background: #ffdbd280; margin: -0.5em; padding: 0.5em"'
              : '';
            return '<div' + style + '>' + res.name + '</div>';
          },
          view: {
            scheduler: {
              type: 'week',
              allDay: false,
              startTime: '06:00',
              endTime: '06:00+1',
              timeCellStep: 120,
              timeLabelStep: 120,
            },
          },
        });
    });
  },
  // eslint-disable-next-line es5/no-template-literals
  markup: `
<div id="demo-24-hour-manufacturing-shift-rota-planning"></div>
`,
  // eslint-disable-next-line es5/no-template-literals
  css: `
.mds-24-hour-manufacturing-calendar .mbsc-schedule-events {
  left: 0;
  right: 0;
}

.mds-24-hour-manufacturing-calendar .mbsc-schedule-time-wrapper {
  height: 2.5em;
}

.mds-24-hour-manufacturing-calendar .mbsc-schedule-item {
  height: 2.5em;
}

.mds-24-hour-manufacturing-calendar .mbsc-schedule-color.available-slot {
  z-index: auto;
}

.mds-24-hour-manufacturing-calendar .mbsc-schedule-color.available-slot .mbsc-schedule-color-text {
  position: absolute;
  z-index: 1;
  pointer-events: none;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 35px;
  height: 35px;
  border: none;
  border-radius: 50%;
  background: linear-gradient(135deg, #33333380, #00000080);
  box-sizing: border-box;
}

.mds-24-hour-manufacturing-calendar .mbsc-schedule-color.available-slot.mbsc-font-icon:before {
  position: absolute;
  z-index: 2;
  pointer-events: none;
  top: 50%;
  left: 50%;
  color: #e0fff0;
  font-size: 12px;
  opacity: 0.8;
  transform: translate(-50%, -50%);
}
  `,
};
