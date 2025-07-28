import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SoundButton } from "@/components/ui/sound-button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { useToast } from "@/hooks/use-toast";

import merch from "@assets/merch.jpg";

const featuredProduct = {
  title: "Limited Edition Tour T-Shirt",
  description: "Official 2024 Summer Tour merchandise featuring exclusive vintage-inspired design. Made from premium cotton blend.",
  price: 29.99,
  originalPrice: 39.99,
  image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800"
};

const products = [
  {
    id: 1,
    name: "Vintage Baseball Cap",
    description: "Embroidered logo cap",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1575428652377-a2d80e2277fc?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600"
  },
  {
    id: 2,
    name: "Country Roads Coffee Mug",
    description: "Ceramic mug with album art",
    price: 16.99,
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600"
  },
  {
    id: 3,
    name: "Comfort Hoodie",
    description: "Premium cotton blend hoodie",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600"
  },
  {
    id: 4,
    name: "Vinyl Record - Backroads & Beats",
    description: "Limited edition colored vinyl",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600"
  },
  {
    id: 5,
    name: "Signature Guitar Pick Set",
    description: "Set of 6 custom guitar picks",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1525201548942-d8732f6617a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600"
  },
  {
    id: 6,
    name: "Country Bandana",
    description: "100% cotton bandana",
    price: 9.99,
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600"
  }
];

const colors = [
  { name: "Black", value: "black", hex: "#000000" },
  { name: "Brown", value: "brown", hex: "hsl(30, 69%, 40%)" },
  { name: "Orange", value: "orange", hex: "hsl(32, 95%, 44%)" }
];

export default function Merch() {
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("black");
  const { addItem } = useCart();
  const { toast } = useToast();

  const handleAddToCart = (product: any, size?: string, color?: string) => {
    if (product.id === 0 && !size) { // Featured product requires size
      toast({
        title: "Please select a size",
        description: "Size selection is required for this item.",
        variant: "destructive",
      });
      return;
    }

    addItem({
      id: product.id || Date.now(), // Use timestamp for featured product
      name: product.title || product.name,
      price: product.price,
      image: product.image,
      size,
      color,
    });

    toast({
      title: "Added to cart!",
      description: `${product.title || product.name} has been added to your cart.`,
    });
  };

  return (
    <main className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h1 className="text-5xl font-serif text-center mb-12 text-country-brown-dark">Official Merchandise</h1>
        
        {/* Featured Product */}
        <div className="max-w-4xl mx-auto mb-16">
          <Card className="overflow-hidden shadow-xl bg-country-cream">
            <div className="md:flex">
              <div className="md:w-1/2">
                <img 
                  src={merch}
                  alt="Featured merchandise" 
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="md:w-1/2 p-8">
                <h2 className="text-3xl font-serif mb-4 text-country-brown-dark">{featuredProduct.title}</h2>
                <p className="text-gray-600 mb-6">{featuredProduct.description}</p>
                <div className="mb-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <span className="text-2xl font-bold text-country-orange">${featuredProduct.price}</span>
                    <span className="text-lg text-gray-500 line-through">${featuredProduct.originalPrice}</span>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Size:</label>
                      <Select value={selectedSize} onValueChange={setSelectedSize}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select Size" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="small">Small</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="large">Large</SelectItem>
                          <SelectItem value="xlarge">X-Large</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Color:</label>
                      <div className="flex space-x-2">
                        {colors.map((color) => (
                          <button
                            key={color.value}
                            onClick={() => setSelectedColor(color.value)}
                            className={`w-8 h-8 rounded border-2 transition-all ${
                              selectedColor === color.value 
                                ? "border-country-brown scale-110" 
                                : "border-gray-300"
                            }`}
                            style={{ backgroundColor: color.hex }}
                            title={color.name}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <SoundButton 
                  soundEffect="cart-add"
                  className="bg-country-orange hover:bg-country-orange-light text-white font-semibold w-full"
                  onClick={() => handleAddToCart({
                    id: 0,
                    title: "Kentay Cowboy - Signature Tee",
                    price: 29.99,
                    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=300&h=300"
                  }, selectedSize, selectedColor)}
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Add to Cart
                </SoundButton>
              </CardContent>
            </div>
          </Card>
        </div>

        {/* Product Grid */}
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <Card key={product.id} className="overflow-hidden hover:shadow-xl transition-shadow">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-64 object-cover"
                />
                <CardContent className="p-6">
                  <h3 className="text-xl font-serif mb-2 text-country-brown-dark">{product.name}</h3>
                  <p className="text-gray-600 mb-4">{product.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-country-orange">${product.price}</span>
                    <SoundButton 
                      soundEffect="cart-add"
                      className="bg-country-brown hover:bg-country-brown-dark text-white font-semibold"
                      onClick={() => handleAddToCart(product)}
                    >
                      Add to Cart
                    </SoundButton>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
