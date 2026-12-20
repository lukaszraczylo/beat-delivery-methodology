<script setup>
import { Card, CardContent, CardHeader, CardTitle, Icon } from '@perfect-design/ui'
import { faCheck } from '@fortawesome/free-solid-svg-icons'

defineProps({
  title: { type: String, required: true },
  items: { type: Array, required: true }
})
</script>

<template>
  <Card class="h-full">
    <CardHeader><CardTitle class="font-display text-2xl font-medium">{{ title }}</CardTitle></CardHeader>
    <CardContent>
      <ul class="space-y-3">
        <li v-for="item in items" :key="item" class="flex gap-3 text-foreground/80">
          <Icon :icon="faCheck" size="sm" class="mt-1.5 shrink-0 text-primary" />
          <span>{{ item }}</span>
        </li>
      </ul>
    </CardContent>
  </Card>
</template>
