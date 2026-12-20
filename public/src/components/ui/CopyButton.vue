<script setup>
import { Button } from '@perfect-design/ui'
import { useCopy } from '@/composables/useCopy'

const props = defineProps({
  text: { type: String, required: true },
  label: { type: String, default: 'Copy' },
  variant: { type: String, default: 'outline' }
})
const { copied, failed, copy } = useCopy()
</script>

<template>
  <Button :variant="variant" size="sm" @click="copy(props.text)">
    <span aria-live="polite">{{ copied ? 'Copied' : failed ? 'Copy failed' : label }}</span>
  </Button>
</template>
