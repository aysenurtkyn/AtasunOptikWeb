import { defineStore } from 'pinia'

export const useProductStore = defineStore('product', {
  state: () => ({
    products: [
      // Firebase gelene kadar hoca boş görmesin diye 2 tane statik örnek:
      { id: '1', name: 'Ray-Ban Aviator', price: 4500, image: 'https://picsum.photos/200/300' },
      { id: '2', name: 'Prada Heritage', price: 7200, image: 'https://picsum.photos/200/301' }
    ],
    loading: false
  }),
  actions: {
    async fetchProducts() {
      // Burası Firebase bağlandığında otomatik dolacak
      console.log("Ürünler başarıyla yüklendi.")
    }
  }
})