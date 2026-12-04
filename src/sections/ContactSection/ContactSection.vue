<template>
  <section id="contact" class="section contact">
    <div class="container spread">
      <CategoryTitle class="spread__head" section="contact" />

      <div class="spread__body">
        <a class="contact__email" :href="address && `mailto:${address}`" data-reveal>
          <span v-if="address">{{ address }}</span>
          <span v-else
            >{{ CONTACTS.email.user }}<span class="contact__at" />{{ CONTACTS.email.domain }}</span
          >
          <ArrowIcon :stroke-width="1.4" />
        </a>

        <ul
          class="contact__channels"
          :aria-label="$t('contact.channels')"
          data-reveal
          style="--reveal-delay: 80ms"
        >
          <li>
            <a class="contact__channel" :href="CONTACTS.linkedin" target="_blank" rel="noopener">
              <span class="contact__channel-key">LinkedIn</span>
              <span class="contact__channel-val">{{ CONTACTS.linkedinHandle }}</span>
            </a>
          </li>
          <li>
            <a class="contact__channel" :href="CONTACTS.github" target="_blank" rel="noopener">
              <span class="contact__channel-key">GitHub</span>
              <span class="contact__channel-val">{{ CONTACTS.githubHandle }}</span>
            </a>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import ArrowIcon from '@/components/ArrowIcon/ArrowIcon.vue'
import CategoryTitle from '@/components/CategoryTitle/CategoryTitle.vue'
import { CONTACTS } from '@/data/contacts'
import { onMounted, ref } from 'vue'

const address = ref<string>()

onMounted(() => {
  address.value = `${CONTACTS.email.user}@${CONTACTS.email.domain}`
})
</script>

<style lang="scss" src="./contact-section.scss" scoped />
