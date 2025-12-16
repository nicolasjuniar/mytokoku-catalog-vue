<template>
  <RouterLink
    :to="`/products/${product.id}`"
    class="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition overflow-hidden block"
  >
    <div class="relative">
      <img
        :src="imageUrl"
        class="h-56 w-full object-cover group-hover:scale-105 transition duration-300"
      />
      <span
        class="absolute top-3 left-3 bg-black/70 text-white text-xs px-3 py-1 rounded-full"
      >
        {{ product.category?.name }}
      </span>
    </div>

    <div class="p-4 space-y-2">
      <h3 class="font-semibold text-gray-800 line-clamp-2">
        {{ product.name }}
      </h3>

      <p class="text-primary font-bold text-lg">
        Rp {{ product.price.toLocaleString() }}
      </p>

      <p class="text-sm text-gray-500">
        Stok: {{ product.stock }}
      </p>
    </div>
  </RouterLink>
</template>

<script setup>
import { RouterLink } from "vue-router"

const props = defineProps({
  product: Object
})

const imageUrl = "http://localhost:8081" + props.product.image
</script>
