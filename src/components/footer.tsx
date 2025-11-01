import Link from 'next/link';
import { Facebook, Twitter, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="text-2xl font-bold mb-4 inline-block text-white">
              ShopSphere
            </Link>
            <p className="text-sm text-slate-400 mb-6">
              We have clothes that suit your style and which you're proud to wear. From women to men.
            </p>
            <div className="flex space-x-4">
              <Link href="#" aria-label="Twitter" className="text-slate-400 hover:text-white">
                <Twitter className="h-6 w-6" />
              </Link>
              <Link href="#" aria-label="Facebook" className="text-slate-400 hover:text-white">
                <Facebook className="h-6 w-6" />
              </Link>
              <Link href="#" aria-label="Instagram" className="text-slate-400 hover:text-white">
                <Instagram className="h-6 w-6" />
              </Link>
            </div>
          </div>
          <div>
            <h2 className="text-sm font-bold text-white tracking-wider uppercase mb-4">Company</h2>
            <nav className="flex flex-col space-y-2 text-sm text-slate-400">
              <Link href="#" className="hover:text-white">
                About
              </Link>
              <Link href="#" className="hover:text-white">
                Features
              </Link>
              <Link href="#" className="hover:text-white">
                Works
              </Link>
              <Link href="#" className="hover:text-white">
                Career
              </Link>
            </nav>
          </div>
          <div>
            <h2 className="text-sm font-bold text-white tracking-wider uppercase mb-4">Help</h2>
            <nav className="flex flex-col space-y-2 text-sm text-slate-400">
              <Link href="#" className="hover:text-white">
                Customer Support
              </Link>
              <Link href="#" className="hover:text-white">
                Delivery Details
              </Link>
              <Link href="#" className="hover:text-white">
                Terms & Conditions
              </Link>
              <Link href="#" className="hover:text-white">
                Privacy Policy
              </Link>
            </nav>
          </div>
          <div>
            <h2 className="text-sm font-bold text-white tracking-wider uppercase mb-4">FAQ</h2>
            <nav className="flex flex-col space-y-2 text-sm text-slate-400">
              <Link href="#" className="hover:text-white">
                Account
              </Link>
              <Link href="#" className="hover:text-white">
                Manage Deliveries
              </Link>
              <Link href="#" className="hover:text-white">
                Orders
              </Link>
              <Link href="#" className="hover:text-white">
                Payments
              </Link>
            </nav>
          </div>
          <div>
            <h2 className="text-sm font-bold text-white tracking-wider uppercase mb-4">Resources</h2>
            <nav className="flex flex-col space-y-2 text-sm text-slate-400">
              <Link href="#" className="hover:text-white">
                Free eBooks
              </Link>
              <Link href="#" className="hover:text-white">
                Development Tutorial
              </Link>
              <Link href="#" className="hover:text-white">
                How to - Blog
              </Link>
              <Link href="#" className="hover:text-white">
                Youtube Playlist
              </Link>
            </nav>
          </div>
        </div>
        <div className="border-t border-slate-700 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-slate-500">&copy; {new Date().getFullYear()} ShopSphere. All Rights Reserved.</p>
          <div className="flex items-center space-x-2 mt-4 md:mt-0">
            <div className="bg-white rounded-md p-1">
              <svg width="32" height="20" viewBox="0 0 38 24">
                <path
                  d="M35 0H3C1.3 0 0 1.3 0 3v18c0 1.7 1.4 3 3 3h32c1.7 0 3-1.3 3-3V3c0-1.7-1.4-3-3-3z"
                  fill="#142688"
                />
                <path
                  d="M24.777 8.358L22.24 16.5h-2.126l2.537-8.142h2.126zM17.472 8.358L15.116 14.28l-.34-2.22-1.22-3.702h-1.928l-2.73 8.142h2.2L13.56 9.8l.9 5.7h.58l2.2-7.142h-2.2z"
                  fill="#FFF"
                />
              </svg>
            </div>
            <div className="bg-white rounded-md p-1">
              <svg width="32" height="20" viewBox="0 0 38 24">
                <path
                  d="M35 0H3C1.3 0 0 1.3 0 3v18c0 1.7 1.4 3 3 3h32c1.7 0 3-1.3 3-3V3c0-1.7-1.4-3-3-3z"
                  fill="#EB001B"
                />
                <path
                  d="M12.9 19.6c-2.9 0-5.5-2.2-5.5-5.6s2.6-5.6 5.5-5.6c1.6 0 2.8.6 3.5 1.1l-2 1.6c-.5-.3-1.1-.6-1.7-.6-.9 0-1.8.6-1.8 1.9 0 .5.2.9.5 1.2.4.3.9.5 1.4.5.8 0 1.4-.2 1.9-.5l2.1 1.7c-.8.8-2.1 1.3-3.9 1.3zM25.1 14c0-3.4-2.6-5.6-5.5-5.6-2.9 0-5.5 2.2-5.5 5.6s2.6 5.6 5.5 5.6c2.9 0 5.5-2.2 5.5-5.6zm-5.5 3.6c-1.1 0-1.9-.7-1.9-2s.8-2 1.9-2 1.9.7 1.9 2-.8 2-1.9 2z"
                  fill="#F79E1B"
                />
              </svg>
            </div>
            <div className="bg-white rounded-md p-1">
              <svg width="32" height="20" viewBox="0 0 38 24">
                <path
                  d="M35 0H3C1.3 0 0 1.3 0 3v18c0 1.7 1.4 3 3 3h32c1.7 0 3-1.3 3-3V3c0-1.7-1.4-3-3-3z"
                  fill="#00A1E5"
                />
                <path
                  d="M12.5 12.3c0-2.2 1.8-3.9 4.1-3.9 2.3 0 4.1 1.7 4.1 3.9 0 2.2-1.8 3.9-4.1 3.9-2.3 0-4.1-1.7-4.1-3.9zm6.2 0c0-1.2-1-2.1-2.1-2.1s-2.1.9-2.1 2.1 1 2.1 2.1 2.1 2.1-.9 2.1-2.1zM8.9 8.4h2l-.7 7.8H8.2l.7-7.8zm14 0h-2l-1.3 5.4-1.2-5.4h-2l2.3 7.8h2.2l2.3-7.8z"
                  fill="#FFF"
                />
              </svg>
            </div>
            <div className="bg-white rounded-md p-1">
              <svg width="32" height="20" viewBox="0 0 38 24">
                <path
                  d="M35 0H3C1.3 0 0 1.3 0 3v18c0 1.7 1.4 3 3 3h32c1.7 0 3-1.3 3-3V3c0-1.7-1.4-3-3-3z"
                  fill="#1A1A1A"
                />
                <path
                  d="M11.6 15.3l3.2-5.5-3.1-5.4h2.4l1.9 3.6 1.9-3.6h2.4l-3.1 5.4 3.2 5.5h-2.4l-2-3.8-2 3.8h-2.4zM24.7 9.8h-2.2c-.1 1.7-.1 3.2 0 4.6h2.2c0-1.5 0-3-.1-4.6z"
                  fill="#FFF"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
