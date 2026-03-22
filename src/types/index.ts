export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  thumbnail: string;
  category: string;
  rating: number;
  stock: number;
  brand: string;
  images: string[];
}

export interface CartItem extends Product {
  quantity: number;
}
