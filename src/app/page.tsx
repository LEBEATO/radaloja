'use client'

import { CategoryGrid } from "./components/CategoryGrid";
import Header from "./components/Header";
import HomePage from "./components/HomePage";
import { CartProvider } from "@/types/CartContext";
import { ImageOverlayCard } from "./components/ImageOverlayCard";
import HomeProduct from "./components/CardProduct";

export default function Home() {
  return (
    
     <main>
       <CartProvider >
       <Header />
        
        <ImageOverlayCard
          image="/imag/pria1.jpg"
          altText="Imagem de exemplo"
          title="Título do Card"
          description="Descrição do card com informações relevantes."
          buttonText="Saiba Mais"
          buttonHref="/detalhes"
          />

        <HomePage />
        <CategoryGrid />
        <HomeProduct />
       </CartProvider>
    </main>
    
  );
}
