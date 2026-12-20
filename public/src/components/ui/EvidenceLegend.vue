<script setup>
import { EVIDENCE } from '@/lib/evidence'
</script>

<template>
  <ul class="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground" aria-label="Evidence key">
    <li v-for="(tier, key) in EVIDENCE" :key="key" class="flex items-center gap-2">
      <span class="inline-block h-3 w-8" :class="[tier.fill, tier.ring]"></span>{{ tier.label }}
    </li>
  </ul>
</template>
