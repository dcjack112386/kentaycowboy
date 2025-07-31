import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "wouter";
import { Play, Calendar, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SoundButton } from "@/components/ui/sound-button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertNewsletterSchema } from "@shared/schema";
import { z } from "zod";
import jumbotronBg from "@/assets/jumbotron-bg.jpg";
import selfishHeartCover from "@/assets/selfish-heart-cover.png";
import summerOfSinsLineup from "@/assets/summer-of-sins-lineup.jpg";

const newsItems = [
  {
    id: 1,
    title: 'New Album "Selfish Heart" Out Now!',
    excerpt: "Get ready for my latest collection of country rap anthems...",
    date: "February 5, 2025",
    image: selfishHeartCover
  },
  {
    id: 2,
    title: "Summer of Sins Festival - London, OH",
    excerpt: "Join Kentay Cowboy at the Summer of Sins festival featuring an incredible lineup...",
    date: "August 29-30, 2025",
    image: summerOfSinsLineup
  },
  {
    id: 3,
    title: 'Kentay Cowboy - Missin My Best Friend',
    excerpt: "Dedicated to my brother, RIH...",
    date: "November 14, 2021",
    videoId: "pzyGpL7iDb4",
    image: "https://img.youtube.com/vi/pzyGpL7iDb4/0.jpg"
  }
];

export default function Home() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const newsletterMutation = useMutation({
    mutationFn: async (email: string) => {
      const validatedData = insertNewsletterSchema.parse({ email });
      return apiRequest('POST', '/api/newsletter', validatedData);
    },
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "You've been added to our mailing list. Welcome to the Kentay Cowboy family!",
      });
      setEmail("");
      queryClient.invalidateQueries({ queryKey: ['/api/newsletter'] });
    },
    onError: (error: any) => {
      const message = error.message.includes('409') 
        ? "You're already subscribed to our newsletter!"
        : "Something went wrong. Please try again.";
      toast({
        title: "Error",
        description: message,
        variant: "destructive",
      });
    },
  });

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      insertNewsletterSchema.parse({ email });
      newsletterMutation.mutate(email);
    } catch (error) {
      if (error instanceof z.ZodError) {
        toast({
          title: "Invalid Email",
          description: "Please enter a valid email address.",
          variant: "destructive",
        });
      }
    }
  };

  return (
    <main>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-white">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${jumbotronBg})`
          }}
        />
        <div className="absolute inset-0 bg-black bg-opacity-50" />
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-western font-bold mb-4 leading-tight">Kentay Cowboy</h1>
          <p className="text-lg sm:text-xl md:text-2xl font-marker text-country-orange-light mb-8">
            This Cowboy comes with a kick
          </p>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-4 justify-center items-center">
            <SoundButton 
              soundEffect="guitar-strum"
              className="bg-country-orange hover:bg-country-orange-light text-white px-6 sm:px-8 py-3 font-semibold w-full sm:w-auto"
            >
              <Play className="w-5 h-5 mr-2" />
              Listen Now
            </SoundButton>
            <SoundButton 
              variant="outline" 
              soundEffect="cowbell"
              className="bg-[#db7707] border-2 border-white text-white hover:bg-white hover:text-country-brown px-6 sm:px-8 py-3 font-semibold w-full sm:w-auto"
              asChild
            >
              <Link href="/tour">
                <Calendar className="w-5 h-5 mr-2" />
                Tour Dates
              </Link>
            </SoundButton>
          </div>
        </div>
      </section>

      {/* Latest News Section */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl font-serif text-center mb-8 sm:mb-12 text-country-brown-dark">Latest News</h2>
          <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
            {newsItems.map((item) => (
              <Card key={item.id} className="overflow-hidden hover:shadow-xl transition-shadow group">
                <div className="relative">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-48 sm:h-56 md:h-48 object-cover"
                  />
                  {item.videoId && (
                    <div
                      className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                      onClick={() =>
                        window.open(
                          `https://www.youtube.com/watch?v=${item.videoId}`,
                          "_blank",
                        )
                      }
                    >
                      <Button
                        size="icon"
                        className="bg-country-orange hover:bg-country-orange-light w-12 h-12 rounded-full"
                      >
                        <Play className="h-5 w-5 ml-1" />
                      </Button>
                    </div>
                  )}
                </div>
                <CardContent className="p-4 sm:p-6 bg-country-cream">
                  <h3 className="text-lg sm:text-xl font-serif font-semibold mb-2 text-country-brown-dark leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 mb-4 text-sm sm:text-base">{item.excerpt}</p>
                  <span className="text-country-orange font-semibold text-sm sm:text-base">{item.date}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mailing List Signup */}
      <section className="py-12 sm:py-16 bg-country-brown wood-pattern">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-serif text-white mb-4 sm:mb-6">Stay Connected</h2>
          <p className="text-country-tan text-base sm:text-lg mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed">
            Be the first to know about new music, tour dates, and exclusive content. Join the Kentay Cowboy family!
          </p>
          <form onSubmit={handleNewsletterSubmit} className="max-w-lg mx-auto">
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Input 
                type="email" 
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 bg-white border-0 focus:ring-2 focus:ring-country-orange text-base py-3"
              />
              <SoundButton 
                type="submit" 
                disabled={newsletterMutation.isPending}
                soundEffect="success"
                className="bg-country-orange hover:bg-country-orange-light text-white px-6 sm:px-8 py-3 font-semibold w-full sm:w-auto"
              >
                <Mail className="w-4 h-4 mr-2" />
                {newsletterMutation.isPending ? "Signing Up..." : "Sign Up"}
              </SoundButton>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
