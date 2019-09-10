/*
 * Admin assets
 */

window.$ = window.jQuery = require('jquery');

/**
 * Vue is a modern JavaScript library for building interactive web interfaces
 * using reactive data binding and reusable components. Vue's API is clean
 * and simple, leaving you to focus on building your next great project.
 */
window.Vue = require('vue');

// Vee validate
import VeeValidate from 'vee-validate';

// Vue Local Storage
import VueLocalStorage from 'vue-localstorage';

// Vue Resource
import VueResource from 'vue-localstorage';

Vue.use(VeeValidate);
Vue.use(VueLocalStorage);

// Admin Global (Always load last)
require('../../../chop/js/admin/global.js')
