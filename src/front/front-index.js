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

// @fortawesome/pro-solid-svg-icons
import { faBars as faBarsSolid, faXmark as faXmarkSolid } from '@fortawesome/pro-solid-svg-icons'
import { faCartShopping, faAngleDown, faAngleLeft, faAngleRight, faSearch } from '@fortawesome/pro-solid-svg-icons'

// @fortawesome/pro-regular-svg-icons
import { faUser } from '@fortawesome/pro-regular-svg-icons'

// @fortawesome/pro-duotone-svg-icons
import { faSpinner } from '@fortawesome/pro-duotone-svg-icons'

// @fortawesome/free-brands-svg-icons
import { faFacebookF as faFacebook, faTwitter as faTwitterBrands, faLinkedinIn as faLinkedin, faInstagram as faInstagramBrands } from '@fortawesome/free-brands-svg-icons'

// Then use them in your library setup
import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

app.component('fa', FontAwesomeIcon)

library.add(
    faBarsSolid,
    faCartShopping,
    faAngleDown,
    faAngleLeft,
    faAngleRight,
    faXmarkSolid,
    faSearch,
    faUser,
    faSpinner,
    faFacebook,
    faTwitterBrands,
    faLinkedin,
    faInstagramBrands,
    faBarsSolid // Ensure to add faBarsSolid again if you need it
)

document.onreadystatechange = function () {
    if (document.readyState === "interactive") {
        const site_wrapper = document.getElementById('siteWrapper')

        if (site_wrapper) {
            const script_tags = [...site_wrapper.getElementsByTagName('script')]
            const style_tags = [...site_wrapper.getElementsByTagName('style')]

            script_tags.concat(style_tags).forEach(tag => {
                document.body.append(tag)
            })

            app.mount('#siteWrapper')
        }
    }
}
