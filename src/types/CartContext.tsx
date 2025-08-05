
// src/contexts/CartContext.ts
import React, { createContext, useState, ReactNode } from 'react'; // Adiciona ReactNode
import { CartItem, CartContextType } from '@/types/types'; // Importa as tipagens

// 1. Cria o Contexto
// Fornece um valor padrão que corresponde à interface, ou undefined para indicar que será preenchido pelo Provider.
// É comum usar undefined e depois fazer um cast as CartContextType ou verificar no useContext.
export const CartContext = createContext<CartContextType | undefined>(undefined);

// 2. Cria o Provedor do Contexto
// Define o tipo para as props do provedor (normalmente children)
interface CartProviderProps {
  children: ReactNode;
}

export const CartProvider = ({ children }: CartProviderProps) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([ // Tipa o estado como um array de CartItem
    { id: 1, name: 'Camiseta Básica', price: 29.90, quantity: 2 },
    { id: 2, name: 'Calça Jeans', price: 89.90, quantity: 1 },
  ]);

  const addItemToCart = (itemToAdd: Omit<CartItem, 'quantity'>) => { // Tipa o item a ser adicionado
    setCartItems((prevItems: CartItem[]) => { // Tipa prevItems
      const existingItem = prevItems.find((item) => item.id === itemToAdd.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === itemToAdd.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prevItems, { ...itemToAdd, quantity: 1 }];
      }
    });
  };

  const removeItemFromCart = (itemId: number) => { // Tipa o itemId
    setCartItems((prevItems: CartItem[]) => prevItems.filter((item) => item.id !== itemId));
  };

  // O valor fornecido pelo contexto deve corresponder à CartContextType
  const contextValue: CartContextType = {
    cartItems,
    addItemToCart,
    removeItemFromCart,
  };

  return (
    <CartContext.Provider value={contextValue}>
      {children}
    </CartContext.Provider> // Corrige o nome do Provedor para CartContext.Provider
  )
};