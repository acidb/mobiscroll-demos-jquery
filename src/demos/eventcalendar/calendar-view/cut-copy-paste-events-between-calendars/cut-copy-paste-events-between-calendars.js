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
      var $container = $('#demo-copy-cut-paste-cont');
      var $firstContainer = $('#demo-copy-cut-paste-first-cont');
      var $secondContainer = $('#demo-copy-cut-paste-second-cont');
      var $dummy = $('#my-focus');
      var selectedEvents = [];
      var today = new Date();
      var toDate;
      var originDate;
      var firstToDate = today;
      var secondToDate = today;
      var activeInst;
      var originInst;
      var lastChange;
      var menuOpen;
      var action;
      var menuData = [
        { text: 'Copy', value: 'c' },
        { text: 'Cut', value: 'x' },
        { text: 'Paste', value: 'v' },
        { text: 'Delete', value: 'delete' },
      ];
      var disabledMenu = [
        { text: 'Copy', value: 'c', disabled: true },
        { text: 'Cut', value: 'x', disabled: true },
        { text: 'Paste', value: 'v' },
        { text: 'Delete', value: 'delete', disabled: true },
      ];
      var calendarSettings = {
        clickToCreate: true,
        dragToCreate: true,
        dragToMove: true,
        dragToResize: true,
        selectMultipleEvents: true,
        view: {
          calendar: {
            labels: 'all',
          },
        },
        onSelectedEventsChange: function (args, inst) {
          if (inst === secondInst) {
            secondInst.setSelectedEvents(args.events);
          } else {
            firstInst.setSelectedEvents(args.events);
          }
        },
        onPageLoading: function (args, inst) {
          if (inst === secondInst) {
            secondToDate = args.month;
          } else {
            firstToDate = args.month;
          }
          toDate = args.month;
        },
        onCellRightClick: function (args, inst) {
          if (!menuOpen) {
            args.domEvent.preventDefault();
            menu.setOptions({
              data: disabledMenu,
              anchor: args.domEvent.target,
            });
            setTimeout(function () {
              menu.open();
            });
            activeInst = inst;
          }
        },
        onEventRightClick: function (args, inst) {
          var isSelected = inst.getSelectedEvents().some(function (event) {
            return event.id === args.event.id;
          });
          if (!isSelected) {
            inst.setSelectedEvents([args.event]);
          }
          args.domEvent.preventDefault();
          menu.setOptions({
            data: menuData,
            anchor: args.domEvent.target,
          });
          setTimeout(function () {
            menu.open();
          });
          activeInst = inst;
          menuOpen = true;
        },
        onEventDelete: function (args, inst) {
          handleDeleted(getExisting(args.events, inst), inst);
        },
      };
      var firstInst = $('#demo-copy-cut-paste-first')
        .mobiscroll()
        .eventcalendar(
          $.extend(
            {
              data: [
                {
                  start: dyndatetime('y,m,2,9'),
                  end: dyndatetime('y,m,6,18'),
                  title: 'Business of Software Conference',
                  color: '#ff6d42',
                },
                {
                  start: dyndatetime('y,m,10,7'),
                  end: dyndatetime('y,m,10,8'),
                  title: 'Green box to post office',
                  color: '#6e7f29',
                },
                {
                  start: dyndatetime('y,m,15,9,30'),
                  end: dyndatetime('y,m,15,10,30'),
                  title: 'Product team mtg.',
                  color: '#f67944',
                },
                {
                  start: dyndatetime('y,m,23,11,0'),
                  end: dyndatetime('y,m,23,11,45'),
                  title: 'Stakeholder mtg.',
                  color: '#a144f6',
                },
                {
                  start: dyndatetime('y,m,28,13,0'),
                  end: dyndatetime('y,m,28,13,45'),
                  title: "Lunch @ Butcher's",
                  color: '#00aabb',
                },
              ],
            },
            calendarSettings,
          ),
        )
        .mobiscroll('getInst');
      var secondInst = $('#demo-copy-cut-paste-second')
        .mobiscroll()
        .eventcalendar(
          $.extend(
            {
              data: [
                {
                  start: dyndatetime('y,m,4,8,45'),
                  end: dyndatetime('y,m,4,10'),
                  title: 'Quick mtg. with Martin',
                  color: '#de3d83',
                },
                {
                  start: dyndatetime('y,m,8,15,0'),
                  end: dyndatetime('y,m,8,16,0'),
                  title: 'General orientation',
                  color: '#a71111',
                },
                {
                  start: dyndatetime('y,m,10,13'),
                  end: dyndatetime('y,m,14,21'),
                  title: 'Friends binge marathon',
                  color: '#7bde83',
                },
                {
                  start: dyndatetime('y,m,23,8'),
                  end: dyndatetime('y,m,27,9'),
                  title: 'Product team mtg.',
                  color: '#913aa7',
                },
              ],
            },
            calendarSettings,
          ),
        )
        .mobiscroll('getInst');
      var menu = $('#copy-cut-paste-menu')
        .mobiscroll()
        .select({
          // context,
          touchUi: false,
          display: 'anchored',
          focusTrap: false,
          buttons: [],
          data: menuData,
          inputElement: document.getElementById('copy-cut-paste-menu-input'),
          onChange: function (args) {
            detectAction(args.value);
          },
          onClose: function () {
            menuOpen = false;
            // Clear selection
            menu.setVal();
          },
        })
        .mobiscroll('getInst');

      function monthDiff(d1, d2) {
        return d2.getMonth() - d1.getMonth() + 12 * (d2.getFullYear() - d1.getFullYear());
      }

      // Undo the last delete or paste
      function undoEvents() {
        if (lastChange) {
          var nr = lastChange.pasted.length;
          lastChange.source.addEvent(lastChange.taken);
          lastChange.target.removeEvent(lastChange.pasted);
          lastChange = null;
          if (nr > 0) {
            mobiscroll.toast({
              //<hidden>
              // theme,//</hidden>
              // context,
              message: 'Event' + (nr === 1 ? '' : 's') + ' reverted',
            });
          }
        }
      }

      function offerUndo(message) {
        mobiscroll.snackbar({
          //<hidden>
          // theme,//</hidden>
          // context,
          button: {
            action: undoEvents,
            text: 'Undo',
          },
          duration: 3000,
          message: message,
        });
      }

      function handleDeleted(events, inst) {
        lastChange = { source: inst, taken: events, target: inst, pasted: [] };
        offerUndo('Event' + (events.length === 1 ? '' : 's') + ' deleted');
        $dummy.focus();
      }

      // The events that are still in the calendar
      function getExisting(events, inst) {
        return events.filter(function (event) {
          return inst.getEvents(event.start).some(function (ev) {
            return ev.id === event.id;
          });
        });
      }

      function pasteEvents() {
        var isCut = action === 'cut';
        // A cut event can only be pasted while it is still in its calendar
        var events = isCut ? getExisting(selectedEvents, originInst) : selectedEvents;
        var evLength = events.length;
        if (evLength > 0) {
          var message = 'Event' + (evLength === 1 ? '' : 's') + ' pasted';
          var pastedEvents = [];
          for (var i = 0; i < evLength; ++i) {
            var event = $.extend({}, events[i]);
            var startDate = new Date(event.start);
            var endDate = new Date(event.end);
            var diff = Math.abs(endDate - startDate);

            event.start = startDate.setMonth(startDate.getMonth() - monthDiff(toDate, originDate));
            event.end = new Date(startDate.getTime() + diff);

            delete event.id;
            activeInst.addEvent(event);
            pastedEvents.push(event);
          }
          lastChange = { source: originInst, taken: isCut ? events : [], target: activeInst, pasted: pastedEvents };
          if (isCut) {
            originInst.removeEvent(events);
            selectedEvents = [];
            offerUndo(message);
          } else {
            mobiscroll.toast({
              //<hidden>
              // theme,//</hidden>
              // context,
              message: message,
            });
          }
          $dummy.focus();
        }
      }

      function detectAction(key) {
        var selected = getExisting(activeInst.getSelectedEvents(), activeInst);
        switch (key) {
          case 'delete': // Delete
            if (selected.length > 0) {
              activeInst.removeEvent(selected);
              handleDeleted(selected, activeInst);
            }
            break;
          case 'c': // Copy
            if (selected.length > 0) {
              action = 'copy';
              selectedEvents = selected;
              originInst = activeInst;
              originDate = toDate;
              mobiscroll.toast({
                //<hidden>
                // theme,//</hidden>
                // context,
                message: 'Event' + (selected.length === 1 ? '' : 's') + ' copied',
              });
            }
            break;
          case 'x': // Cut
            if (selected.length > 0) {
              action = 'cut';
              lastChange = null;
              selectedEvents = selected;
              originInst = activeInst;
              originDate = toDate;
              mobiscroll.toast({
                //<hidden>
                // theme,//</hidden>
                // context,
                message: 'Event' + (selected.length === 1 ? '' : 's') + ' cut',
              });
            }
            break;
          case 'z': // Undo
            undoEvents();
            break;
          case 'v': // Paste
            pasteEvents();
            break;
        }
      }

      $('.md-header-toggle').change(function (ev) {
        if (ev.target.value === 'first') {
          $firstContainer.removeClass('md-hide-calendar');
          $secondContainer.addClass('md-hide-calendar');
          activeInst = firstInst;
          toDate = firstToDate;
          secondInst.setSelectedEvents([]);
        } else {
          $secondContainer.removeClass('md-hide-calendar');
          $firstContainer.addClass('md-hide-calendar');
          activeInst = secondInst;
          toDate = secondToDate;
          firstInst.setSelectedEvents([]);
        }
      });

      $container.on('keydown', function (ev) {
        if (ev.ctrlKey || ev.metaKey) {
          detectAction(ev.key);
        }
        if (ev.key === 'Delete') {
          detectAction('delete');
        }
      });

      $secondContainer.addClass('md-hide-calendar');
      activeInst = firstInst;
    });
  },
  // eslint-disable-next-line es5/no-template-literals
  markup: `
<div mbsc-page id="demo-copy-cut-paste-cont">
    <div class="mbsc-flex-col md-copy-cut-paste">
        <div class="mbsc-flex-none">
            <label>
                First calendar
                <input type="radio" mbsc-segmented name="header-toggle" class="md-header-toggle" value="first" checked />
            </label>
            <label>
                Second calendar
                <input type="radio" mbsc-segmented name="header-toggle" class="md-header-toggle" value="second" />
            </label>
        </div>
        <div class="mbsc-flex-col mbsc-flex-1-1">
            <div id="demo-copy-cut-paste-first-cont" class="mbsc-flex-1-1 md-copy-cut-paste-cont">
                <div id="demo-copy-cut-paste-first"></div>
            </div>
            <div id="demo-copy-cut-paste-second-cont" class="mbsc-flex-1-1 md-copy-cut-paste-cont">
                <div id="demo-copy-cut-paste-second"></div>
            </div>
            <input id="copy-cut-paste-menu" type="hidden" />
        </div>
    </div>
    <div id="my-focus" tabindex="-1"></div>
</div>
  `,
  // eslint-disable-next-line es5/no-template-literals
  css: `
/*<hidden>*/

.demo-copy-cut-paste,
.demo-copy-cut-paste .mbsc-page,
.md-copy-cut-paste,
.md-copy-cut-paste-cont,
.md-copy-cut-paste-cont+div {
    height: 100%;
}

/*</hidden>*/

.md-copy-cut-paste .mbsc-segmented {
    width: 300px;
    margin-left: auto;
    margin-right: auto;
}

.md-copy-cut-paste .md-hide-calendar {
    visibility: hidden;
    position: absolute;
    top: 0;
    left: 0;
    bottom: 0;
    right: 0;
}
  `,
};
