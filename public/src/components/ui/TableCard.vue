<script setup>
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@perfect-design/ui'

defineProps({
  title: { type: String, default: '' },
  headers: { type: Array, required: true },
  rows: { type: Array, required: true }
})
</script>

<template>
  <Table :label="title || headers.join(', ')" layout="cards" hoverable>
    <TableHeader>
      <TableRow>
        <TableHead v-for="header in headers" :key="header">{{ header }}</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      <TableRow v-for="(row, rowIndex) in rows" :key="rowIndex">
        <TableCell v-for="(cell, cellIndex) in row" :key="cellIndex" :label="headers[cellIndex]">{{ cell }}</TableCell>
      </TableRow>
    </TableBody>
  </Table>
</template>
