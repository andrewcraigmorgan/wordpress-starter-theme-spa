window.$ = window.jQuery

// Import variables
import './admin.less'

// Vue Library
import { createApp } from 'vue'
const app = createApp({
    el: '#siteWrapper'
})

// Load Vue environment
window.addEventListener('DOMContentLoaded',function () {
    if (document.getElementById('siteWrapper')) {
        const site_wrapper = document.getElementById('siteWrapper')
        const script_tags = [...site_wrapper.getElementsByTagName('script')]
        const style_tags = [...site_wrapper.getElementsByTagName('style')]

        script_tags.concat(style_tags).forEach(tag => {
            document.body.append(tag)
        })

        app.mount('#siteWrapper')
    }
})
