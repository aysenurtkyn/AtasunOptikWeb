// stores/useAuthStore.ts
import { defineStore } from 'pinia'
import { 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword, // Giriş yapmak için lazım
    signOut // Çıkış yapmak için lazım
} from 'firebase/auth'
import { doc, setDoc, getDoc } from 'firebase/firestore'
import { auth, db } from '../../firebase' // Yolunu kendine göre ayarla (örn: '../firebase')
import type { IUser } from '../../types'

export const useAuthStore = defineStore('authStore', {
  state: () => ({
    user: null as IUser | null,
    loading: false // Yükleniyor animasyonu için
  }),
  actions: {
    // --- KAYIT OL (REGISTER) ---
    async registerUser(userData: { email: string; password: string; fullName: string }) {
      this.loading = true
      try {
        const userCredential = await createUserWithEmailAndPassword(auth, userData.email, userData.password)
        const firebaseUser = userCredential.user

        // Kullanıcıyı veritabanına kaydet
        const newUser: IUser = {
            uid: firebaseUser.uid,
            email: userData.email,
            fullName: userData.fullName
        }

        await setDoc(doc(db, 'users', firebaseUser.uid), newUser)
        this.user = newUser
        alert("Üyelik başarıyla oluşturuldu!")
      } catch (e: any) {
        console.error("Kayıt hatası:", e)
        alert("Hata: " + e.message)
        throw e // Hatayı sayfaya fırlat ki orada yakalayalım
      } finally {
        this.loading = false
      }
    },

    // --- GİRİŞ YAP (LOGIN) ---
    async loginUser(credentials: { email: string; password: string }) {
      this.loading = true
      try {
        // 1. Firebase Auth ile giriş yap
        const userCredential = await signInWithEmailAndPassword(auth, credentials.email, credentials.password)
        const firebaseUser = userCredential.user

        // 2. Veritabanından kullanıcı bilgilerini (Ad Soyad vb.) çek
        const userDocRef = doc(db, 'users', firebaseUser.uid)
        const userDocSnap = await getDoc(userDocRef)

        if (userDocSnap.exists()) {
            this.user = userDocSnap.data() as IUser
        } else {
            // Veritabanında yoksa auth bilgisinden oluştur
            this.user = {
                uid: firebaseUser.uid,
                email: firebaseUser.email!,
                fullName: firebaseUser.displayName || 'Kullanıcı'
            }
        }

        alert("Giriş Başarılı!")
      } catch (e: any) {
        console.error("Giriş hatası:", e)
        alert("Giriş başarısız: " + e.message)
        throw e
      } finally {
        this.loading = false
      }
    },

    // --- ÇIKIŞ YAP (LOGOUT) ---
    async logoutUser() {
        await signOut(auth)
        this.user = null
        window.location.reload() // Sayfayı yenilemek temiz bir çıkış sağlar
    }
  }
})