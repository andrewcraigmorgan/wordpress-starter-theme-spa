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
    const site_wrapper = document.getElementById('siteWrapper')
    const script_tags = [...site_wrapper.getElementsByTagName('script')]
    const style_tags = [...site_wrapper.getElementsByTagName('style')]

    script_tags.concat(style_tags).forEach(tag => {
        document.body.append(tag)
    })

    app.mount('.siteWrapper')
})
