
'use client';
// src/components/Header/Header.tsx
import React, { useState, useContext } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faSearch, faShoppingBag, faTimes } from '@fortawesome/free-solid-svg-icons';
import Link from 'next/link'; // Importa o componente Link do Next.js para navegação
import SearchBar from './SearchBar';
import { CartContext } from '@/types/CartContext';
import { CartContextType } from '@/types/types';
import { LogoutButton } from '@/components/logout-button';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);

  const { cartItems } = useContext(CartContext) as CartContextType;

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
  };

  const cartItemCount: number = cartItems.reduce((total, item) => total + item.quantity, 0);

  // Exemplo de estado de autenticação (você pode substituir isso pela sua lógica de auth)
  const isAuthenticated = false; // Mude para 'true' para testar o LogoutButton

  return (
    <header className="bg-white shadow-sm py-6 px-6  md:py-10 md:px-6 flex items-center justify-between relative z-50">
      {/* Seção Esquerda: Menu Hambúrguer */}
      <div className="flex items-center md:hidden">
        <button onClick={toggleMenu} className="text-gray-900 focus:outline-none">
          <FontAwesomeIcon icon={faBars} className="h-6 w-6" />
        </button>
      </div>

      {/* Seção Central: Logo/Texto "Mamô" */}
      <div className="flex-grow flex justify-center">
        <h1 className="text-2xl md:text-4xl sm:text-4xl font-bold text-gray-800 tracking-wider" style={{ fontFamily: 'Georgia, serif' }}>
          Mamô
        </h1>
      </div>

      {/* Ícones e Botões de Ação */}
      <div className="flex px-2 md:px-6 sm:px-6 items-center space-x-4">
        <button onClick={toggleSearch} className="p-2 text-gray-700 hover:text-gray-950 focus:outline-none">
          <FontAwesomeIcon icon={faSearch} className="h-7 w-7" />
        </button>
        
        {/* Adiciona a lógica condicional para exibir Login ou Logout */}
        {isAuthenticated ? (
        <LogoutButton />
        ) : (
          // Botão de Login com link para a página de cadastro
          <Link href="/auth/login">
            <button className="text-sm md:text-2xl sm:text-2xl text-gray-700 font-semibold hover:text-gray-950 focus:outline-none">
              Login
            </button>
          </Link>
        )}
        
        <button className="text-gray-700 hover:text-gray-900 focus:outline-none relative">
          <FontAwesomeIcon icon={faShoppingBag} className="h-6 w-6" />
          {cartItemCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs  rounded-full h-4 w-4 flex items-center justify-center">
              {cartItemCount}
            </span>
          )}
        </button>
      </div>

      {/* Overlay Escuro (quando o menu está aberto) */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black opacity-50 z-20"
          onClick={toggleMenu}
        ></div>
      )}

      {/* Menu Lateral (Sidebar) */}
      <div
        className={`fixed top-0 left-0 h-full bg-white w-64 shadow-lg transform transition-transform duration-300 ease-in-out z-30 ${
          isMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-4 border-b flex justify-between items-center">
          <h2 className="text-xl font-semibold">Menu</h2>
          <button onClick={toggleMenu} className="text-gray-700 focus:outline-none">
            <FontAwesomeIcon icon={faTimes} className="h-6 w-6" />
          </button>
        </div>
        <nav className="mt-4">
          <ul>
            <li>
              <a href="#" className="block py-2 px-4 text-gray-800 hover:bg-gray-200" onClick={toggleMenu}>
                Início
              </a>
            </li>
            <li>
              <a href="#" className="block py-2 px-4 text-gray-800 hover:bg-gray-200" onClick={toggleMenu}>
                Moda
              </a>
            </li>
            <li>
              <a href="#" className="block py-2 px-4 text-gray-800 hover:bg-gray-200" onClick={toggleMenu}>
                Sobre Nós
              </a>
            </li>
            <li>
              <a href="#" className="block py-2 px-4 text-gray-800 hover:bg-gray-200" onClick={toggleMenu}>
                Contato
              </a>
            </li>
          </ul>
        </nav>
      </div>
      {/* Componente da Barra de Busca */}
      {isSearchOpen && <SearchBar onClose={toggleSearch} />}
    </header>
  );
}