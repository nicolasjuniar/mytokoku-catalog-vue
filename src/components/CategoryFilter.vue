<template>
  <div class="flex gap-3 overflow-x-auto py-6">
    <button
      @click="$emit('select', null)"
      :class="selected === null ? active : normal"
      class="px-4 py-2 rounded-full text-sm border whitespace-nowrap"
    >
      Semua
    </button>

    <button
      v-for="cat in categories"
      :key="cat.id"
      @click="$emit('select', Number(cat.id))"
      :class="selected === Number(cat.id) ? active : normal"
      class="px-4 py-2 rounded-full text-sm border whitespace-nowrap"
    >
      {{ cat.name }}
    </button>
  </div>
</template>

<script setup>
defineProps({
  categories: {
    type: Array,
    default: () => []
  },
  selected: {
    type: Number,
    default: null
  }
})

const active = "bg-primary text-white border-primary"
const normal = "bg-white text-gray-600 hover:bg-gray-100"
</script>
