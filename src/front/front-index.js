window.$ = window.jQuery

const requireContext = require.context('../../styles/', true, /\.less$/);
requireContext.keys().forEach(requireContext);

// Load front end styles
import './frontend.less'

// Vue Library
import { createApp } from 'vue'
const app = createApp({
    el: '#siteWrapper'
})

// Global functions
require('../../../chop/js/translate_css_breakpoints_to_js.js')

// Plugins
require('../../../chop/js/plugins/mobile_menu.js')

// Parent script file
require('../../../chop/js/script.js')

// Site Logo
app.component(
    'site-logo',
    require('../../../chop/assets/components/site_logo.vue').default
)

// Site Header
app.component(
    'site-header',
    require('../../assets/components/header.vue').default
)

// Loader
app.component(
    'loading',
    require('../../../chop/assets/components/loading.vue').default
)

/*
 * Font awesome
 */
import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
app.component('fa', FontAwesomeIcon)

import {
    faBars,
    faXmark,
} from '@fortawesome/pro-solid-svg-icons'

import {
    faFacebookF,
    faTwitter,
    faLinkedinIn,
    faInstagram,
} from '@fortawesome/free-brands-svg-icons'

library.add(
    faBars,
    faFacebookF,
    faTwitter,
    faLinkedinIn,
    faInstagram,
    faXmark,
    faBars,
)

window.addEventListener('DOMContentLoaded',function () {
    const site_wrapper = document.getElementById('siteWrapper')
    const script_tags = [...site_wrapper.getElementsByTagName('script')]
    const style_tags = [...site_wrapper.getElementsByTagName('style')]

    script_tags.concat(style_tags).forEach(tag => {
        document.body.append(tag)
    })

    app.mount('#siteWrapper')
})
