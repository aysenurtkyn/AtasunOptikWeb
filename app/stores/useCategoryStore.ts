import { defineStore } from 'pinia'
import { collection, getDocs } from 'firebase/firestore'
import type { ICategory } from '~/types'

export const useCategoryStore = defineStore('categoryStore', {
  state: () => ({
    categories: [] as ICategory[]
  }),
  actions: {
    async fetchCategories() {
      const { $db } = useNuxtApp()
      const querySnapshot = await getDocs(collection($db as any, 'categories'))
      this.categories = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as ICategory[]
    }
  }
})