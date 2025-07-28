import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Music as MusicIcon } from "lucide-react";
import MusicPlayer from "@/components/ui/music-player";

const featuredAlbum = {
  title: "Selfish Heart",
  description:
    "Latest album featuring 8 tracks that blend traditional country storytelling with modern rap rhythms.",
  cover:
    "https://images.unsplash.com/photo-1487180144351-b8472da7d491?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
};

const albums = [
  {
    id: 1,
    title: "Backroads & Beats",
    year: "2023",
    tracks: "10 tracks",
    cover:
      "https://images.unsplash.com/photo-1525201548942-d8732f6617a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
  },
  {
    id: 2,
    title: "Southern Stories",
    year: "2022",
    tracks: "8 tracks",
    cover:
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
  },
  {
    id: 3,
    title: "First Mile",
    year: "2021",
    tracks: "6 tracks",
    cover:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
  },
];

const playerTracks = [
  {
    id: 1,
    title: "Why they mad",
    artist: "Kentay Cowboy",
    duration: "3:45",
    cover:
      "https://open.spotify.com/track/0dmrCoqQy9TnTnyJYXveHA?si=01a44f691ec34705",
  },
];

export default function Music() {
  return (
    <main className="py-16 bg-gradient-to-b from-country-cream to-white">
      <div className="container mx-auto px-4">
        <h1 className="text-5xl font-serif text-center mb-12 text-country-brown-dark">
          Music
        </h1>

        {/* Featured Album */}
        <div className="max-w-4xl mx-auto mb-16">
          <Card className="overflow-hidden shadow-xl">
            <div className="md:flex">
              <div className="md:w-1/2">
                <img
                  src={featuredAlbum.cover}
                  alt="Album cover"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="md:w-1/2 p-8">
                <h2 className="text-3xl font-serif mb-4 text-country-brown-dark">
                  {featuredAlbum.title}
                </h2>
                <p className="text-gray-600 mb-6">
                  {featuredAlbum.description}
                </p>
                {/* Latest Album Spotify Embed */}
                <div className="mb-6">
                  <iframe 
                    data-testid="embed-iframe" 
                    style={{ borderRadius: '12px' }} 
                    src="https://open.spotify.com/embed/album/2pH2Yz2BhOvJXBoUVXGRsB?utm_source=generator&theme=0" 
                    width="100%" 
                    height="352" 
                    frameBorder="0" 
                    allowFullScreen 
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
                    loading="lazy"
                  />
                </div>
                
                
                <Button className="bg-country-orange hover:bg-country-orange-light text-white font-semibold">
                  <MusicIcon className="w-4 h-4 mr-2" />
                  Listen on Spotify
                </Button>
              </CardContent>
            </div>
          </Card>
        </div>

        {/* Music Player */}
        <div className="max-w-2xl mx-auto mb-16">
          <MusicPlayer tracks={playerTracks} />
        </div>

        {/* Discography */}
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-serif text-center mb-8 text-country-brown-dark">
            Discography
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {albums.map((album, index) => {
              // Replace first album (Backroads & Beats) with EP embed
              if (index === 0) {
                return (
                  <Card
                    key="ep-embed"
                    className="overflow-hidden hover:shadow-xl transition-shadow"
                  >
                    <CardContent className="p-4">
                      <iframe 
                        data-testid="embed-iframe" 
                        style={{ borderRadius: '12px' }} 
                        src="https://open.spotify.com/embed/album/2XdrQtbcsyrpsOnZ8ARwwy?utm_source=generator" 
                        width="100%" 
                        height="280" 
                        frameBorder="0" 
                        allowFullScreen 
                        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
                        loading="lazy"
                      />
                    </CardContent>
                  </Card>
                );
              }
              
              return (
                <Card
                  key={album.id}
                  className="overflow-hidden hover:shadow-xl transition-shadow"
                >
                  <img
                    src={album.cover}
                    alt="Album cover"
                    className="w-full h-64 object-cover"
                  />
                  <CardContent className="p-6">
                    <h3 className="text-xl font-serif mb-2 text-country-brown-dark">
                      {album.title}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {album.year} • {album.tracks}
                    </p>
                    <Button
                      variant="ghost"
                      className="text-country-orange hover:text-country-brown font-semibold p-0"
                    >
                      Listen Now →
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
}
