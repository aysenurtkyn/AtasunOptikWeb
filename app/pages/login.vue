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
          <input v-model="loginForm.email" type="email" placeholder="E-posta adresiniz" required />
        </div>
        <div class="form-group">
          <input v-model="loginForm.password" type="password" placeholder="Şifreniz" required />
        </div>
        
        <button type="submit" class="submit-btn" :disabled="authStore.loading">
           {{ authStore.loading ? 'Giriş Yapılıyor...' : 'Giriş Yap' }}
        </button>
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
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
// Nuxt auto-import kullandığı için import { useAuthStore } yazmasan da olur ama garanti olsun:
import { useAuthStore } from '@/stores/useAuthStore'

const authStore = useAuthStore();
const router = useRouter(); // Sayfa yönlendirmesi için

// Form Durumları
const activeTab = ref('login');

// Giriş Form Verileri
const loginForm = reactive({
  email: '',
  password: ''
});

// Kayıt Form Verileri
const registerForm = reactive({
  fullName: '',
  email: '',
  password: ''
 
});

// --- KAYIT FONKSİYONU ---
const handleRegister = async () => {
  try {
   
    await authStore.registerUser({ 
        email: registerForm.email.trim(), 
        password: registerForm.password,
        fullName: registerForm.fullName
    });
    
    activeTab.value = 'login';
    alert("Kayıt başarılı! Şimdi giriş yapabilirsiniz.");
    
    // Formu temizle
    registerForm.email = '';
    registerForm.password = '';
    registerForm.fullName = '';
  } catch (error) {
    console.error("Kayıt başarısız.");
  }
};
// --- GİRİŞ FONKSİYONU ---
const handleLogin = async () => {
  try {
    await authStore.loginUser({ 
        email: loginForm.email, 
        password: loginForm.password 
    });
    
    router.push('/'); 
  } catch (error) {
    console.error("Giriş başarısız.");
  }
};
</script>

<style scoped>

.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 80vh;
  padding: 100px 20px 40px;
  background-color: #f9f9f9;
  margin-top: 20px;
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

.submit-btn:disabled {
  background-color: #ffccaa;
  cursor: not-allowed;
}

.submit-btn:hover:not(:disabled) {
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