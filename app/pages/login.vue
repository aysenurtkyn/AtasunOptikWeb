<template>
  <div class="login-container">
    <div class="login-box">
      <div class="tab">
        <button 
          class="tab-btn" 
          :class="{ active: activeTab === 'login' }" 
          @click="activeTab = 'login'"
        >
          GİRİŞ YAP
        </button>
        <button 
          class="tab-btn" 
          :class="{ active: activeTab === 'register' }" 
          @click="activeTab = 'register'"
        >
          ÜYE OL
        </button>
      </div>

      <form v-if="activeTab === 'login'" class="form" @submit.prevent="handleLogin">
        <div class="form-group">
          <input v-model="loginEmail" type="email" placeholder="E-posta adresiniz" required />
        </div>
        <button type="submit" class="submit-btn">Devam Et</button>
      </form>

      <form v-else class="form" @submit.prevent="handleRegister">
        <div class="form-group">
          <input v-model="registerForm.fullName" type="text" placeholder="Ad Soyad" required />
        </div>
        <div class="form-group">
          <input v-model="registerForm.email" type="email" placeholder="E-posta" required />
        </div>
        <div class="form-group">
          <input v-model="registerForm.password" type="password" placeholder="Şifre" required />
        </div>
        <button type="submit" class="submit-btn" :disabled="authStore.loading">
          {{ authStore.loading ? 'Kaydediliyor...' : 'Üye Ol' }}
        </button>
      </form>
      
      <div class="back-home">
        <NuxtLink to="/">← Mağazaya Geri Dön</NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * NOT: definePageMeta layout: 'auth' kaldırıldı. 
 * Böylece layouts/default.vue (Header/Footer) otomatik yüklenecek.
 */

// 1. Store Bağlantısı
const authStore = useAuthStore();

// 2. Form Durumları
const activeTab = ref('login');
const loginEmail = ref('');
const registerForm = reactive({
  fullName: '',
  email: '',
  password: '',
  uid: Date.now().toString()
});

// 3. Kayıt Olma Fonksiyonu
const handleRegister = async () => {
  try {
    await authStore.registerUser({ ...registerForm });
    // Başarılı ise login sekmesine atabilirsin
    activeTab.value = 'login';
    alert("Üyeliğiniz başarıyla oluşturuldu!");
  } catch (error) {
    console.error("Kayıt hatası:", error);
  }
};

// 4. Giriş Yapma Fonksiyonu
const handleLogin = () => {
  console.log("Giriş denemesi:", loginEmail.value);
  // Buraya authStore içindeki login fonksiyonunu ekleyebilirsin
};
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 80vh; /* Kutuyu biraz daha aşağı çekmek için artırıldı */
  padding: 100px 20px 40px; /* Üstten 100px boşluk bırakıldı (Header yüksekliğine göre ayarla) */
  background-color: #f9f9f9;
  margin-top: 20px; /* Ekstra garanti boşluk */
}

.login-box {
  background: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 400px;
}

.tab {
  display: flex;
  margin-bottom: 25px;
  border-bottom: 1px solid #ddd;
}

.tab-btn {
  flex: 1;
  padding: 12px;
  background: none;
  border: none;
  cursor: pointer;
  font-size: 14px;
  color: #666;
  transition: all 0.3s;
}

.tab-btn.active {
  color: #ff6600;
  border-bottom: 3px solid #ff6600;
  font-weight: bold;
}

.form-group {
  margin-bottom: 15px;
}

input {
  width: 100%;
  padding: 12px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 14px;
}

.submit-btn {
  width: 100%;
  padding: 12px;
  background-color: #ff6600;
  color: white;
  border: none;
  border-radius: 4px;
  font-weight: bold;
  cursor: pointer;
  margin-top: 10px;
}

.submit-btn:hover {
  background-color: #e65c00;
}

.back-home {
  text-align: center;
  margin-top: 20px;
}

.back-home a {
  color: #666;
  text-decoration: none;
  font-size: 13px;
}
</style>