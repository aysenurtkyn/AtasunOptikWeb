import { defineStore } from 'pinia'
import { collection, getDocs } from 'firebase/firestore'


import { db } from '../../firebase' 
import type { ICategory } from '../../types'

export const useCategoryStore = defineStore('categoryStore', {
  state: () => ({
    categories: [] as ICategory[]
  }),
  actions: {
    async fetchCategories() {
      try {
        const querySnapshot = await getDocs(collection(db, 'categories'))
        this.categories = querySnapshot.docs.map(doc => ({ 
            id: doc.id, 
            ...doc.data() 
        })) as ICategory[]
      } catch (error) {
        console.error("Kategori hatası:", error)
      }
    }
  }
})