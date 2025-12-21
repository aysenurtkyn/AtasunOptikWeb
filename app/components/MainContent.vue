<template>
  <div class="productList_container">
    <section class="carousel-section">
      <div id="carouselExampleIndicators" class="carousel slide" data-bs-ride="carousel">
        <div class="carousel-indicators">
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" class="active"></button>
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1"></button>
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2"></button>
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="3"></button>
        </div>
        <div class="carousel-inner">
          <div class="carousel-item active">
            <img src="https://stn-atasun.mncdn.com/Content/img/Unisite/asap-web-1900x600.jpg?v=r7n1d369" class="d-block w-100" alt="Kampanya 1">
          </div>
          <div class="carousel-item">
            <img src="https://stn-atasun.mncdn.com/Content/img/Unisite/brknrbbn.jpg?v=r7n1d380" class="d-block w-100" alt="Kampanya 2">
          </div>
          <div class="carousel-item">
            <img src="https://stn-atasun.mncdn.com/Content/img/Unisite/aksesuar-new-web-banner-1900x600.jpg?v=r7n1d369" class="d-block w-100" alt="Kampanya 3">
          </div>
          <div class="carousel-item">
            <img src="https://stn-atasun.mncdn.com/Content/img/Unisite/vogue-gamze-ercel-webbanner.jpg?v=r7n1d380" class="d-block w-100" alt="Kampanya 4">
          </div>
        </div>
      </div>
    </section>

    <section class="product_carousel_section">
      <div class="product_container_div">
        <h1>İkonik Modeller</h1>
        <div class="slider-container">
          <button class="slider-btn prev" @click="scrollSlider(-1)">&#10094;</button>
          <button class="slider-btn next" @click="scrollSlider(1)">&#10095;</button>

          <div class="slider" ref="productSlider">
            <div class="slide" v-for="item in iconicProducts" :key="item.id">
              <NuxtLink :to="`/ProductDetail?id=${item.id}`">
                <img class="glass_images" :src="item.image" :alt="item.name">
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="katagori-images">
      <h2 class="section-title">Kim için alışveriş yapıyorsun?</h2>
      <div class="image-row">
        <img src="https://stn-atasun.mncdn.com/Content/img/Unisite/anasayfa_kadin_650x300.jpg?v=r7n1d380" alt="Kadın">
        <img src="https://stn-atasun.mncdn.com/Content/img/Unisite/anasayfa_erkek_650x300.jpg?v=r7n1d380" alt="Erkek">
        <img src="https://stn-atasun.mncdn.com/Content/img/Unisite/anasayfa_cocuk_650x300.jpg?v=r7n1d380" alt="Çocuk">
      </div>
    </section>
  </div>
</template>

<script setup>
const productSlider = ref(null);


const iconicProducts = [
  { id: 1, name: "Ray-Ban", image: "https://stn-atasun.mncdn.com/mnresize/450/450/Content/media/ProductImg/original/gu036702-rb-0rb2289-1404r5-6319135-638733467182068184.png" },
  { id: 2, name: "Burberry", image: "https://stn-atasun.mncdn.com/mnresize/450/450/Content/media/ProductImg/original/gu036674-0be4441u-414673-5219140-638733472574173814.png" },
  { id: 3, name: "Versace", image: "https://stn-atasun.mncdn.com/mnresize/450/450/Content/media/ProductImg/original/gu036622-0ve4361-gb187-5318140-638550848024961076.png" },
  { id: 4, name: "Prada", image: "https://stn-atasun.mncdn.com/mnresize/450/450/Content/media/ProductImg/original/gu036621-0ve4361-521773-5318140-638550839580334716.png" },
  { id: 5, name: "Vogue", image: "https://stn-atasun.mncdn.com/mnresize/800/800/Content/media/ProductImg/original/gu036300-0pr-17ws-1425s0-4920145-638198372678209269.png" }
];

const scrollSlider = (direction) => {
  if (productSlider.value) {
    const scrollAmount = 300; 
    productSlider.value.scrollBy({ left: direction * scrollAmount, behavior: 'smooth' });
  }
};
</script>

<style scoped>
/* Sadece slider'ın teknik çalışması için gereken minimum CSS, genel tasarımını etkilemez */
.slider {
  display: flex;
  overflow-x: auto;
  scroll-behavior: smooth;
  gap: 10px;
  scrollbar-width: none;
}
.slider::-webkit-scrollbar {
  display: none;
}
.slide {
  flex: 0 0 auto;
}
</style>