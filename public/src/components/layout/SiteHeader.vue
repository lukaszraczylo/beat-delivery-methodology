<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { SiteHeader as PdSiteHeader, ThemeToggle } from '@perfect-design/ui'
import { sections } from '@/router'
import { pagesInSection } from '@/router/sections'

const route = useRoute()
const orderedSections = [...sections].sort((a, b) => a.order - b.order)

// Reference has one page; every other section groups its pages under a menu group.
const links = computed(() =>
  orderedSections
    .filter((section) => section.id !== 'start')
    .map((section) => {
      const first = pagesInSection(section.id)[0]
      return { label: section.label, href: `#${first.path}`, active: route.meta.section === section.id }
    })
)
</script>

<template>
  <PdSiteHeader brand="BEAT®" brand-href="#/" :links="links" :active-href="`#${route.path}`" sticky nav-label="Sections">
    <template #cta><ThemeToggle /></template>
  </PdSiteHeader>
</template>
