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
      var confirmOpen;
      var firstDay;
      var lastDay;
      var selectedEvent;
      var formatDate = mobiscroll.formatDate;

      function getSelectedEventTitles(events) {
        var eventTitles = [];
        for (var i = 0; i < events.length; ++i) {
          eventTitles.push(events[i].title);
        }
        return eventTitles;
      }

      function isSelected(event) {
        // The days of a repeating event have the same id
        return calendar.getSelectedEvents().some(function (e) {
          return e.id === event.id && +new Date(e.start) === +new Date(event.start);
        });
      }

      function deleteSelectedEvents() {
        var events = selectedEvent ? [selectedEvent] : calendar.getSelectedEvents();

        if (events.length === 0) {
          return;
        }

        confirmOpen = true;

        mobiscroll.confirm({
          //<hidden>
          // theme,//</hidden>
          // context,
          title: 'Are you sure you want to delete the following events?',
          message: getSelectedEventTitles(events).join(', '),
          okText: 'Delete',
          onClose: function (result) {
            if (result) {
              var eventsToDelete = [];
              var eventsToUpdate = [];

              for (var i = 0; i < events.length; ++i) {
                var event = events[i];
                if (event.recurring) {
                  var origEvent = event.original;
                  var exc = origEvent.recurringException || [];
                  exc.push(event.start);
                  origEvent.recurringException = exc;
                  eventsToUpdate.push(origEvent);
                } else {
                  eventsToDelete.push(event);
                }
              }
              calendar.updateEvent(eventsToUpdate);
              calendar.removeEvent(eventsToDelete);
              selectEvents([]);
              mobiscroll.toast({
                //<hidden>
                // theme,//</hidden>
                // context,
                message: 'Deleted',
              });
            }
            confirmOpen = false;
          },
        });
      }

      function updateSelectedEvents() {
        var events = selectedEvent ? [selectedEvent] : calendar.getSelectedEvents();
        var newEvents = [];
        var updatedEvents = [];

        if (events.length === 0) {
          return;
        }

        events.forEach(function (event) {
          var newEvent;
          var updatedEvent;
          if (event.recurring) {
            newEvent = Object.assign({}, event);
            newEvent.color = 'orange';
            newEvent.id += '_' + formatDate('YYYY-MM-DD', event.start);
            newEvent.recurring = undefined;
            newEvents.push(newEvent);
            updatedEvent = event.original;
            updatedEvent.recurringException = updatedEvent.recurringException || [];
            updatedEvent.recurringException.push(event.start);
            updatedEvents.push(updatedEvent);
          } else {
            updatedEvent = Object.assign({}, event);
            updatedEvent.color = 'orange';
            updatedEvents.push(updatedEvent);
          }
        });

        calendar.updateEvent(updatedEvents);
        calendar.addEvent(newEvents);
        selectEvents([]);

        mobiscroll.toast({
          //<hidden>
          // theme,//</hidden>
          // context,
          message: "All selected events' color changed to orange",
        });
      }

      function selectEvents(events) {
        var titles = getSelectedEventTitles(events);
        var list = $('<ul/>');
        var item;

        for (var i = 0; i < titles.length; ++i) {
          item = $('<li/>').text(titles[i]);
          list.append(item);
        }

        $('#selected-event-list').html(list);
        calendar.setSelectedEvents(events);
      }

      var calendar = $('#demo-multiple-event-selection')
        .mobiscroll()
        .eventcalendar({
          // drag,
          selectMultipleEvents: true,
          view: {
            timeline: {
              type: 'week',
            },
          },
          resources: [
            {
              id: 1,
              name: 'Ryan',
              color: '#fdf500',
            },
            {
              id: 2,
              name: 'Kate',
              color: '#ff4600',
            },
            {
              id: 3,
              name: 'John',
              color: '#ff0101',
            },
            {
              id: 4,
              name: 'Mark',
              color: '#239a21',
            },
            {
              id: 5,
              name: 'Sharon',
              color: '#8f1ed6',
            },
            {
              id: 6,
              name: 'Ashley',
              color: '#01adff',
            },
          ],
          onEventUpdate: function (args) {
            if (args.isDelete) {
              if (!confirmOpen) {
                deleteSelectedEvents();
              }
              return false;
            }
          },
          onEventDelete: function () {
            if (!confirmOpen) {
              deleteSelectedEvents();
            }
            return false;
          },
          onPageLoading: function (args) {
            firstDay = args.firstDay;
            lastDay = args.lastDay;
          },
          onEventRightClick: function (args) {
            args.domEvent.preventDefault();
            // The menu acts on the selected events, or on this event if it is not one of them
            selectedEvent = isSelected(args.event) ? undefined : args.event;
            menu.setOptions({
              anchor: args.domEvent.target,
            });
            setTimeout(function () {
              menu.open();
            });
          },
          onSelectedEventsChange: function (args) {
            selectEvents(args.events);
          },
        })
        .mobiscroll('getInst');

      var menu = $('#demo-context-menu')
        .mobiscroll()
        .select({
          // context,
          touchUi: false,
          display: 'anchored',
          buttons: [],
          inputElement: document.getElementById('context-menu-input'),
          onChange: function (args) {
            if (args.value === 'update') {
              updateSelectedEvents();
            } else if (args.value === 'delete') {
              deleteSelectedEvents();
            }
          },
          onClose: function () {
            // Clear selection
            menu.setVal();
            selectedEvent = undefined;
          },
        })
        .mobiscroll('getInst');

      $('#select-all-events').on('click', function () {
        selectEvents(calendar.getEvents(firstDay, lastDay));
        mobiscroll.toast({
          //<hidden>
          // theme,//</hidden>
          // context,
          message: 'All events selected from view',
        });
      });

      $('#reset-selection').on('click', function () {
        selectEvents([]);
        mobiscroll.toast({
          //<hidden>
          // theme,//</hidden>
          // context,
          message: 'Selection cleared',
        });
      });

      $('#update-selected').on('click', function () {
        updateSelectedEvents();
      });

      $('.md-bulk-operations').keydown(function (ev) {
        if (!confirmOpen && (ev.keyCode === 8 || ev.keyCode === 46)) {
          deleteSelectedEvents();
        }
      });

      $.getJSON('https://node.mobiscroll.com/trial/timeline-events/', function (events) {
        calendar.setEvents(events);
      });
    });
  },
  // eslint-disable-next-line es5/no-template-literals
  markup: `
<div mbsc-page class="md-bulk-operations">
    <div class="mbsc-grid mbsc-no-padding">
        <div class="mbsc-row">
            <div class="mbsc-col-sm-9 mbsc-push-sm-3">
                <div id="demo-multiple-event-selection" class="md-bulk-operations-border"></div>
                <input id="context-menu-input" type="hidden" />
                <select id="demo-context-menu">
                    <option value="update">Update</option>
                    <option value="delete">Delete</option>
                </select>
            </div>
            <div class="mbsc-col-sm-3 mbsc-pull-sm-9">
                <div class="mbsc-form-group">
                    <div class="mbsc-button-group-block">
                        <button id="select-all-events" mbsc-button>Select all from view</button>
                        <button id="reset-selection" mbsc-button>Reset selection</button>
                        <button id="update-selected" mbsc-button>Update selected</button>
                    </div>
                </div>
                <div class="mbsc-form-group-title">Currently selected</div>
                <div id="selected-event-list" class="mbsc-padding md-selected-event-list"></div>
            </div>
        </div>
    </div>
</div>
  `,
  // eslint-disable-next-line es5/no-template-literals
  css: `
.md-bulk-operations-border {
    border-left: 1px solid #ccc;
}

.md-selected-event-list {
    height: 500px;
    overflow: auto;
    padding-top: 0;
    padding-bottom: 0;
}

/*<hidden>*/

.md-bulk-operations,
.md-bulk-operations .mbsc-grid,
.md-bulk-operations .mbsc-row {
    height: 100%;
}

/*</hidden>*/
  `,
};
