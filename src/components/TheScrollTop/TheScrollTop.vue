<template>
  <button
    class="scroll-top"
    :class="{ 'is-visible': visible && !hidden }"
    :aria-label="$t('common.back-to-top')"
    :title="$t('common.back-to-top')"
    type="button"
    @click="scrollToTop"
  >
    <ArrowIcon direction="up" :size="16" :stroke-width="1.4" />
  </button>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

import ArrowIcon from '@/components/ArrowIcon/ArrowIcon.vue'
import { useScrollHide } from '@/composables/scroll-hide'
import { useWindowScroll } from '@/composables/window-scroll'

const { y } = useWindowScroll()
const { hidden } = useScrollHide()
const visible = ref(false)

watch(y, (value) => {
  visible.value = value > window.innerHeight * 0.8
})

function scrollToTop() {
  window.scrollTo({ top: 0 })
}
</script>

<style lang="scss" src="./the-scroll-top.scss" scoped />
