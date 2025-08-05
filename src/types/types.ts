
// src/types.ts

// Interface para um item no carrinho de compras
export interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

// Interface para o contexto do carrinho
export interface CartContextType {
  cartItems: CartItem[];
  addItemToCart: (itemToAdd: Omit<CartItem, 'quantity'>) => void; // itemToAdd não precisa ter 'quantity' inicialmente
  removeItemFromCart: (itemId: number) => void;
  // Você pode adicionar mais funções aqui, como updateItemQuantity, clearCart, etc.
}

// Interface para as props do componente SearchBar
export interface SearchBarProps {
  onClose: () => void;
}