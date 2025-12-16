import { createRouter, createWebHistory } from "vue-router"

import Home from "../components/Home.vue"
import ProductDetail from "../components/ProductDetail.vue"

const routes = [
  {
    path: "/",
    name: "home",
    component: Home,
  },
  {
    path: "/products/:id",
    name: "product-detail",
    component: ProductDetail,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
