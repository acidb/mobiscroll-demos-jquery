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
      var $searchList = $('#demo-search-results');

      var myResources = [
        { id: 1, name: 'Resource 1', color: '#fdf500' },
        { id: 2, name: 'Resource 2', color: '#ff4600' },
        { id: 3, name: 'Resource 3', color: '#ff0101' },
        { id: 4, name: 'Resource 4', color: '#239a21' },
        { id: 5, name: 'Resource 5', color: '#8f1ed6' },
        { id: 6, name: 'Resource 6', color: '#01adff' },
      ];

      var list = $searchList
        .mobiscroll()
        .eventcalendar({
          view: {
            agenda: { type: 'year', size: 5 },
          },
          refDate: new Date(),
          resources: myResources,
          showControls: false,
          onEventClick: function (args) {
            calendar.navigateToEvent(args.event);
            calendar.setSelectedEvents([args.event]);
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
          resources: myResources,
          selectMultipleEvents: true,
          view: {
            timeline: { type: 'month', eventDisplay: 'fill' },
          },
          onPageLoading: function (args) {
            var request = ++lastRequest;
            var start = mobiscroll.formatDate('YYYY-MM-DD', args.viewStart);
            var end = mobiscroll.formatDate('YYYY-MM-DD', args.viewEnd);

            $.getJSON('https://node.mobiscroll.com/trial/searchevents-timeline/?start=' + start + '&end=' + end, function (data) {
              // Skip outdated answers: only the last request counts
              if (request !== lastRequest) {
                return;
              }

              calendar.setEvents(data);
            });
          },
        })
        .mobiscroll('getInst');

      $searchList.hide();

      $('#demo-search-input').on('input', function (ev) {
        var searchText = ev.target.value;
        var search = ++lastSearch;
        clearTimeout(timer);
        timer = setTimeout(function () {
          if (searchText.length > 0) {
            $.getJSON('https://node.mobiscroll.com/trial/searchevents-timeline/?text=' + searchText, function (data) {
              // Skip outdated results: only the last search counts
              if (search !== lastSearch) {
                return;
              }

              list.setEvents(data);
              $searchList.show();
            });
          } else {
            $searchList.hide();
          }
        }, 200);
      });
    });
  },
  // eslint-disable-next-line es5/no-template-literals
  markup: `
<div mbsc-page class="mds-full-height">
  <div class="mds-full-height mbsc-flex">
    <div class="mds-search-sidebar mbsc-flex-col mbsc-flex-none">
      <label>
        <input id="demo-search-input" mbsc-input autocomplete="off" data-start-icon="material-search" data-input-style="outline" placeholder="Search events"></input>
      </label>
      <div id="demo-search-results"></div>
    </div>
    <div class="mds-search-calendar mbsc-flex-1-1">
      <div id="demo-search-events"></div>
    </div>
  </div>
</div>
  `,
  // eslint-disable-next-line es5/no-template-literals
  css: `
.mds-full-height {
  height: 100%;
}

.mds-search-calendar {
  border-left: 1px solid #ccc;
  overflow: hidden;
}

.mds-search-sidebar {
  width: 350px;
}

.mds-search-sidebar .mbsc-textfield-wrapper.mbsc-ios {
  margin-top: 27px;
  margin-bottom: 26px;
}

.mds-search-sidebar .mbsc-textfield-wrapper.mbsc-material {
  margin-top: 26px;
  margin-bottom: 26px;
}

.mds-search-sidebar .mbsc-textfield-wrapper.mbsc-windows {
  margin-top: 35px;
  margin-bottom: 35px;
}

@media (min-width: 1135px) {
  .mds-search-sidebar .mbsc-textfield-wrapper.mbsc-windows {
    margin-top: 40px;
    margin-bottom: 40px;
  }
}
  `,
};
