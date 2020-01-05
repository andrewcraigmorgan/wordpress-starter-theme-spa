window.$ = window.jQuery = require('jquery');

// Load front end styles
import '../../styles/style.less';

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
require('../../../chop/js/plugins/tabs.js')
require('../../../chop/js/plugins/overlay.js')
require('../../../chop/js/plugins/zoom.js')
require('../../../chop/js/plugins/match_height.js')
require('../../../chop/js/plugins/fix_height.js')
require('../../../chop/js/plugins/hover_intent.js')
require('../../../chop/js/plugins/number_arrows.js')
require('../../../chop/js/plugins/fetch_polyfill.js')
require('../../../chop/js/plugins/chop.js')

// Slick Carousel
import 'slick-carousel';

// Parent script file
require('../../../chop/js/script.js')

// Child script file
require('../../js/script.js')

window.addEventListener('DOMContentLoaded',function () {
    // Load Vue environment
    window.vue_environment = new Vue({
        el: '.siteWrapper'
    });
});
