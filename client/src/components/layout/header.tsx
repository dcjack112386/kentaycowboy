import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { CartDrawer } from "@/components/ui/cart-drawer";
import { SoundToggle } from "@/components/ui/sound-toggle";
import { useSoundEffects } from "@/hooks/use-sound-effects";
import kentayLogo from "@/assets/kentay-logo.png";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Music", href: "/music" },
  { name: "Videos", href: "/videos" },
  { name: "Gallery", href: "/gallery" },
  { name: "Tour", href: "/tour" },
  { name: "Merch", href: "/merch" },
  { name: "Fan Blog", href: "/blog" },
  { name: "Booking", href: "/booking" },
];

export default function Header() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { playSound } = useSoundEffects();

  return (
    <header className="bg-country-brown-dark text-white shadow-lg fixed top-0 left-0 right-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-3 relative">
          {/* Logo on the left */}
          <Link 
            href="/" 
            className="hover:opacity-80 transition-opacity"
            onClick={() => playSound('guitar-strum')}
          >
            <img 
              src={kentayLogo} 
              alt="Kentay Cowboy Logo" 
              className="w-auto"
              style={{ height: '148px' }}
            />
          </Link>
          
          {/* Desktop Navigation - centered */}
          <nav className="hidden md:flex space-x-8 flex-1 justify-center">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`hover:text-country-orange-light transition-colors ${
                  location === item.href ? "text-country-orange-light" : ""
                }`}
                onMouseEnter={() => playSound('button-hover')}
                onClick={() => playSound('page-navigation')}
              >
                {item.name}
              </Link>
            ))}
          </nav>
          
          {/* Cart and Sound Toggle on the right */}
          <div className="flex items-center space-x-2">
            <CartDrawer />
            <SoundToggle />
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-white hover:bg-country-brown">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] bg-country-brown-dark text-white border-country-brown">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center space-x-3">
                    <img 
                      src={kentayLogo} 
                      alt="Kentay Cowboy Logo" 
                      className="h-8 sm:h-10 w-auto"
                    />
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-white hover:bg-country-brown"
                  >
                    <X className="h-5 w-5" />
                  </Button>
                </div>
                <nav className="flex flex-col space-y-4">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`text-lg hover:text-country-orange-light transition-colors ${
                        location === item.href ? "text-country-orange-light" : ""
                      }`}
                    >
                      {item.name}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}