export interface AppUser {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'User';
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
}
