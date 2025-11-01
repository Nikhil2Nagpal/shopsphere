import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Star } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  return (
    <Card className="w-full max-w-sm rounded-xl overflow-hidden shadow-lg transition-transform transform hover:-translate-y-1 hover:shadow-2xl duration-300 ease-in-out group">
      <CardHeader className="p-0">
        <Link href={`/product/${product.id}`} className="block">
          <div className="aspect-[1/1] w-full overflow-hidden bg-white">
            <Image
              src={product.image}
              alt={product.title}
              width={300}
              height={300}
              className="object-contain w-full h-full p-4 transition-transform duration-300 ease-in-out group-hover:scale-105"
            />
          </div>
        </Link>
      </CardHeader>
      <CardContent className="p-4">
        <CardTitle className="text-base font-semibold leading-tight mb-2 h-12">
          <Link href={`/product/${product.id}`} className="hover:text-primary">
            <span className="line-clamp-2">{product.title}</span>
          </Link>
        </CardTitle>
        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < Math.round(product.rating.rate) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground">{product.rating.rate.toFixed(1)}/5</span>
        </div>
        <p className="text-xl font-bold text-foreground">{formatPrice(product.price)}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
