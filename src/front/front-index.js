window.$ = window.jQuery

// Import all LESS files from styles directory
const styleModules = import.meta.glob('../../styles/**/*.less', { eager: true })

// Load front end styles
import './frontend.less'

// Vue Library
import { createApp } from 'vue'
const app = createApp({
    el: '#siteWrapper'
})

// Global functions
import '@parent/js/translate_css_breakpoints_to_js.js'

// Plugins
import '@parent/js/plugins/mobile_menu.js'

// Parent script file
import '@parent/js/script.js'

// Site Logo (kept for potential use in other components)
import SiteLogo from '@parent/assets/components/site_logo.vue'
app.component('site-logo', SiteLogo)

// Loader
import Loading from '@parent/assets/components/loading.vue'
app.component('loading', Loading)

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
