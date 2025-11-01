import Link from 'next/link';
import { ShoppingCart, User, Menu, Search, ShoppingBag, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Input } from '@/components/ui/input';

const navLinks = [
  { href: '#', label: 'Shop' },
  { href: '#', label: 'On Sale' },
  { href: '#', label: 'New Arrivals' },
  { href: '#', label: 'Brands' },
];

export default function Header() {
  return (
    <header className="bg-background sticky top-0 z-50">
      <div className="bg-gray-900 text-white text-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-between">
          <p className="text-center flex-grow sm:flex-grow-0">
            Sign up and get 20% off to your first order.{' '}
            <Link href="#" className="underline font-semibold">
              Sign Up Now
            </Link>
          </p>
          <div className="hidden sm:flex items-center gap-2">
            <span>English</span>
            <ChevronDown className="h-4 w-4" />
          </div>
        </div>
      </div>
      <div className="border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            <div className="flex items-center">
              <Link
                href="/"
                className="flex items-center gap-2 text-2xl font-bold text-gray-800"
              >
                <ShoppingBag className="h-8 w-8 text-primary" />
                ShopSphere
              </Link>
            </div>

            <nav className="hidden lg:flex lg:items-center lg:space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-sm font-medium text-gray-500 hover:text-gray-900"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="hidden lg:flex flex-1 items-center justify-center px-8">
              <div className="w-full max-w-lg">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                    type="search"
                    placeholder="Search for products..."
                    className="w-full rounded-full bg-gray-100 pl-10 pr-4 py-2 text-sm focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-6 w-6" />
                <span className="absolute top-0 right-0 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                  2
                </span>
                <span className="sr-only">Cart</span>
              </Button>
              <Button variant="ghost" size="icon">
                <User className="h-6 w-6" />
                <span className="sr-only">Account</span>
              </Button>
              <div className="lg:hidden">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <Menu className="h-6 w-6" />
                      <span className="sr-only">Toggle menu</span>
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left">
                    <nav className="flex flex-col space-y-4 mt-8">
                      {navLinks.map((link) => (
                        <Link
                          key={link.label}
                          href={link.href}
                          className="text-lg font-medium text-gray-700 hover:text-gray-900"
                        >
                          {link.label}
                        </Link>
                      ))}
                    </nav>
                  </SheetContent>
                </Sheet>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
