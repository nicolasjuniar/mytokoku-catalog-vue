<template>
  <div class="flex justify-center items-center gap-2 mt-12">
    <button
      @click="$emit('change', currentPage - 1)"
      :disabled="currentPage === 1"
      class="px-4 py-2 rounded-lg border text-sm disabled:opacity-40"
    >
      Prev
    </button>

    <button
      v-for="page in totalPages"
      :key="page"
      @click="$emit('change', page)"
      class="px-4 py-2 rounded-lg text-sm"
      :class="page === currentPage
        ? 'bg-primary text-white'
        : 'border hover:bg-gray-100'"
    >
      {{ page }}
    </button>

    <button
      @click="$emit('change', currentPage + 1)"
      :disabled="currentPage === totalPages"
      class="px-4 py-2 rounded-lg border text-sm disabled:opacity-40"
    >
      Next
    </button>
  </div>
</template>

<script setup>
defineProps({
  currentPage: Number,
  totalPages: Number
})
</script>
