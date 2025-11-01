import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function NewsletterSignup() {
  return (
    <div className="bg-slate-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row items-center justify-between">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-center lg:text-left mb-6 lg:mb-0 max-w-xl">
            STAY UPTO DATE ABOUT OUR LATEST OFFERS
          </h2>
          <form className="w-full max-w-md">
            <div className="flex flex-col sm:flex-row items-center gap-2">
              <Input
                type="email"
                placeholder="Enter your email address"
                className="bg-white text-gray-900 placeholder-gray-500 w-full"
              />
              <Button type="submit" className="bg-white text-gray-900 hover:bg-gray-200 w-full sm:w-auto">
                Subscribe to Newsletter
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
