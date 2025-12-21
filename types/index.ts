// types/index.ts

// 1. Ürün Veri Tipi
export interface IProduct {
  id?: string;
  name: string;
  description: string;
  price: number;
  image: string;
}

// 2. Sepet Veri Tipi
export interface ICartItem extends IProduct {
  quantity: number;
}

// 3. Kullanıcı Veri Tipi (Giriş/Kayıt için)
export interface IUser {
  uid: string;
  email: string;
  fullName: string;
}

// 4. İletişim/Mesaj Tipi (Yazma senaryosu için alternatif)
export interface IContactMessage {
  id?: string;
  email: string;
  message: string;
  date: string;
}