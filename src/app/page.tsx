import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/header';
import Footer from '@/components/footer';
import ProductCard from '@/components/product-card';
import NewsletterSignup from '@/components/newsletter-signup';
import JsonLd from '@/app/json-ld';
import type { Product } from '@/lib/types';
import { ChevronRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Discover Our Products',
  description: 'Browse our wide selection of high-quality products. Find the perfect item for you today.',
};

async function getProducts(): Promise<Product[]> {
  try {
    const res = await fetch('https://fakestoreapi.com/products?limit=8', {
      next: { revalidate: 3600 }, // Revalidate every hour
    });
    if (!res.ok) {
      throw new Error('Failed to fetch products');
    }
    return res.json();
  } catch (error) {
    console.error(error);
    return []; // Return empty array on error
  }
}

export default async function Home() {
  const products = await getProducts();

  return (
    <>
      <JsonLd products={products} />
      <div className="flex min-h-screen flex-col bg-background">
        <Header />
        <main className="flex-grow">
          <div className="border-y bg-gray-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center text-sm py-4">
                <Link href="/" className="text-gray-500 hover:text-gray-900">
                  Home
                </Link>
                <ChevronRight className="h-4 w-4 mx-1 text-gray-400" />
                <span className="font-medium text-gray-800">Shop</span>
              </div>
            </div>
          </div>
          <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
            <div className="text-left mb-12">
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
                DISCOVER OUR PRODUCTS
              </h1>
              <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
                Browse our wide selection of high-quality products. Find the perfect item for you today.
              </p>
            </div>

            {products.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-xl text-muted-foreground">
                  Could not load products. Please try again later.
                </p>
              </div>
            )}
          </section>

          <section>
            <NewsletterSignup />
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
