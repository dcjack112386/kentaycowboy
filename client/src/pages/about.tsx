import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Baby, Mic, Star } from "lucide-react";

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
    <main className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-serif text-center mb-12 text-country-brown-dark">About Kentay Cowboy</h1>
          
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000" 
                alt="Kentay Cowboy with guitar" 
                className="rounded-lg shadow-xl w-full"
              />
            </div>
            <div>
              <h2 className="text-3xl font-serif mb-6 text-country-brown-dark">From Small Town to Big Dreams</h2>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                Born and raised in the heart of Tennessee, Kentay Cowboy brings an authentic blend of country soul and modern rap energy to the music scene. Growing up on a farm outside Nashville, Kentay's music tells the stories of rural America with a contemporary twist that resonates with audiences everywhere.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                With influences ranging from Johnny Cash to Eminem, Kentay creates a unique sound that bridges generations and genres. His debut album "Backroads & Beats" topped the country rap charts and established him as a rising star in the music industry.
              </p>
              <div className="flex flex-wrap gap-4">
                <Badge variant="secondary" className="bg-country-orange text-white px-4 py-2 text-sm font-semibold">
                  Country Rap
                </Badge>
                <Badge variant="secondary" className="bg-country-brown text-white px-4 py-2 text-sm font-semibold">
                  Singer-Songwriter
                </Badge>
                <Badge variant="secondary" className="bg-country-orange-light text-white px-4 py-2 text-sm font-semibold">
                  Producer
                </Badge>
              </div>
            </div>
          </div>

          <Card className="bg-country-cream mb-16">
            <CardContent className="p-8">
              <h3 className="text-2xl font-serif mb-6 text-country-brown-dark text-center">Musical Journey</h3>
              <div className="grid md:grid-cols-3 gap-8">
                {milestones.map((milestone, index) => {
                  const Icon = milestone.icon;
                  return (
                    <div key={index} className="text-center">
                      <div className={`${milestone.color} text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
                        <Icon className="w-8 h-8" />
                      </div>
                      <h4 className="font-serif text-lg mb-2 text-country-brown-dark">{milestone.title}</h4>
                      <p className="text-gray-600">{milestone.description}</p>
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
