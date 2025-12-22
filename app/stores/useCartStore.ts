import { defineStore } from 'pinia'
import { collection, addDoc, getDocs, deleteDoc, doc, query, where } from 'firebase/firestore'
import { useAuthStore } from './useAuthStore'
import { db } from '../../firebase' 
import type { ICartItem, IProduct } from '../../types'

export const useCartStore = defineStore('cartStore', {
  state: () => ({
    items: [] as ICartItem[],
    loading: false
  }),
  getters: {
    // Sepet toplam tutarını hesaplar
    totalPrice: (state) => {
      return state.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    },
    // Sepetteki toplam ürün sayısı
    totalItems: (state) => state.items.length
  },
  actions: {
    // --- SEPETİ GETİR (FETCH) ---
    async fetchCartItems() {
      this.loading = true;
      const authStore = useAuthStore();
      const userId = authStore.user?.uid || "misafir";

      try {
        // Sadece giriş yapan kullanıcının (veya misafirin) sepetini getir
        const q = query(collection(db, 'cart'), where('userId', '==', userId));
        const querySnapshot = await getDocs(q);

        this.items = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as ICartItem[];

      } catch (error) {
        console.error("Sepet yüklenirken hata:", error);
      } finally {
        this.loading = false;
      }
    },

    // --- SEPETE EKLE (ADD) ---
    async addToCart(product: IProduct) {
      const authStore = useAuthStore();
      const userId = authStore.user?.uid || "misafir";

      try {
        const newItem: ICartItem = {
           name: product.name,
           description: product.description || '', 
           price: product.price,
           image: product.image,
           quantity: 1,
           productId: product.id?.toString() || '0',
           userId: userId
        }

        const docRef = await addDoc(collection(db, 'cart'), newItem)
       
        this.items.push({ ...newItem, id: docRef.id });
        
        alert("Ürün sepete eklendi!");
      } catch (e) {
        console.error("Hata:", e);
        alert("Bir hata oluştu.");
      }
    },

    // --- SEPETTEN SİL (DELETE) ---
    async removeFromCart(itemId: string) {
      if(!itemId) return;
      try {
        await deleteDoc(doc(db, 'cart', itemId));
        // State'den de sil
        this.items = this.items.filter(item => item.id !== itemId);
      } catch (error) {
        console.error("Silme hatası:", error);
      }
    }
  }
})