<template>
  <article class="featured-card" data-reveal>
    <header class="featured-card__head">
      <span class="featured-card__eyebrow">{{ eyebrow }}</span>

      <span class="featured-card__meta">
        <span class="featured-card__period">{{ period }}</span>
        <a
          :href="linkHref"
          target="_blank"
          rel="noopener"
          class="featured-card__link"
          :aria-label="linkLabel"
        >
          <ArrowIcon :size="18" />
        </a>
      </span>
    </header>

    <div class="featured-card__body">
      <h3 class="featured-card__title">{{ title }}<span class="featured-card__stop">.</span></h3>
      <p class="featured-card__description">
        {{ description }}
      </p>
    </div>
  </article>
</template>

<script setup lang="ts">
import ArrowIcon from '@/components/ArrowIcon/ArrowIcon.vue'

defineProps<{
  description: string
  eyebrow: string
  linkHref: string
  linkLabel: string
  period: string
  title: string
}>()
</script>

<style lang="scss" src="./featured-card.scss" scoped />
