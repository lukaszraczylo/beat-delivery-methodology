<script setup>
import { Container, Text } from '@perfect-design/ui'
import { sections } from '@/router'
import { pagesInSection } from '@/router/sections'

const orderedSections = [...sections].sort((a, b) => a.order - b.order)
</script>

<template>
  <footer class="mt-24 border-t border-border bg-foreground text-background">
    <Container size="6xl" class="py-16">
      <div class="grid gap-12 md:grid-cols-[1.3fr_2fr]">
        <div>
          <p class="display-lg">BEAT<sup class="align-super text-[.4em]">®</sup></p>
          <Text class="mt-4 max-w-xs text-background/70">Balanced. Empowered. Async. Teams.</Text>
        </div>
        <nav aria-label="Footer" class="grid grid-cols-2 gap-8 sm:grid-cols-4">
          <div v-for="section in orderedSections.filter((s) => s.id !== 'start')" :key="section.id">
            <p class="font-mono text-xs uppercase tracking-widest text-background/60">{{ section.label }}</p>
            <ul class="mt-3 space-y-2">
              <li v-for="page in pagesInSection(section.id)" :key="page.name">
                <RouterLink :to="page.path" class="text-sm text-background/90 underline-offset-4 hover:underline">{{ page.meta.title }}</RouterLink>
              </li>
            </ul>
          </div>
        </nav>
      </div>
      <p class="mt-14 border-t border-background/20 pt-6 text-sm text-background/60">BEAT® is a registered trademark of Lukasz Raczylo, registered in the United Kingdom (<a class="underline underline-offset-4 hover:text-background" href="https://trademarks.ipo.gov.uk/ipo-tmcase/page/Results/1/UK00004310020" rel="noopener noreferrer">UK00004310020</a>). Use the name and the ® mark as the trademark owner permits.</p>
    </Container>
  </footer>
</template>
