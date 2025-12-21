<template>
  <div>
    <MainContent />
    
    <section class="container my-3">
      <div class="row g-4">
        <div v-for="product in productStore.products" :key="product.id" class="col-md-3">
           <ProductCard :product="product" />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const productStore = useProductStore();
onMounted(() => {
  productStore.fetchProducts();
});
</script>