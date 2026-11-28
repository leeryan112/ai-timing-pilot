// 自訂頁面外掛（本研究自寫）：把畫面與結束時機完全交給 setup 函式控制。
// 用法：{type: jsPsychCustomPage, setup: (el, finish) => { ...; finish({資料}) }}
var jsPsychCustomPage = (function (jspsych) {
  'use strict';
  const info = {
    name: 'custom-page',
    version: '1.0.0',
    parameters: {
      setup: {type: jspsych.ParameterType.FUNCTION, default: undefined},
    },
    data: {},
  };
  class CustomPagePlugin {
    constructor(jsPsych) { this.jsPsych = jsPsych; }
    trial(display_element, trial) {
      let done = false;
      const finish = (data) => {
        if (done) return;
        done = true;
        display_element.innerHTML = '';
        this.jsPsych.finishTrial(data || {});
      };
      trial.setup(display_element, finish);
    }
  }
  CustomPagePlugin.info = info;
  return CustomPagePlugin;
})(jsPsychModule);
