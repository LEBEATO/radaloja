
// src/components/SearchBar/SearchBar.tsx
import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTimes, faSearch } from '@fortawesome/free-solid-svg-icons';
import { SearchBarProps } from '@/types/types'; // Importa a tipagem das props

export default function SearchBar({ onClose }: SearchBarProps) { // Define o tipo das props
  const [searchTerm, setSearchTerm] = useState<string>(''); // Tipa o estado como string

  const handleSearch = (e: React.FormEvent) => { // Tipa o evento do formulário
    e.preventDefault();
    console.log("Procurando por:", searchTerm);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-zinc-200 z-40 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="flex justify-end mb-4">
          <button onClick={onClose} className="text-gray-600 focus:outline-none">
            <FontAwesomeIcon icon={faTimes} className="h-8 w-8" />
          </button>
        </div>
        <form onSubmit={handleSearch} className="flex items-center border-b-2 border-gray-400 pb-2">
          <input
            type="text"
            placeholder="O que você está procurando?"
            className="flex-grow text-xl p-2 focus:outline-none"
            value={searchTerm}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)} // Tipa o evento de mudança
          />
          <button type="submit" className="text-gray-600 ml-2 focus:outline-none">
            <FontAwesomeIcon icon={faSearch} className="h-6 w-6" />
          </button>
        </form>
        <p className="text-gray-500 text-sm mt-4 text-center">Digite sua busca e pressione Enter.</p>
      </div>
    </div>
  );
}