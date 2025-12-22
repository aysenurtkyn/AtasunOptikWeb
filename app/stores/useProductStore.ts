import { defineStore } from 'pinia'
import { collection, getDocs } from 'firebase/firestore'

// DÜZELTME: İki klasör geri çıkıp ana dizindeki dosyayı buluyoruz
import { db } from '../../firebase' 

// Types klasörü de ana dizinde olduğu için iki geri çıkıyoruz
import type { IProduct } from '../../types'

export const useProductStore = defineStore('product', {
  state: () => ({
    products: [] as IProduct[],
    loading: false
  }),
  actions: {
    async fetchProducts() {
      this.loading = true
      try {
        const querySnapshot = await getDocs(collection(db, 'products'))
        
        this.products = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as IProduct[]
        
        console.log("Ürünler yüklendi:", this.products)
      } catch (error) {
        console.error("Ürün çekme hatası:", error)
      } finally {
        this.loading = false
      }
    }
  }
})