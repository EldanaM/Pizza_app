export interface Pizza {
  id: number;
  name: string;
  description: string;
  price: number;
  rating: number;
}

export interface CartItem extends Pizza {
  quantity: number;
}

export interface User {
  login: string;
  isAdmin: boolean;
}