import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Clock } from "lucide-react";

import tour from "@/assets/tour.jpg";

const tourDates = [
  {
    id: 1,
    month: "AUG",
    day: "29",
    city: "London, OH",
    venue: "VENUE THIRTY EIGHT",
    time: "8:00 PM",
    soldOut: false,
  } /*,
  {
    id: 2,
    month: "MAR",
    day: "22",
    city: "Austin, TX",
    venue: "Moody Theater",
    time: "8:30 PM",
    soldOut: false
  },
  {
    id: 3,
    month: "APR",
    day: "05",
    city: "Atlanta, GA",
    venue: "The Tabernacle",
    time: "7:30 PM",
    soldOut: true
  },
  {
    id: 4,
    month: "APR",
    day: "18",
    city: "Denver, CO",
    venue: "Red Rocks Amphitheatre",
    time: "8:00 PM",
    soldOut: false
  },*/,
  {
    id: 2,
    month: "MAY",
    day: "03",
    city: "Los Angeles, CA",
    venue: "Hollywood Bowl",
    time: "8:30 PM",
    soldOut: false,
  },
];

export default function Tour() {
  return (
    <main className="py-16 bg-gradient-to-b from-country-cream to-white">
      <div className="container mx-auto px-4">
        <h1 className="text-5xl font-serif text-center mb-12 text-country-brown-dark">
          Tour Dates
        </h1>

        {/* Tour Hero */}
        <div className="max-w-4xl mx-auto mb-16 text-center">
          <Card className="bg-country-brown text-white p-8">
            <CardContent className="p-0">
              <h2 className="text-3xl font-serif mb-4">Summer 2025 Tour</h2>
              <p className="text-country-tan text-lg mb-6">
                Join Kentay Cowboy on the Summer of Sins Tour in London,
                OH!{" "}
              </p>
              <img
                src={tour}
                alt="Kentay Cowboy Tour"
                className="w-full max-w-md mx-auto rounded-lg mb-6"
              />
              <Button className="bg-country-orange hover:bg-country-orange-light text-white font-semibold">
                <a
                  href="https://summerofsins.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get VIP Packages
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Tour Dates */}
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {tourDates.map((date) => (
              <Card key={date.id} className="hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between">
                    <div className="mb-4 md:mb-0">
                      <div className="flex items-center space-x-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-country-orange">
                            {date.month}
                          </div>
                          <div className="text-3xl font-serif text-country-brown-dark">
                            {date.day}
                          </div>
                        </div>
                        <div>
                          <h3 className="text-xl font-serif text-country-brown-dark flex items-center">
                            <MapPin className="w-5 h-5 mr-2" />
                            {date.city}
                          </h3>
                          <p className="text-gray-600">{date.venue}</p>
                          <p className="text-sm text-gray-500 flex items-center">
                            <Clock className="w-4 h-4 mr-1" />
                            {date.time}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="flex space-x-3">
                      {date.soldOut ? (
                        <Button
                          disabled
                          className="bg-gray-400 text-white cursor-not-allowed"
                        >
                          Sold Out
                        </Button>
                      ) : (
                        <Button
                          className="bg-country-orange hover:bg-country-orange-light text-white font-semibold"
                          asChild
                        >
                          <a
                            href="https://summerofsins.com"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Buy Tickets
                          </a>
                        </Button>
                      )}
                      <Button
                        variant="outline"
                        className="border-2 border-country-brown text-country-brown hover:bg-country-brown hover:text-white font-semibold"
                      >
                        VIP
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* View All Tours */}
          <div className="text-center mt-12">
            <Button className="bg-country-brown hover:bg-country-brown-dark text-white font-semibold">
              <Calendar className="w-4 h-4 mr-2" />
              View All Tour Dates
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
