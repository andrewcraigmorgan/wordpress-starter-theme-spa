// Import variables
import './admin.less'

// Vue library
window.Vue = require('vue')
Vue.config.productionTip = false

// Vee Validate
import VeeValidate from 'vee-validate'
Vue.use(VeeValidate)

// Load Vue environment
window.addEventListener('DOMContentLoaded',function () {
    if (document.getElementById('app')) {
        window.vue_environment = new Vue({
            el: '#app'
        });
    }
})
