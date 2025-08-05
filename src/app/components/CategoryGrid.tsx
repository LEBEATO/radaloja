
// src/app/components/CategoryGrid/CategoryGrid.tsx
"use client"; // If ImageOverlayCard uses 'use client' or if this component itself needs interactivity

import React from 'react';
import { ImageOverlayCard } from "../components/ImageOverlayCard";// Adjust path as needed

export function CategoryGrid() {
  // Define your category data here
  const categories = [
    {
      image: "/imag/modelo.webp",
      altText: "Mulher com roupa plus size",
      title: "PLUS SIZE",
      href: "/categorias/plus-size",
    },
    {
      image: "/imag/praia.jpg",
      altText: "Mulher com blusa de manga comprida",
      title: "BLUSAS",
      href: "/categorias/blusas",
    },
    {
      image: "/imag/calça.jpg",
      altText: "Mulher com calça de sarja",
      title: "CALÇAS",
      href: "/categorias/calcas",
    },
    {
      image: "/imag/pria1.jpg",
      altText: "Mulher com shorts de couro",
      title: "SHORTS",
      href: "/categorias/shorts",
    },
    {
      image: "/imag/camisa.png",
      altText: "Mulher com saia de renda preta",
      title: "SAIAS",
      href: "/categorias/saias",
    },
    {
      image: "/imag/pria1.jpg",
      altText: "Mulher com vestido longo marrom",
      title: "VESTIDOS",
      href: "/categorias/vestidos",
    },
  ];

  return (
    <section className="container mx-auto px-4 py-16">
      <h2 className=" font-bold text-center mb-12 text-gray-800 dark:text-white relative">
        <span className="relative z-10 text-2xl sm:text-4xl md:text-4xl lg:text-4xl bg-gray-300 dark:bg-gray-900 px-4 ">CATEGORIAS</span>
        <div className="absolute inset-x-0 top-1/2 h-px bg-gray-400 dark:bg-gray-700 -translate-y-1/2"></div>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category, index) => (
          <ImageOverlayCard
            key={index} // Use a unique key, like category.href or category.title
            image={category.image}
            altText={category.altText}
            title={category.title}
            buttonHref={category.href} description={''} buttonText={''}          />
        ))}
      </div>
    </section>
  );
}