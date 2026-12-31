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
      var lastRequest = 0;
      var lastSearch = 0;
      var timer;

      var list = $('#demo-search-results')
        .mobiscroll()
        .eventcalendar({
          view: {
            agenda: { type: 'year', size: 5 },
          },
          refDate: new Date(),
          showControls: false,
          onEventClick: function (args) {
            calendar.navigateToEvent(args.event);
            calendar.setSelectedEvents([args.event]);
            popup.close();
          },
        })
        .mobiscroll('getInst');

      var calendar = $('#demo-search-events')
        .mobiscroll()
        .eventcalendar({
          clickToCreate: false,
          dragToCreate: false,
          dragToMove: false,
          dragToResize: false,
          selectMultipleEvents: true,
          view: {
            calendar: { labels: true },
          },
          renderHeader: function () {
            return (
              '<div mbsc-calendar-nav></div>' +
              '<div class="mds-search-bar mbsc-flex-1-0">' +
              '<label>' +
              '<input id="demo-search-input" mbsc-input autocomplete="off" data-start-icon="material-search" data-input-style="box" placeholder="Search events" />' +
              '</label>' +
              '</div>' +
              '<button mbsc-calendar-prev></button>' +
              '<button mbsc-calendar-today></button>' +
              '<button mbsc-calendar-next></button>'
            );
          },
          onPageLoading: function (args) {
            var request = ++lastRequest;
            var start = mobiscroll.formatDate('YYYY-MM-DD', args.viewStart);
            var end = mobiscroll.formatDate('YYYY-MM-DD', args.viewEnd);

            $.getJSON('https://node.mobiscroll.com/trial/searchevents/?start=' + start + '&end=' + end, function (data) {
              // Skip outdated answers: only the last request counts
              if (request !== lastRequest) {
                return;
              }

              calendar.setEvents(data);
            });
          },
        })
        .mobiscroll('getInst');

      var $searchInput = $('#demo-search-input');

      var popup = $('#demo-search-popup')
        .mobiscroll()
        .popup({
          anchor: $searchInput[0],
          contentPadding: false,
          display: 'anchored',
          focusElm: $searchInput[0],
          focusOnClose: false,
          focusOnOpen: false,
          maxHeight: 500,
          scrollLock: false,
          showArrow: false,
          showOverlay: false,
          width: 400,
        })
        .mobiscroll('getInst');

      $searchInput.on('input', function (ev) {
        var searchText = ev.target.value;
        var search = ++lastSearch;
        clearTimeout(timer);
        timer = setTimeout(function () {
          if (searchText.length > 0) {
            $.getJSON('https://node.mobiscroll.com/trial/searchevents/?text=' + searchText, function (data) {
              // Skip outdated results: only the last search counts
              if (search !== lastSearch) {
                return;
              }

              list.setEvents(data);
              popup.open();
            });
          } else {
            popup.close();
          }
        }, 200);
      });

      $searchInput.on('focus', function (ev) {
        if (ev.target.value.length > 0) {
          popup.open();
        }
      });
    });
  },
  // eslint-disable-next-line es5/no-template-literals
  markup: `
<div id="demo-search-events"></div>
<div id="demo-search-popup">
  <div>
    <div id="demo-search-results" class="mds-search-results"></div>
  </div>
</div>
  `,
  // eslint-disable-next-line es5/no-template-literals
  css: `
.mds-search-bar .mbsc-textfield-wrapper {
  max-width: 400px;
  margin: 8px auto;
}

.mds-search-bar .mbsc-textfield.mbsc-ios-dark {
  background: #313131;
}

.mds-search-results .mbsc-calendar-wrapper {
  margin-top: -1px;
}
  `,
};
