<template>
  <div class="ao-up-header">
    <NuxtLink to="/login" class="up-login-tittle">
      Üye Ol/Üye Girişi
    </NuxtLink>
  </div>

  <header class="ao-header">
    <div class="ao-container">
      
      <div class="ao-logo">
        <Logo />
      </div>

      <div class="ao-middle">
        <NavMenu />
      </div>

      <div class="ao-right">
        <SearchBox />
        <nav class="ao-nav-right">

          <img
            class="nav-icon"
            src="https://stn-atasun.mncdn.com/Content/img/header/account.svg?v=r7n1d380"
            alt="user"
          />

          <img
            class="nav-icon"
            src="https://stn-atasun.mncdn.com/Content/img/header/location.svg?v=r7n1d380"
            alt="location"
          />

          <NuxtLink to="/ProductCard" class="cart-container-link">
            <img
              class="nav-icon"
              src="https://stn-atasun.mncdn.com/Content/img/header/basket.svg?v=r7n1d380"
              alt="cart"
            />
            
            <span v-if="cartStore.totalItems > 0" class="cart-badge">
              {{ cartStore.totalItems }}
            </span>
          </NuxtLink>

        </nav>
      </div>
    </div>
  </header>
</template>

<script setup>
import { onMounted } from 'vue';
// Store dosyasını çağırıyoruz
import { useCartStore } from '@/stores/useCartStore';

const cartStore = useCartStore();

// Header yüklendiğinde (site açıldığında) güncel sepet sayısını çek
onMounted(() => {
  cartStore.fetchCartItems();
});
</script>

<style scoped>
/* Mevcut Header Stillerin (Eğer global css'te değilse buraya ekleyebilirsin) */
/* ... */

/* YENİ EKLENEN STİLLER */

/* Sepet ikonunu kapsayan link */
.cart-container-link {
  position: relative; /* Baloncuk buna göre konumlansın diye */
  display: flex;
  align-items: center;
  text-decoration: none;
}

/* Kırmızı Yuvarlak Baloncuk */
.cart-badge {
  position: absolute;
  top: -5px;     /* Yukarı kaydır */
  right: -8px;   /* Sağa kaydır */
  background-color: #ff6600; /* Atasun Turuncusu */
  color: white;
  font-size: 10px;
  font-weight: bold;
  height: 18px;
  width: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%; /* Tam yuvarlak */
  border: 2px solid white; /* Etrafına beyaz çizgi, şık durur */
  z-index: 10;
}

/* Mevcut ikon stilini koruyoruz */
.nav-icon {
  /* Senin css dosyanında tanımlı olabilir ama garanti olsun diye ekleyebilirsin */
  cursor: pointer;
  margin-left: 15px; 
}
</style>