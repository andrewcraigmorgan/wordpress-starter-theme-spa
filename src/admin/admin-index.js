// Import variables
import './admin.less'

// Vue library
window.Vue = require('vue')

// Vee Validate
import VeeValidate from 'vee-validate'
Vue.use(VeeValidate)

// Include Slick
import 'slick-carousel'

// Global functions
require('../../../chop/js/functions.js')

// Plugins
require('../../../chop/js/plugins/mobile_menu.js')

// Parent script
require('../../../chop/js/script.js')

// Load Vue environment
window.addEventListener('DOMContentLoaded',function () {
    if (document.getElementById('app')) {
        window.vue_environment = new Vue({
            el: '#app'
        });
    }
});
