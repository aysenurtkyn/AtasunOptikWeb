<template>
  <div class="product-page-wrapper" v-if="product">
    <nav class="breadcrumb-nav">
      <NuxtLink to="/">Anasayfa</NuxtLink> / 
      <NuxtLink to="/">Güneş Gözlüğü</NuxtLink> / 
      <span>{{ product.name }}</span>
    </nav>

    <div class="product-main-container">
      <div class="product-visuals">
        <div class="main-image-wrapper">
          <span class="badge-polarize">Polarize</span>
          
          <button class="nav-arrow left" @click="prevImage">&#10094;</button>
          
          <img :src="currentImage" :alt="product.name" class="main-img" />
          
          <button class="nav-arrow right" @click="nextImage">&#10095;</button>
        </div>

        <div class="thumbnail-slider">
          <div 
            v-for="(img, index) in productImages" 
            :key="index" 
            class="thumb" 
            :class="{ active: activeImageIndex === index }"
            @click="setImage(index)"
          >
            <img :src="img" />
          </div>
        </div>
        <button class="online-dene-btn">Online Dene</button>
      </div>

      <div class="product-info-panel">
        <div class="brand-row">
          <h1 class="brand-title">{{ product.name }}</h1>
          <div class="action-icons">
            <span class="icon-share"><i class="fa-solid fa-share-nodes"></i></span>
            <span class="icon-wishlist"><i class="fa-regular fa-heart"></i></span>
          </div>
        </div>
        
        <p class="product-status">✓ Orijinal Lisanslı Ürün</p>
        
        <div class="price-section">
          <span class="current-price">{{ product.price.toLocaleString() }} TL</span>
        </div>

        <div class="info-banner">
          <p>🔥 Bu güneş gözlüğü şu anda 44 kişinin sepetinde ve her an tükenebilir.</p>
        </div>

        <div class="main-buttons">
          <button class="btn-sepet" @click="handleAddToCart">Sepete Ekle</button>
          <button class="btn-hemen-al">Hemen Al</button>
        </div>

        <div class="maintenance-box">
          Güneş gözlükleriniz için mağazalarımızdaki ücretsiz bakım hizmetimizden faydalanabilirsiniz.
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useCartStore } from '@/stores/useCartStore';

const route = useRoute();
const cartStore = useCartStore();

const product = ref(null);
const activeImageIndex = ref(0); 

// Sabit Ürün Listesi (Veritabanından çekene kadar burayı kullanıyoruz)
const products = [
  { id: 1, name: "Ray-Ban RB2289", price: 4299, image: "https://stn-atasun.mncdn.com/mnresize/450/450/Content/media/ProductImg/original/gu036702-rb-0rb2289-1404r5-6319135-638733467182068184.png" },
  { id: 2, name: "Burberry BE4441U", price: 3799, image: "https://stn-atasun.mncdn.com/mnresize/450/450/Content/media/ProductImg/original/gu036674-0be4441u-414673-5219140-638733472574173814.png" },
  { id: 3, name: "Versace VE4361", price: 4599, image: "https://stn-atasun.mncdn.com/mnresize/450/450/Content/media/ProductImg/original/gu036622-0ve4361-gb187-5318140-638550848024961076.png" },
  { id: 4, name: "Vogue TKY51N", price: 6599, image: "https://stn-atasun.mncdn.com/mnresize/450/450/Content/media/ProductImg/original/gu036621-0ve4361-521773-5318140-638550839580334716.png" },
  { id: 5, name: "Prada VH0061G", price: 9099, image: "https://stn-atasun.mncdn.com/mnresize/800/800/Content/media/ProductImg/original/gu036300-0pr-17ws-1425s0-4920145-638198372678209269.png" }
];

// Slider için aynı resmi 3 kez tekrar eden liste
const productImages = computed(() => {
  if (!product.value) return [];
  return [
    product.value.image, 
    product.value.image, 
    product.value.image
  ];
});

// Aktif resmi getiren hesaplama
const currentImage = computed(() => productImages.value[activeImageIndex.value]);

// Slider Fonksiyonları
const nextImage = () => {
  activeImageIndex.value = (activeImageIndex.value + 1) % productImages.value.length;
};

const prevImage = () => {
  activeImageIndex.value = (activeImageIndex.value - 1 + productImages.value.length) % productImages.value.length;
};

const setImage = (index) => {
  activeImageIndex.value = index;
};

// ---  Sepete Ekleme Fonksiyonu ---
const handleAddToCart = () => {
  if (product.value) {
    cartStore.addToCart(product.value);
  }
};

onMounted(() => {
  const id = Number(route.query.id); 
  if (id) {
    product.value = products.find((p) => p.id === id);
  }
});
</script>

<style scoped>
.product-page-wrapper { max-width: 1250px; margin: 140px auto 40px; padding: 0 20px; }
.product-main-container { display: flex; gap: 40px; }

/* Visuals / Slider */
.product-visuals { flex: 1.2; }
.main-image-wrapper { 
  position: relative; border: 1px solid #eee; padding: 20px; 
  display: flex; align-items: center; justify-content: center; min-height: 400px;
}
.main-img { max-width: 100%; height: auto; transition: opacity 0.3s ease; }

.badge-polarize { position: absolute; top: 15px; right: 15px; color: #ff6600; font-weight: bold; }

.nav-arrow {
  position: absolute; top: 50%; transform: translateY(-50%);
  background: white; border: 1px solid #ddd; border-radius: 50%;
  width: 40px; height: 40px; cursor: pointer; z-index: 5;
}
.left { left: 10px; } .right { right: 10px; }

.thumbnail-slider { display: flex; gap: 10px; margin-top: 15px; justify-content: center; }
.thumb { 
  width: 70px; height: 50px; border: 1px solid #eee; cursor: pointer; 
  padding: 5px; opacity: 0.6; transition: 0.3s;
}
.thumb.active { border-color: #ff6600; opacity: 1; }
.thumb img { width: 100%; height: 100%; object-fit: contain; }

.online-dene-btn {
  margin-top: 20px; background: #ff6600; color: white;
  border: none; padding: 10px 30px; border-radius: 20px; font-weight: bold; cursor: pointer;
}

/* Info Panel */
.product-info-panel { flex: 1; }
.brand-title { font-size: 24px; font-weight: bold; color: #333; }
.price-section { font-size: 32px; font-weight: bold; color: #222; margin: 15px 0; }
.info-banner { background: #fff5f0; padding: 10px; border-radius: 5px; color: #d32f2f; font-size: 13px; }

.main-buttons { display: flex; gap: 15px; margin: 25px 0; }
.btn-sepet { flex: 1; background: #2e7d32; color: white; border: none; padding: 16px; border-radius: 4px; font-weight: bold; cursor: pointer; }
.btn-hemen-al { flex: 1; background: #ff6600; color: white; border: none; padding: 16px; border-radius: 4px; font-weight: bold; cursor: pointer; }

.maintenance-box { background: #f9f9f9; padding: 15px; border-radius: 4px; font-size: 13px; color: #666; line-height: 1.5; }
</style>