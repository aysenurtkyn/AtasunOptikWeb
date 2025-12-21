// stores/useCartStore.ts
import { defineStore } from 'pinia'
import { collection, addDoc, getDocs } from 'firebase/firestore'
import type { ICartItem } from '~/types'

export const useCartStore = defineStore('cartStore', {
  state: () => ({
    items: [] as ICartItem[]
  }),
  actions: {
    // Firebase'e veri ekleme (Hocanın istediği yazma işlemi)
    async addToCart(product: any) {
      const { $db } = useNuxtApp()
      try {
        const newItem = { productId: product.id, quantity: 1, price: product.price }
        await addDoc(collection($db as any, 'cart'), newItem)
        this.items.push(newItem as any)
        alert("Ürün sepete eklendi!")
      } catch (e) {
        console.error("Hata:", e)
      }
    }
  }
})