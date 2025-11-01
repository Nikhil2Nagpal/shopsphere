import type { Product } from '@/lib/types';

interface JsonLdProps {
  products: Product[];
}

export default function JsonLd({ products }: JsonLdProps) {
  const itemListElement = products.map((product, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    url: `https://shopsphere.example.com/product/${product.id}`, // Placeholder URL
    name: product.title,
    image: product.image,
    description: product.description,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'USD',
      price: product.price,
      availability: 'https://schema.org/InStock',
    },
  }));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Discover Our Products',
    description: 'Browse our wide selection of high-quality products. Find the perfect item for you today.',
    itemListElement: itemListElement,
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />;
}
