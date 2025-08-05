
// components/ProductCard.tsx
import Image from 'next/image';
import { Card, CardContent, CardFooter } from '@/components/ui/card'; // Certifique-se de que o caminho está correto com base na sua configuração do shadcn/ui
import { Button } from '@/components/ui/button'; // Exemplo, se você precisar de botões no card

interface ProductCardProps {
  imageSrc: string;
  productName: string;
  price: number;
  installments: {
    count: number;
    amount: number;
  };
  colorOptions?: string[]; // Opcional, se você quiser incluir opções de cor como na imagem
}

export function ProductCard({
  imageSrc,
  productName,
  price,
  installments,
  colorOptions,
}: ProductCardProps) {
  return (
    <Card className="w-full max-w-sm rounded-lg overflow-hidden shadow-lg">
      <CardContent className="p-0">
        <div className="relative w-full h-80"> {/* Ajuste a altura conforme necessário */}
          <Image
            src={imageSrc}
            alt={productName}
            layout="fill"
            objectFit="cover"
            className="rounded-t-lg"
          />
        </div>
      </CardContent>
      <CardFooter className="flex flex-col items-start p-4">
        <h3 className="text-base font-semibold text-gray-800 mb-1 line-clamp-1">
          {productName}
        </h3>
        <p className="text-lg font-bold text-gray-900 mb-1">
          R$ {price.toFixed(2).replace('.', ',')}
        </p>
        <p className="text-sm text-gray-600 mb-3">
          {installments.count}X R$ {installments.amount.toFixed(2).replace('.', ',')}
        </p>

        {colorOptions && colorOptions.length > 0 && (
          <div className="flex space-x-2 mt-2">
            {colorOptions.map((color, index) => (
              <span
                key={index}
                className="w-5 h-5 rounded-full border border-gray-300"
                style={{ backgroundColor: color }}
                title={color === '#000000' ? 'Preto' : color === '#8B4513' ? 'Marrom' : color} // Exemplo de tooltip
              ></span>
            ))}
          </div>
        )}
      </CardFooter>
    </Card>
  );
}