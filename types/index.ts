// types/index.ts

// 1. Ürün Veri Tipi
export interface IProduct {
  id?: string;
  name: string;
  description: string;
  price: number;
  image: string;
}


export interface ICartItem extends IProduct {
  quantity: number;
  userId: string;   
  productId: string; 
}

// 3. Kullanıcı Veri Tipi
export interface IUser {
  uid: string;
  email: string;
  fullName: string;
}

// 4. Kategori Tipi (Store'da hata vermemesi için)
export interface ICategory {
  id: string;
  name: string;
}