import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, Guitar, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Music", href: "/music" },
  { name: "Videos", href: "/videos" },
  { name: "Tour", href: "/tour" },
  { name: "Merch", href: "/merch" },
  { name: "Fan Blog", href: "/blog" },
  { name: "Booking", href: "/booking" },
];

export default function Header() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-country-brown-dark text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <Link href="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
            <Guitar className="text-country-orange-light text-2xl" />
            <h1 className="text-2xl font-serif font-bold">Kentay Cowboy</h1>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`hover:text-country-orange-light transition-colors ${
                  location === item.href ? "text-country-orange-light" : ""
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden text-white hover:bg-country-brown">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] bg-country-brown-dark text-white border-country-brown">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center space-x-3">
                  <Guitar className="text-country-orange-light text-xl" />
                  <h2 className="text-xl font-serif font-bold">Kentay Cowboy</h2>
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
    </header>
  );
}
