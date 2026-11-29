<template>
  <section class="section project-page">
    <div class="container">
      <a class="project-page__back" :href="`${homePath}#project`">
        <ArrowIcon direction="left" :size="14" :stroke-width="1.6" />
        <span>{{ $t('project.page-back') }}</span>
      </a>

      <ProjectCase :item standalone />

      <nav class="project-page__others" :aria-label="$t('project.page-others')">
        <h2 class="project-page__others-title">{{ $t('project.page-others') }}</h2>

        <ul class="project-page__others-list">
          <li v-for="other in others" :key="other.slug">
            <a
              class="project-page__other"
              :href="routePath({ locale: route.locale, slug: other.slug })"
            >
              <span class="project-page__other-year">{{ other.year }}</span>
              <span class="project-page__other-title">{{ other.title }}</span>
            </a>
          </li>
        </ul>
      </nav>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'

import type { Project } from '@/types/Project'

import ArrowIcon from '@/components/ArrowIcon/ArrowIcon.vue'
import ProjectCase from '@/components/ProjectCase/ProjectCase.vue'
import { useMessageList } from '@/composables/message-list'
import { CASES } from '@/data/cases'
import { route, routePath } from '@/routes'

const { item } = defineProps<{ item: Project }>()

const projects = useMessageList<Project>('project.list')

const homePath = computed(() => routePath({ locale: route.value.locale }))

const others = computed(() =>
  projects.value.filter(
    (project) => project.slug !== item.slug && CASES.some((entry) => entry.slug === project.slug)
  )
)
</script>

<style lang="scss" src="./project-page.scss" scoped />
