<template>
    <div class="headerWrap"
        v-cloak
    >
        <header>
            <button class="menuTrigger">
                <fa class="icon" icon="bars"></fa>
                <span v-html="localise.mobile_menu_trigger_text"></span>
            </button>

            <site-logo></site-logo>

            <div class="menuMeta">
                <div class="flyoutWrap">
                    <button class="flyoutButton">
                        <fa class="icon" icon="xmark"></fa>
                    </button>

                    <div class="menuWrapper" v-html="header_object.header_menu" /> <!-- .menuWrapper -->
                </div> <!-- .flyOutWrap -->
            </div> <!-- .menuMeta -->
        </header>
    </div> <!-- .headerWrap -->
</template>

<script setup>
import { ref } from 'vue'
const header_object = ref(header)

const localise = ref(chop_child_localise)

const props = defineProps({
    loading: {
        type: Boolean,
        default: true,
    },
})
</script>

<style lang="less">
.headerWrap {
    position: relative;
    background: var(--darkSectionBgColour);
    z-index: 5000;

    header {
        .wrapperWidth;
        position: relative;
        display: flex;
        justify-content: space-between;
        align-items: center;

        @media @tablet, @mobile {
            padding: 0 @margin;
        }

        .logo {
            padding: @margin 0;
            line-height: 1;
        }
    }
}
</style>
