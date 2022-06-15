// Import variables
import './admin.less'

// Vue library
window.Vue = require('vue')

// Load Vue environment
window.addEventListener('DOMContentLoaded',function () {
    if (document.getElementById('app')) {
        window.vue_environment = new Vue({
            el: '#app'
        });
    }
})
