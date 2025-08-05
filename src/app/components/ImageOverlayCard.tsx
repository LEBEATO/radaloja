
// components/ImageOverlayCard.tsx
"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Button } from "@/components/ui/button";
import { FaArrowRight } from 'react-icons/fa';
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi
} from "@/components/ui/carousel"

interface ImageOverlayCardProps {
  image: string;
  altText: string;
  title: string;
  description: string;
  buttonText: string;
  buttonHref: string;
  className?: string;
}

export function ImageOverlayCard({
  image,
  altText,
  title,
  description,
  buttonText,
  buttonHref,
  className,
}: ImageOverlayCardProps) {
  const [api, setApi] = useState<CarouselApi>();
  const autoplayIntervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!api) {
      return;
    }

    const startAutoplay = () => {
      // Para o autoplay existente, se houver
      if (autoplayIntervalRef.current) {
        clearInterval(autoplayIntervalRef.current);
      }
      // Inicia um novo autoplay
      autoplayIntervalRef.current = setInterval(() => {
        api.scrollNext();
      }, 3000); // Avança a imagem a cada 3 segundos
    };

    const stopAutoplay = () => {
      if (autoplayIntervalRef.current) {
        clearInterval(autoplayIntervalRef.current);
      }
    };

    // Obtenha o nó do DOM do carrossel
    const carouselElement = api.containerNode();
    if (carouselElement) {
      carouselElement.addEventListener('mouseenter', startAutoplay);
      carouselElement.addEventListener('mouseleave', stopAutoplay);
    }
    
    // Cleanup: limpa o intervalo e os listeners quando o componente é desmontado
    return () => {
      stopAutoplay();
      if (carouselElement) {
        carouselElement.removeEventListener('mouseenter', startAutoplay);
        carouselElement.removeEventListener('mouseleave', stopAutoplay);
      }
    };
  }, [api]);

  return (
    <div className={cn(
      "relative w-full h-[400px] rounded-lg shadow-lg overflow-hidden overflow-x-hidden group",
      className
    )}>
      <Carousel
        opts={{ loop: true }}
        setApi={setApi} // Adicione esta linha para obter a API do carrossel
        className="w-full h-full"
      >
        <CarouselContent className="h-full">
          {Array.from({ length: 4 }).map((_, index) => (
            <CarouselItem key={index}>
              <div className="h-full">
                <Card className="h-full">
                  <CardContent className="relative flex items-center justify-center p-6 aspect-square">
                    <Image
                      src={image}
                      alt={altText}
                      fill
                      priority
                      className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105 z-10"
                    />
                    
                    <div className="absolute inset-0 bg-black opacity-50 group-hover:opacity-60 transition-opacity duration-300 rounded-lg z-15" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center z-20">
                      <h2 className="text-white text-3xl md:text-4xl font-bold mb-4 drop-shadow-lg leading-tight">
                        {title}
                      </h2>
                      <p className="text-white text-lg md:text-xl mb-6 max-w-prose drop-shadow-md">
                        {description}
                      </p>
                      <Button
                        asChild
                        variant="secondary"
                        size="lg"
                        className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full shadow-lg transition-all duration-300 ease-in-out"
                      >
                        <a href={buttonHref} className="flex items-center">
                          {buttonText} <FaArrowRight className="ml-2" />
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
}