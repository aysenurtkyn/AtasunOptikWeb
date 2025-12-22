<template>
  <div class="cart-page-wrapper">
    <div class="cart-container">
      
      <div v-if="cartStore.items.length === 0" class="empty-cart-message">
        <i class="fa-solid fa-basket-shopping"></i>
        <h3>Sepetiniz şu an boş.</h3>
        <NuxtLink to="/" class="start-shopping-btn">Alışverişe Başla</NuxtLink>
      </div>

      <template v-else>
        <div class="cart-left">
          <div class="cart-header">
            <h3>Ürün</h3>
            <h3></h3>
            <h3>Adet</h3>
            <h3>Fiyat</h3>
            <h3>Toplam</h3>
            <h3></h3>
          </div>

          <div v-for="item in cartStore.items" :key="item.id" class="cart-item">
            
            <img 
              :src="item.image" 
              class="product-img-card" 
              alt="product"
            />

            <div class="product-info-card">
              <span class="product-name-card">{{ item.name }}</span>
              <p class="product-code-card">{{ item.description || 'Ürün Kodu: ' + item.productId }}</p>
            </div>

            <div class="product-qty">
              <div class="qty-display">{{ item.quantity }}</div>
            </div>

            <div class="product-price-card">{{ item.price.toLocaleString() }} TL</div>
            
            <div class="product-total-card">{{ (item.price * item.quantity).toLocaleString() }} TL</div>

            <div class="product-actions">
              <span class="delete" @click="deleteItem(item.id)">
                <i class="fa-solid fa-trash"></i> Sil
              </span>
            </div>
          </div>

          <p class="item-count">Sepetinizde toplam {{ cartStore.totalItems }} ürün var.</p>
        </div>

        <div class="cart-right">
          <h3>Sepet Özeti</h3>

          <div class="summary-row">
            <span>Ara Toplam</span>
            <span>{{ cartStore.totalPrice.toLocaleString() }} TL</span>
          </div>

          <div class="summary-row">
            <span>Kargo Bedeli</span>
            <span>0,00 TL</span> </div>

          <div class="summary-total">
            <span>Toplam Tutar</span>
            <span>{{ cartStore.totalPrice.toLocaleString() }} TL</span>
          </div>

          <button class="checkout-btn">SATIN AL</button>

          <div class="coupon">Kupon kodunu giriniz.</div>
        </div>
      </template>

    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useCartStore } from '@/stores/useCartStore';

const cartStore = useCartStore();

// Sayfa yüklendiğinde veritabanından sepeti çek
onMounted(() => {
  cartStore.fetchCartItems();
});

// Silme işlemi için kısa fonksiyon
const deleteItem = async (itemId) => {
  if (confirm("Bu ürünü sepetten silmek istiyor musunuz?")) {
    await cartStore.removeFromCart(itemId);
  }
};
</script>

<style scoped>
.cart-page-wrapper {
  padding-top: 12rem; 
  min-height: 80vh;
  background-color: #f9f9f9;
}

.cart-container {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  gap: 20px;
  padding: 20px;
}

/* Sol Taraf */
.cart-left {
  flex: 3;
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.05);
}

.cart-header {
  display: grid;
  grid-template-columns: 80px 2fr 1fr 1fr 1fr 0.5fr;
  font-weight: bold;
  border-bottom: 1px solid #eee;
  padding-bottom: 15px;
  margin-bottom: 15px;
  color: #555;
  text-align: center;
}

/* Dinamik Satırlar */
.cart-item {
  display: grid;
  grid-template-columns: 80px 2fr 1fr 1fr 1fr 0.5fr;
  align-items: center;
  border-bottom: 1px solid #eee;
  padding: 20px 0;
  text-align: center;
}

.product-img-card {
  width: 70px;
  height: auto;
  border: 1px solid #eee;
  padding: 5px;
}

.product-info-card {
  text-align: left;
  padding-left: 15px;
}

.product-name-card {
  font-weight: 600;
  color: #333;
  display: block;
  font-size: 14px;
}

.product-code-card {
  font-size: 12px;
  color: #888;
  margin-top: 5px;
}

.qty-display {
  background: #f0f0f0;
  padding: 5px 15px;
  border-radius: 4px;
  display: inline-block;
  font-weight: bold;
}

.product-price-card, .product-total-card {
  font-weight: 500;
  color: #333;
}

.product-actions .delete {
  cursor: pointer;
  color: #999;
  font-size: 13px;
  transition: 0.3s;
}

.product-actions .delete:hover {
  color: #d32f2f;
}

.item-count {
  margin-top: 20px;
  font-size: 13px;
  color: #666;
}

/* Sağ Taraf (Özet) */
.cart-right {
  flex: 1;
  background: white;
  padding: 20px;
  border-radius: 8px;
  height: fit-content;
  box-shadow: 0 2px 5px rgba(0,0,0,0.05);
}

.cart-right h3 {
  border-bottom: 1px solid #eee;
  padding-bottom: 10px;
  margin-bottom: 20px;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 15px;
  font-size: 14px;
  color: #555;
}

.summary-total {
  display: flex;
  justify-content: space-between;
  border-top: 2px solid #eee;
  padding-top: 15px;
  margin-top: 10px;
  font-weight: bold;
  font-size: 18px;
  color: #ff6600;
}

.checkout-btn {
  width: 100%;
  background: #ff6600;
  color: white;
  padding: 15px;
  border: none;
  border-radius: 4px;
  font-weight: bold;
  margin-top: 25px;
  cursor: pointer;
  transition: background 0.3s;
}

.checkout-btn:hover {
  background: #e65c00;
}

.coupon {
  text-align: center;
  margin-top: 15px;
  font-size: 12px;
  text-decoration: underline;
  color: #777;
  cursor: pointer;
}

/* Boş Sepet Tasarımı */
.empty-cart-message {
  width: 100%;
  text-align: center;
  background: white;
  padding: 50px;
  border-radius: 8px;
}

.empty-cart-message i {
  font-size: 50px;
  color: #ddd;
  margin-bottom: 20px;
}

.start-shopping-btn {
  display: inline-block;
  margin-top: 15px;
  color: #ff6600;
  text-decoration: none;
  border: 1px solid #ff6600;
  padding: 10px 20px;
  border-radius: 4px;
  font-weight: bold;
}
</style>