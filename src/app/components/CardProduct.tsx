
// app/page.tsx (ou pages/index.tsx para projetos com Pages Router)
import { ProductCard } from '@/app/components/ProductCard';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShoppingBag } from '@fortawesome/free-solid-svg-icons';

export default function HomeProduct() {
  const products = [
    {
      id: 1,
      imageSrc: '/imag/praia.jpg', // Certifique-se de que a imagem está na pasta public/images
      productName: 'VESTIDO JUSTO GABRIEL...',
      price: 413.90,
      installments: {
        count: 6,
        amount: 68.98,
      },
      colorOptions: ['#000000'], // Preto
    },
    {
      id: 2,
      imageSrc: '/imag/blusa.jpg', // Certifique-se de que a imagem está na pasta public/images
      productName: 'VESTIDO JUSTO DECOTE ...',
      price: 360.90,
      installments: {
        count: 6,
        amount: 60.15,
      },
      colorOptions: ['#8B4513'], // Marrom
    },
    {
      id: 3,
      imageSrc: '/imag/blusa.jpg', // Certifique-se de que a imagem está na pasta public/images
      productName: 'VESTIDO JUSTO BALONE ...',
      price: 45.00, // Preço não visível na imagem, então deixei como 0
      installments: {
        count: 10,
        amount: 70.00,
      },
      // colorOptions: [], // Sem opções de cor visíveis
    },
    {
      id: 4,
      imageSrc: '/imag/praia.jpg', // Certifique-se de que a imagem está na pasta public/images
      productName: 'VESTIDO FLOWER GLAM ...',
      price: 55.00, // Preço não visível na imagem
      installments: {
        count: 7,
        amount: 45.00,
      },
      // colorOptions: [], // Sem opções de cor visíveis
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Barra de Filtro e Ordenar Por */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-2">
          {/* Ícone de filtro, pode ser um SVG ou um componente de ícone do shadcn/ui */}
          <span className="text-gray-600">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01.293.707L15 13.586V19a1 1 0 01-1 1h-4a1 1 0 01-1-1v-5.414l-4.707-4.707A1 1 0 013 6.586V4z"
              />
            </svg>
          </span>
          <span className="text-sm font-semibold text-gray-700 uppercase">FILTRAR</span>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-sm font-semibold text-gray-700 p-4 uppercase">ORDENAR POR:</span>
          {/* Pode ser um componente Select do shadcn/ui aqui */}
        </div>
      </div>
        
      {/* Grade de Cards de Produtos */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
        
      </div>
    </div>
  );
}