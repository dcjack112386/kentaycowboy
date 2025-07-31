import { Card, CardContent } from "@/components/ui/card";
import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";

const featuredVideo = {
  title: "Kentay Cowboy - Double Take",
  description: "The official music video for Kentay's latest hit single",
  videoId: "_YwwuNvo5Ys",
  thumbnail: "https://img.youtube.com/vi/_YwwuNvo5Ys/maxresdefault.jpg",
};

const videos = [
  {
    id: 1,
    title: "Kentay Cowboy - 2 F's (On the Porch Performance)",
    type: "Live Performance",
    views: "New",
    videoId: "P2dVYeJ1gQY",
    thumbnail: "https://img.youtube.com/vi/P2dVYeJ1gQY/maxresdefault.jpg",
  },
  {
    id: 2,
    title: "Kentay Cowboy - Liquer Talks",
    type: "Music Video",
    views: "28K",
    videoId: "xH4J1f3GxsY",
    thumbnail: "https://img.youtube.com/vi/xH4J1f3GxsY/0.jpg",
  },
  {
    id: 3,
    title: "Don't Scruff My Boots",
    type: "Music Video",
    views: "1.9K views",
    videoId: "pN27A_HGW_c",
    thumbnail: "https://img.youtube.com/vi/pN27A_HGW_c/0.jpg",
  },
  {
    id: 4,
    title: "Red Handed",
    type: "Official Video",
    views: "24K views",
    videoId: "urozMb8DQI0",
    thumbnail: "https://img.youtube.com/vi/urozMb8DQI0/0.jpg",
  },
  {
    id: 5,
    title: "Demon Time",
    type: "Official Video",
    views: "41K views",
    videoId: "NzFM6asf-Nc",
    thumbnail: "https://img.youtube.com/vi/NzFM6asf-Nc/0.jpg",
  },
  {
    id: 6,
    title: "Tour Recap",
    type: "BTS - North Carolina",
    views: "483 views",
    videoId: "sYg42Buh0d0",
    thumbnail: "https://img.youtube.com/vi/sYg42Buh0d0/0.jpg",
  },
  {
    id: 7,
    title: "Kentay Cowboy Country Bumpin",
    type: "BTS",
    views: "3K views",
    videoId: "EQArtRxGyTk",
    thumbnail: "https://img.youtube.com/vi/EQArtRxGyTk/0.jpg",
  },
  {
    id: 8,
    title: "I'm The Truth",
    type: "Official Video",
    views: "33K views",
    videoId: "9WYJuAmCplY",
    thumbnail: "https://img.youtube.com/vi/9WYJuAmCplY/0.jpg",
  },
];

export default function Videos() {
  return (
    <main className="py-12 sm:py-16 bg-white">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-center mb-8 sm:mb-12 text-country-brown-dark">
          Videos
        </h1>

        {/* Featured Video */}
        <div className="max-w-4xl mx-auto mb-12 sm:mb-16">
          <Card className="overflow-hidden shadow-xl">
            <div className="relative aspect-video bg-black">
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${featuredVideo.videoId}`}
                title={featuredVideo.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
            <CardContent className="p-4 sm:p-6 bg-country-brown text-white">
              <h2 className="text-xl sm:text-2xl font-serif mb-2">
                {featuredVideo.title}
              </h2>
              <p className="text-country-tan text-sm sm:text-base">{featuredVideo.description}</p>
            </CardContent>
          </Card>
        </div>

        {/* Video Grid */}
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-serif text-center mb-6 sm:mb-8 text-country-brown-dark">
            Music Videos & Performances
          </h2>
          <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
            {videos.map((video) => (
              <Card
                key={video.id}
                className="overflow-hidden hover:shadow-xl transition-shadow group"
              >
                <div className="relative aspect-video">
                  <img
                    src={video.thumbnail}
                    alt="Music video thumbnail"
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                    onClick={() =>
                      video.videoId
                        ? window.open(
                            `https://www.youtube.com/watch?v=${video.videoId}`,
                            "_blank",
                          )
                        : null
                    }
                  >
                    <Button
                      size="icon"
                      className="bg-country-orange hover:bg-country-orange-light w-12 h-12 rounded-full"
                    >
                      <Play className="h-5 w-5 ml-1" />
                    </Button>
                  </div>
                </div>
                <CardContent className="p-3 sm:p-4">
                  <h3 className="font-serif text-base sm:text-lg mb-1 text-country-brown-dark leading-tight">
                    {video.title}
                  </h3>
                  <p className="text-gray-600 text-xs sm:text-sm">
                    {video.type} • {video.views}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
