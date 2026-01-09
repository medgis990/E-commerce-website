
export interface Product {
  id: string;
  name: string;
  category: 'Supplements' | 'Skincare' | 'Equipment' | 'Personal Care';
  price: number;
  description: string;
  image: string;
  rating: number;
  benefits: string[];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}

export enum ViewState {
  HOME = 'HOME',
  SHOP = 'SHOP',
  PRODUCT_DETAIL = 'PRODUCT_DETAIL',
  CHECKOUT = 'CHECKOUT'
}
