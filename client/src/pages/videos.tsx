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
    views: "New",
    videoId: "xH4J1f3GxsY",
    thumbnail: "https://img.youtube.com/vi/xH4J1f3GxsY/maxresdefault.jpg",
  },
  {
    id: 3,
    title: "City Lights, Country Nights",
    type: "Music Video",
    views: "3.2M views",
    thumbnail: "https://img.youtube.com/vi/P2dVYeJ1gQY/maxresdefault.jpg",
  },
  {
    id: 4,
    title: "Live at Red Rocks",
    type: "Live Performance",
    views: "1.8M views",
    thumbnail:
      "https://images.unsplash.com/photo-1501612780327-45045538702b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
  },
  {
    id: 5,
    title: "Behind the Scenes: Studio Sessions",
    type: "Documentary",
    views: "892K views",
    thumbnail:
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
  },
  {
    id: 6,
    title: "Backwood Hustle (Acoustic)",
    type: "Acoustic Version",
    views: "1.4M views",
    thumbnail:
      "https://images.unsplash.com/photo-1525201548942-d8732f6617a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
  },
  {
    id: 7,
    title: "Stagecoach Festival 2023",
    type: "Festival Set",
    views: "2.1M views",
    thumbnail:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
  },
  {
    id: 8,
    title: "Small Town Big Dreams (Lyric Video)",
    type: "Lyric Video",
    views: "756K views",
    thumbnail:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
  },
];

export default function Videos() {
  return (
    <main className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h1 className="text-5xl font-serif text-center mb-12 text-country-brown-dark">
          Videos
        </h1>

        {/* Featured Video */}
        <div className="max-w-4xl mx-auto mb-16">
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
            <CardContent className="p-6 bg-country-brown text-white">
              <h2 className="text-2xl font-serif mb-2">
                {featuredVideo.title}
              </h2>
              <p className="text-country-tan">{featuredVideo.description}</p>
            </CardContent>
          </Card>
        </div>

        {/* Video Grid */}
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-serif text-center mb-8 text-country-brown-dark">
            Music Videos & Performances
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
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
                <CardContent className="p-4">
                  <h3 className="font-serif text-lg mb-1 text-country-brown-dark">
                    {video.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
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
