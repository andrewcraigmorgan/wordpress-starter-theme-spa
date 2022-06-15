window.$ = window.jQuery

// Load front end styles
import './frontend.less'

// Vue Library
import { createApp } from 'vue'
const app = createApp({
    el: '.siteWrapper'
})

// Global functions
require('../../../chop/js/functions.js')

// Plugins
require('../../../chop/js/plugins/mobile_menu.js')

// Parent script file
require('../../../chop/js/script.js')

window.addEventListener('DOMContentLoaded',function () {
    app.mount('.siteWrapper')
})
