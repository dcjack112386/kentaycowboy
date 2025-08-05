import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Baby, Mic, Star } from "lucide-react";

import IMG_3663 from "@assets/IMG_3663.jpg";

const milestones = [
  {
    icon: Baby,
    title: "Early Years",
    description: "Started playing guitar at age 8, writing songs about farm life and small-town dreams.",
    color: "bg-country-orange"
  },
  {
    icon: Mic,
    title: "First Break",
    description: "Discovered at local talent show, signed first record deal at 19.",
    color: "bg-country-brown"
  },
  {
    icon: Star,
    title: "Rising Star",
    description: "Multiple chart-topping hits and sold-out concerts across the nation.",
    color: "bg-country-orange-light"
  }
];

export default function About() {
  return (
    <main className="py-12 sm:py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-center mb-8 sm:mb-12 text-country-brown-dark">About KentayCowboy</h1>
          
          <div className="grid gap-8 md:grid-cols-2 md:gap-12 items-center mb-12 sm:mb-16">
            <div className="order-2 md:order-1">
              <img 
                src={IMG_3663} 
                alt="KentayCowboy with guitar" 
                className="rounded-lg shadow-xl w-full max-w-md mx-auto md:max-w-none"
              />
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-2xl sm:text-3xl font-serif mb-4 sm:mb-6 text-country-brown-dark">From Small Town to Big Dreams</h2>
              <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-4 sm:mb-6">Born and raised in the heart of Ohio, KentayCowboy brings an authentic blend of country soul and modern rap energy to the music scene. Growing up in the Midwest, KentayCowboy's music tells the stories of urban America with a contemporary twist that resonates with audiences everywhere.</p>
              <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-4 sm:mb-6">With influences from many rap and country artists, KentayCowboy creates a unique sound that bridges generations and genres. His debut album "Selfish Heart" has been doing numbers since its release.</p>
              <div className="flex flex-wrap gap-2 sm:gap-4">
                <Badge variant="secondary" className="bg-country-orange text-white px-3 sm:px-4 py-1 sm:py-2 text-xs sm:text-sm font-semibold">
                  Country Rap
                </Badge>
                <Badge variant="secondary" className="bg-country-brown text-white px-3 sm:px-4 py-1 sm:py-2 text-xs sm:text-sm font-semibold">
                  Singer-Songwriter
                </Badge>
                <Badge variant="secondary" className="bg-country-orange-light text-white px-3 sm:px-4 py-1 sm:py-2 text-xs sm:text-sm font-semibold">
                  Producer
                </Badge>
              </div>
            </div>
          </div>

          <Card className="bg-country-cream mb-12 sm:mb-16">
            <CardContent className="p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-serif mb-6 text-country-brown-dark text-center">Musical Journey</h3>
              <div className="grid gap-6 sm:gap-8 md:grid-cols-3">
                {milestones.map((milestone, index) => {
                  const Icon = milestone.icon;
                  return (
                    <div key={index} className="text-center">
                      <div className={`${milestone.color} text-white w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
                        <Icon className="w-6 h-6 sm:w-8 sm:h-8" />
                      </div>
                      <h4 className="font-serif text-base sm:text-lg mb-2 text-country-brown-dark">{milestone.title}</h4>
                      <p className="text-gray-600 text-sm sm:text-base leading-relaxed">{milestone.description}</p>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <div className="text-center">
            <blockquote className="text-2xl font-serif italic text-country-brown-dark mb-4">
              "Music is the language of the soul, and I speak in country rhythms with urban poetry."
            </blockquote>
            <cite className="text-country-orange font-semibold">- Kentay Cowboy</cite>
          </div>
        </div>
      </div>
    </main>
  );
}
