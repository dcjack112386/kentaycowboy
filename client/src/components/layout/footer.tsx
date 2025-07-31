import { Link } from "wouter";
import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Music,
  Play,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import kentayLogo from "@/assets/kentay-logo.png";

export default function Footer() {
  return (
    <footer className="bg-country-brown-dark text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <img
                src={kentayLogo}
                alt="Kentay Cowboy Logo"
                className="h-12 sm:h-16 md:h-20 w-auto"
              />
            </div>
            <p className="text-country-tan mb-4">
              Country rap artist bringing authentic stories from the heartland
              with modern beats.
            </p>
            <div className="flex space-x-4">
              <Button
                variant="ghost"
                size="icon"
                className="text-country-tan hover:text-country-orange-light hover:bg-country-brown"
              >
                <a href="https://www.facebook.com/share/15BP2Z7wsj/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer"/>
                <Facebook className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-country-tan hover:text-country-orange-light hover:bg-country-brown"
              >
                <a href="https://www.instagram.com/kentaycowboy?igsh=MXNubzk4bTJ4aGdtbw==" target="_blank" rel="noopener noreferrer"/>
                <Instagram className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-country-tan hover:text-country-orange-light hover:bg-country-brown"
              >
                <Twitter className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-country-tan hover:text-country-orange-light hover:bg-country-brown"
              >
                <Youtube className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-country-tan hover:text-country-orange-light hover:bg-country-brown"
              >
                <Music className="h-5 w-5" />
              </Button>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-serif font-semibold mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-country-tan hover:text-country-orange-light transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/music"
                  className="text-country-tan hover:text-country-orange-light transition-colors"
                >
                  Music
                </Link>
              </li>
              <li>
                <Link
                  href="/tour"
                  className="text-country-tan hover:text-country-orange-light transition-colors"
                >
                  Tour Dates
                </Link>
              </li>
              <li>
                <Link
                  href="/merch"
                  className="text-country-tan hover:text-country-orange-light transition-colors"
                >
                  Merchandise
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-serif font-semibold mb-4">Connect</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/blog"
                  className="text-country-tan hover:text-country-orange-light transition-colors"
                >
                  Fan Messages
                </Link>
              </li>
              <li>
                <Link
                  href="/booking"
                  className="text-country-tan hover:text-country-orange-light transition-colors"
                >
                  Booking
                </Link>
              </li>
              <li>
                <a
                  href="#"
                  className="text-country-tan hover:text-country-orange-light transition-colors"
                >
                  Press Kit
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-country-tan hover:text-country-orange-light transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-serif font-semibold mb-4">
              Latest Release
            </h4>
            <div className="flex items-center space-x-3 mb-4">
              <img
                src="https://images.unsplash.com/photo-1487180144351-b8472da7d491?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"
                alt="Latest album"
                className="w-12 h-12 rounded object-cover"
              />
              <div>
                <h5 className="font-semibold">Selfish Heart</h5>
                <p className="text-country-tan text-sm">Available Now</p>
              </div>
            </div>
            <Button className="bg-country-orange hover:bg-country-orange-light text-white font-semibold text-sm">
              <Play className="w-4 h-4 mr-2" />
              <a
                href="https://open.spotify.com/album/2pH2Yz2BhOvJXBoUVXGRsB?si=x1vKRFNTTSGClh7ubLX01A"
                target="_blank"
                rel="noopener noreferrer"
              >
                Listen Now
              </a>
            </Button>
          </div>
        </div>

        <div className="border-t border-country-brown pt-8 text-center">
          <p className="text-country-tan">© 2024 Kentay Cowboy. All rights reserved. | Website by Get With Me Customs</p>
        </div>
      </div>
    </footer>
  );
}
