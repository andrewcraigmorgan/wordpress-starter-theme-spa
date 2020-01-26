window.$ = window.jQuery = require('jquery');

// Load front end styles
import './frontend.less';

// Vue library
window.Vue = require('vue');
// Vue event hub
window.vueEventHub = new Vue();

// Vee Validate
import VeeValidate from 'vee-validate';
Vue.use(VeeValidate);

// Vue Local Storage
import VueLocalStorage from 'vue-localstorage';
Vue.use(VueLocalStorage);

// Vue Resource
import VueResource from 'vue-localstorage';

// Vue Select
Vue.component('v-select', vSelect)
import vSelect from 'vue-select'

// Lodash
const _ = require('lodash');

// Global functions
require('../../../chop/js/functions.js')

// Plugins
require('../../../chop/js/plugins/vue_directives.js')
require('../../../chop/js/plugins/vue_filters.js')
require('../../../chop/js/plugins/mobile_menu.js')
require('../../../chop/js/plugins/overlay.js')
require('../../../chop/js/plugins/fetch_polyfill.js')
require('../../../chop/js/plugins/chop.js')

// Mtc Number Input
//import MtcNumberInput from '../../../chop/js/components/mtc_number_input.vue';
//Vue.component('mtc-number-input', MtcNumberInput);

// Slick Carousel
import 'slick-carousel';

// Parent script file
require('../../../chop/js/script.js')

// Child script file
require('../../js/script.js')

window.addEventListener('DOMContentLoaded',function () {
    // Load Vue environment
    window.vue_environment = new Vue({
        el: '.siteWrapper',
        data: {
            ageValue: 18
        }
    });
});
