import { defineStore } from 'pinia'
import { collection, addDoc } from 'firebase/firestore'
import type { IUser } from '~/types'

export const useAuthStore = defineStore('authStore', {
  state: () => ({
    user: null as IUser | null
  }),
  actions: {
    async registerUser(userData: IUser) {
      const { $db } = useNuxtApp()
      try {
        await addDoc(collection($db as any, 'users'), userData)
        this.user = userData
        alert("Üyelik başarıyla oluşturuldu!")
      } catch (e) {
        console.error("Kayıt hatası:", e)
      }
    }
  }
})