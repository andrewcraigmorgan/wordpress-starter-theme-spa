import Vue from 'vue';

// Load front end styles
import '../../styles/style.less';
import 'vuetify/dist/vuetify.min.css';
import '@mdi/font/css/materialdesignicons.css';

// Load jQuery
window.$ = window.jQuery = require('jquery');

/**
 * Vue is a modern JavaScript library for building interactive web interfaces
 * using reactive data binding and reusable components. Vue's API is clean
 * and simple, leaving you to focus on building your next great project.
 */
window.Vue = require('vue');

// Vee validate
import VeeValidate from 'vee-validate';
Vue.use(VeeValidate);

// Vue Local Storage
import VueLocalStorage from 'vue-localstorage';
Vue.use(VueLocalStorage);

// Vue Resource
import VueResource from 'vue-localstorage';

// Vuetify
import Vuetify from 'vuetify';

Vue.use(Vuetify);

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

// Parent script file
require('../../../chop/js/script.js')

// Child script calling
require('../../js/script.js')

// Load Vue environment
window.vue_environment = new Vue({
    el: '.siteWrapper',
    vuetify: new Vuetify()
});
