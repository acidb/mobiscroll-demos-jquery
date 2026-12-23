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
      $('#demo-external-input')
        .mobiscroll()
        .datepicker({
          controls: ['calendar'],
          display: 'anchored',
        });

      $('#demo-one-input')
        .mobiscroll()
        .datepicker({
          controls: ['calendar'],
          display: 'anchored',
        });

      var inlinePicker = $('#demo-init-inline')
        .mobiscroll()
        .datepicker({
          controls: ['calendar'],
          display: 'inline',
          inlineStyle: 'outline',
        })
        .mobiscroll('getInst');

      $('.demo-picker-style').on('change', function (ev) {
        var pickerStyle = ev.target.value;
        // The form control instance of the input, not the datepicker initialized on it
        mobiscroll.getInst($('#demo-one-input')[0], true).setOptions({
          inputStyle: pickerStyle === 'standard' ? 'underline' : pickerStyle,
        });
        inlinePicker.setOptions({ inlineStyle: pickerStyle });
      });
    });
  },
  // eslint-disable-next-line es5/no-template-literals
  markup: `
<div class="mbsc-padding">
    <label>
        External input
        <input id="demo-external-input" placeholder="Please select..." />
    </label>
</div>
<div mbsc-segmented-group>
    <label>
        Standard
        <input mbsc-segmented type="radio" name="demo-picker-style" value="standard" class="demo-picker-style" />
    </label>
    <label>
        Outline
        <input mbsc-segmented type="radio" name="demo-picker-style" value="outline" class="demo-picker-style" checked />
    </label>
    <label>
        Box
        <input mbsc-segmented type="radio" name="demo-picker-style" value="box" class="demo-picker-style" />
    </label>
</div>
<div>
    <label>
        Calendar
        <input id="demo-one-input" mbsc-input data-input-style="outline" data-label-style="stacked" placeholder="Please select..." />
    </label>
    <div id="demo-init-inline"></div>
</div>
  `,
};
