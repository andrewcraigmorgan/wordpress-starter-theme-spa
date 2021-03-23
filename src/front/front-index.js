window.$ = window.jQuery = require('jquery')

// Load front end styles
import './frontend.less'

// Vue library
window.Vue = require('vue')
// Vue event hub
window.vueEventHub = new Vue()

// Vee Validate
import VeeValidate from 'vee-validate'
Vue.use(VeeValidate)

// Vue Select
Vue.component('v-select', vSelect)
import vSelect from 'vue-select'

// Global functions
require('../../../chop/js/functions.js')

// Plugins
require('../../../chop/js/plugins/mobile_menu.js')

// Slick Carousel
import 'slick-carousel'

// Parent script file
require('../../../chop/js/script.js')

window.addEventListener('DOMContentLoaded',function () {
    // Load Vue environment
    window.vue_environment = new Vue({
        el: '.siteWrapper'
    })
})
