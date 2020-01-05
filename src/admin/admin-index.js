/*
 * Admin assets
 */

// Import variables
import './admin.less'

// Vue library
window.Vue = require('vue');

// Vee Validate
import VeeValidate from 'vee-validate';
Vue.use(VeeValidate);

// Vue Local Storage
import VueLocalStorage from 'vue-localstorage';
Vue.use(VueLocalStorage);

// Vue Resource
import VueResource from 'vue-localstorage';

// Lodash
const _ = require('lodash');

// Include Slick
import 'slick-carousel';

// Perfect scrollbar
import PerfectScrollbar from 'perfect-scrollbar';

// Global functions
require('../../../chop/js/functions.js')

// Plugins
require('../../../chop/js/plugins/vue_directives.js')
require('../../../chop/js/plugins/vue_filters.js')
require('../../../chop/js/plugins/mobile_menu.js')
require('../../../chop/js/plugins/overlay.js')
require('../../../chop/js/plugins/fetch_polyfill.js')
require('../../../chop/js/plugins/chop.js')

// Parent script
require('../../../chop/js/script.js')

// Child script
require('../../js/script.js')

window.addEventListener('DOMContentLoaded',function () {
    // Load Vue environment
    if (document.getElementsByClassName('app').length) {
        window.vue_environment = new Vue({
            el: '.app'
        });
    }
});
