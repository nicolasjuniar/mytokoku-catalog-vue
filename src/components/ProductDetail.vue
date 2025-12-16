<template>
  <div class="min-h-screen bg-gray-50">
    <Navbar />

    <div class="max-w-6xl mx-auto px-6 py-10">
      <button
        @click="$router.back()"
        class="text-sm text-gray-500 hover:text-primary mb-6"
      >
        ← Kembali
      </button>

      <div v-if="loading" class="text-center py-20 text-gray-400">
        Loading product...
      </div>

      <div
        v-else
        class="grid grid-cols-1 md:grid-cols-2 gap-10 bg-white rounded-2xl shadow p-8"
      >
        <!-- IMAGE -->
        <img
          :src="imageUrl"
          class="w-full h-96 object-cover rounded-xl"
        />

        <!-- INFO -->
        <div class="space-y-4">
          <span class="inline-block bg-primary/10 text-primary text-sm px-3 py-1 rounded-full">
            {{ product.category?.name }}
          </span>

          <h1 class="text-3xl font-bold text-gray-800">
            {{ product.name }}
          </h1>

          <p class="text-2xl font-bold text-primary">
            Rp {{ product.price?.toLocaleString() }}
          </p>

          <p class="text-gray-600">
            Stok tersedia: <b>{{ product.stock }}</b>
          </p>

          <div class="pt-6 border-t">
            <p class="text-gray-500 text-sm">
              Produk berkualitas tinggi, siap memenuhi kebutuhan harian kamu.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue"
import { useRoute } from "vue-router"
import api from "../api/api"

import Navbar from "../components/Navbar.vue"

const route = useRoute()
const product = ref({})
const loading = ref(true)

onMounted(async () => {
  try {
    const res = await api.get(`/products/${route.params.id}`)
    product.value = res.data.data
  } finally {
    loading.value = false
  }
})

const imageUrl = computed(() =>
  product.value.image
    ? "http://localhost:8081" + product.value.image
    : ""
)
</script>
