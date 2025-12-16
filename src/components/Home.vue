<template>
  <div class="min-h-screen bg-gradient-to-b from-gray-50 to-white">
    <Navbar />

    <div class="max-w-7xl mx-auto px-6 py-8">
      <h2 class="text-2xl font-bold text-gray-800 mb-1">
        Product Catalog
      </h2>
      <p class="text-gray-500 mb-6">
        Temukan produk terbaik untuk kebutuhanmu
      </p>

      <CategoryFilter
        :categories="categories"
        :selected="selectedCategory"
        @select="changeCategory"
      />

      <div v-if="loading" class="text-center py-24 text-gray-400">
        Loading products...
      </div>

      <div
        v-else-if="paginatedProducts.length === 0"
        class="text-center py-24 text-gray-400"
      >
        Produk tidak ditemukan
      </div>

      <div
        v-else
        class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
      >
        <ProductCard
          v-for="product in paginatedProducts"
          :key="product.id"
          :product="product"
        />
      </div>

      <Pagination
        v-if="totalPages > 1"
        :currentPage="currentPage"
        :totalPages="totalPages"
        @change="changePage"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue"
import api from "../api/api"

import Navbar from "../components/Navbar.vue"
import CategoryFilter from "../components/CategoryFilter.vue"
import ProductCard from "../components/ProductCard.vue"
import Pagination from "../components/Pagination.vue"

const products = ref([])
const categories = ref([])
const selectedCategory = ref(null)
const loading = ref(true)

const currentPage = ref(1)
const perPage = 8

onMounted(async () => {
  try {
    const [productRes, categoryRes] = await Promise.all([
      api.get("/products"),
      api.get("/categories"),
    ])

    products.value = productRes.data.data
    categories.value = categoryRes.data.data
  } finally {
    loading.value = false
  }
})

const filteredProducts = computed(() => {
  if (selectedCategory.value === null) return products.value

  return products.value.filter(
    p => Number(p.category_id) === Number(selectedCategory.value)
  )
})

const totalPages = computed(() =>
  Math.ceil(filteredProducts.value.length / perPage)
)

const paginatedProducts = computed(() => {
  const start = (currentPage.value - 1) * perPage
  return filteredProducts.value.slice(start, start + perPage)
})

function changePage(page) {
  if (page < 1 || page > totalPages.value) return
  currentPage.value = page
  window.scrollTo({ top: 0, behavior: "smooth" })
}

function changeCategory(catId) {
  selectedCategory.value = catId
  currentPage.value = 1
  window.scrollTo({ top: 0, behavior: "smooth" })
}
</script>
