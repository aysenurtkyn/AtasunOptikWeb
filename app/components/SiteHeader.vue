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

  <NuxtLink to="/ProductCard">
  <img
    class="nav-icon"
    src="https://stn-atasun.mncdn.com/Content/img/header/basket.svg?v=r7n1d380"
    alt="cart"
  />
</NuxtLink>

        </nav>
      </div>
    </div>
  </header>
</template>

<script setup>

</script>