
// app/page.tsx
import { ImageOverlayCard } from "@/app/components/ImageOverlayCard"; 

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-2 overflow-hidden bg-gray-100 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        <h2 className=" font-bold text-center mb-12 text-gray-800 dark:text-white relative">
        <span className="relative z-10 text-2xl sm:text-4xl md:text-4xl lg:text-4xl bg-gray-300 dark:bg-gray-900 px-4">Modelos em ofertas.</span>
        <div className="absolute inset-x-0 top-1/2 h-px bg-gray-400 dark:bg-gray-700 -translate-y-1/2"></div>
      </h2>


        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ImageOverlayCard
            image="/imag/calça.jpg" // Garanta que esta imagem exista em sua pasta public/images
            altText="Montanhas majestosas ao pôr do sol"
            title="Conquiste os Picos"
            description="Embarque em uma jornada épica por cordilheiras deslumbrantes.Linda calça para aventuras."
            buttonText="Começar a Escalar"
            buttonHref="/mountains"
          />

          <ImageOverlayCard
            image="/imag/blusa.jpg" // Garanta que esta imagem exista em sua pasta public/images
            altText="Floresta densa com luz solar filtrando"
            title="Passeie por Bosques Antigos"
            description="Perca-se na tranquilidade de florestas antigas. Uma fuga perfeita."
            buttonText="Explorar Trilhas"
            buttonHref="/forests"
          />

          <ImageOverlayCard
            image="/imag/praia.jpg" // Garanta que esta imagem exista em sua pasta public/images
            altText="Praia tropical com água azul cristalina"
            title="Relaxe à Beira-Mar"
            description="Descontraia em praias intocadas, onde o sol beija o mar."
            buttonText="Encontre Sua Praia"
            buttonHref="/beaches"
          />
        </div>
      </div>
    </main>
  );
}