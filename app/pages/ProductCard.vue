<template>
  <div class="cart-page-wrapper">
    <div class="cart-container">
      <div class="cart-left">
        <div class="cart-header">
          <h3>Ürün</h3>
          <h3></h3>
          <h3>Adet</h3>
          <h3>Fiyat</h3>
          <h3>Toplam</h3>
          <h3></h3>
        </div>

        <div class="cart-item">
          <img 
            src="https://stn-atasun.mncdn.com/mnresize/450/450/Content/media/ProductImg/original/gu036622-0ve4361-gb187-5318140-638550848024961076.png?v=r7n1d369" 
            class="product-img-card" 
            alt="product"
          />

          <div class="product-info-card">
            <a class="product-name-card">INESTA POLARIZED IP PRSS135</a>
            <p class="product-code-card">IP PRSS135 193 53*18*145</p>
          </div>

          <div class="product-qty">
            <select>
              <option>1</option>
              <option>2</option>
              <option>3</option>
            </select>
          </div>

          <div class="product-price-card">1.699 TL</div>
          <div class="product-total-card">1.699 TL</div>

          <div class="product-actions">
            <span class="delete"><i class="fa-solid fa-trash"></i></span>
            <span class="fav"><i class="fa-regular fa-heart"></i></span>
          </div>
        </div>

        <p class="item-count">Sepetinizde toplam 1 ürün var.</p>
      </div>

      <div class="cart-right">
        <h3>Sepet Özeti</h3>

        <div class="summary-row">
          <span>Tutar</span>
          <span>1.699 TL</span>
        </div>

        <div class="summary-row">
          <span>Kargo Bedeli</span>
          <span>49,00 TL</span>
        </div>

        <div class="summary-total">
          <span>Toplam Tutar</span>
          <span>1.748,00 TL</span>
        </div>

        <button class="checkout-btn">SATIN AL</button>

        <div class="coupon">Kupon kodunu giriniz.</div>
      </div>
    </div>
  </div>
</template>

<script setup>
// Nuxt 3/4'te bileşenler (Header/Footer) Layout'tan gelir.
// Manuel importları ve components: {} bloğunu sildik.
</script>

<style scoped>
/* Header altına girmemesi için üst boşluk ekledik */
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

/* Mevcut CSS sınıfların burada devam edebilir... */
</style>