export interface ShoppingListItem {
  id: number;
  name: string;
  quantity: number;
  notes?: string;
  category?: string;
  image?: string;
  dateAdded?: string;
}

export interface User {
  id: number;
  email: string;
  password: string;
  name: string;
  surname: string;
  cellNumber: string;
}

export interface ShoppingItem {
  id: number;
  name: string;
  quantity: number;
  purchased: boolean;
}

export interface APIResponse<T> {
  data: T;
  message?: string;
  error?: string;
}