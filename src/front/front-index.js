// Load front end styles
import '../../styles/style.less';

window.$ = window.jQuery = require('jquery');

/**
 * Vue is a modern JavaScript library for building interactive web interfaces
 * using reactive data binding and reusable components. Vue's API is clean
 * and simple, leaving you to focus on building your next great project.
 */
window.Vue = require('vue');

// Vee validate
import VeeValidate from 'vee-validate';

// Vue Local Storage
import VueLocalStorage from 'vue-localstorage';

// Vue Resource
import VueResource from 'vue-localstorage';

Vue.use(VeeValidate);
Vue.use(VueLocalStorage);

// Perfect scrollbar
import perfectScrollbar from 'perfect-scrollbar';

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

// Global (Always load last)
require('../../../chop/js/global.js')
