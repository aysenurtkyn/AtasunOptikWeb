<template>
  <div class="auth-layout">
    <header style="text-align: center; padding: 20px;">
       <h2 style="color: #ff6600;">ATASUN OPTİK</h2>
    </header>
    
    <slot /> 
    
    <footer style="text-align: center; margin-top: 50px;">
      <p>Güvenli Giriş Paneli</p>
    </footer>
  </div>
</template>

<style scoped>
.auth-layout {
  background-color: #f4f4f4;
  min-height: 100vh;
}
</style>