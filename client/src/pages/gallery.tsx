import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SoundButton } from "@/components/ui/sound-button";
import { Dialog, DialogContent, DialogTrigger, DialogTitle } from "@/components/ui/dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { useSoundEffects } from "@/hooks/use-sound-effects";

// Import gallery images from attached assets
import img0913 from "@assets/IMG_0913_1753540778559.jpeg";
import img0197 from "@assets/IMG_0197_1753540778559.jpeg";
import img0195 from "@assets/IMG_0195_1753540778559.jpeg";
import img1351 from "@assets/IMG_1351_1753540778559.jpeg";
import img2322 from "@assets/IMG_2322_1753540778559.jpeg";
import img2473 from "@assets/IMG_2473_1753540778559.jpeg";

const galleryImages = [
  {
    id: 1,
    src: img0913,
    alt: "Kentay Cowboy Performance",
    caption: "Live performance showcase"
  },
  {
    id: 2,
    src: img0197,
    alt: "Kentay Cowboy Studio Session",
    caption: "Behind the scenes in the studio"
  },
  {
    id: 3,
    src: img0195,
    alt: "Kentay Cowboy Concert",
    caption: "Connecting with fans"
  },
  {
    id: 4,
    src: img1351,
    alt: "Kentay Cowboy Portrait",
    caption: "Artist portrait session"
  },
  {
    id: 5,
    src: img2322,
    alt: "Kentay Cowboy Live Show",
    caption: "Energy on stage"
  },
  {
    id: 6,
    src: img2473,
    alt: "Kentay Cowboy Behind the Scenes",
    caption: "Authentic moments"
  }
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { playSound } = useSoundEffects();

  const openLightbox = (imageId: number) => {
    playSound('button-click');
    setSelectedImage(imageId);
    setIsDialogOpen(true);
  };

  const closeLightbox = () => {
    playSound('button-click');
    setIsDialogOpen(false);
    setSelectedImage(null);
  };

  const navigateImage = (direction: 'prev' | 'next') => {
    if (selectedImage === null) return;
    
    playSound('guitar-strum');
    
    const currentIndex = galleryImages.findIndex(img => img.id === selectedImage);
    let newIndex;
    
    if (direction === 'prev') {
      newIndex = currentIndex > 0 ? currentIndex - 1 : galleryImages.length - 1;
    } else {
      newIndex = currentIndex < galleryImages.length - 1 ? currentIndex + 1 : 0;
    }
    
    setSelectedImage(galleryImages[newIndex].id);
  };

  const currentImage = selectedImage ? galleryImages.find(img => img.id === selectedImage) : null;

  return (
    <main className="py-12 sm:py-16 bg-white">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-center mb-8 sm:mb-12 text-country-brown-dark">Photo Gallery</h1>
        
        {/* Gallery Introduction */}
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            Take a look behind the scenes with Kentay Cowboy. From studio sessions to live performances, 
            these moments capture the authentic country rap experience that defines this cowboy's journey.
          </p>
        </div>

        {/* Photo Grid */}
        <div className="max-w-7xl mx-auto">
          <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            {galleryImages.map((image) => (
              <Card 
                key={image.id} 
                className="overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer group"
                onClick={() => openLightbox(image.id)}
                onMouseEnter={() => playSound('button-hover')}
              >
                <div className="relative">
                  <img 
                    src={image.src} 
                    alt={image.alt}
                    className="w-full h-64 sm:h-72 md:h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <SoundButton 
                        variant="secondary" 
                        size="sm"
                        soundEffect="cowbell"
                        hoverSound={false}
                      >
                        View Full Size
                      </SoundButton>
                    </div>
                  </div>
                </div>
                <CardContent className="p-3 sm:p-4">
                  <p className="text-xs sm:text-sm text-gray-600 text-center">{image.caption}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Lightbox Modal */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-4xl w-full h-[90vh] p-0 bg-black border-0">
            <VisuallyHidden>
              <DialogTitle>Photo Gallery Viewer</DialogTitle>
            </VisuallyHidden>
            
            {currentImage && (
              <div className="relative w-full h-full flex items-center justify-center">
                {/* Close Button */}
                <SoundButton
                  variant="ghost"
                  size="icon"
                  soundEffect="button-click"
                  className="absolute top-4 right-4 z-10 text-white hover:bg-white/20"
                  onClick={closeLightbox}
                >
                  <X className="h-6 w-6" />
                </SoundButton>
                
                {/* Navigation Buttons */}
                <SoundButton
                  variant="ghost"
                  size="icon"
                  soundEffect="guitar-strum"
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-10 text-white hover:bg-white/20"
                  onClick={() => navigateImage('prev')}
                >
                  <ChevronLeft className="h-8 w-8" />
                </SoundButton>
                
                <SoundButton
                  variant="ghost"
                  size="icon"
                  soundEffect="guitar-strum"
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-10 text-white hover:bg-white/20"
                  onClick={() => navigateImage('next')}
                >
                  <ChevronRight className="h-8 w-8" />
                </SoundButton>
                
                {/* Main Image */}
                <img 
                  src={currentImage.src}
                  alt={currentImage.alt}
                  className="max-w-full max-h-full object-contain"
                />
                
                {/* Caption */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded">
                  <p className="text-sm">{currentImage.caption}</p>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </main>
  );
}