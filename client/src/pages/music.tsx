import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Music as MusicIcon, Pause } from "lucide-react";
import MusicPlayer from "@/components/ui/music-player";
import { useState, useRef } from "react";

const featuredAlbum = {
  title: "Selfish Heart",
  description:
    "Latest album featuring 8 songs that blend traditional country storytelling with modern rap rhythms.",
  cover:
    "https://i.scdn.co/image/ab67616d00001e02481e1fbe20c9e8507ef55493",
  tracks: [
    { id: 1, name: "Self Love", duration: "2:15" },
    { id: 2, name: "Protect My Peace", duration: "2:11" },
    { id: 3, name: "Liquor Talks", duration: "2:51" },
    { id: 4, name: "Watch How You Prayin", duration: "2:56" },
    { id: 5, name: "2 Fucks", duration: "2:21" },
    { id: 6, name: "Lose Lose", duration: "2:57" },
    { id: 7, name: "Lies", duration: "2:41" },
    { id: 8, name: "Let Me Be", duration: "4:01" },
  ],
};

const albums = [
  {
    id: 1,
    title: "VIBE WITH ME",
    year: "2025",
    tracks: "1 song • 3 min 25 sec",
    cover:
      "https://i.scdn.co/image/ab67616d00001e02dae2854257f6c17a21fe5554",
  },
  {
    id: 2,
    title: "LAYOVER",
    year: "2024",
    tracks: "1 song • 2 min 54 sec",
    cover:
      "https://i.scdn.co/image/ab67616d00001e020b994b82a86a49abe6edc909",
  },
  {
    id: 3,
    title: "Quality Time",
    year: "2020",
    tracks: "1 song • 3 min 50 sec",
    cover:
      "https://i.scdn.co/image/ab67616d00001e026d60101277a392474388c72e",
  },
];

const playerTracks = [
  {
    id: 1,
    title: "Quality Time",
    artist: "Kentay Cowboy",
    duration: "3:50",
    cover:
      "https://i.scdn.co/image/ab67616d00001e026d60101277a392474388c72e",
  },
];

export default function Music() {
  const [currentPlayingTrack, setCurrentPlayingTrack] = useState<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Spotify track IDs for the "Selfish Heart" album tracks
  const spotifyTrackIds: { [key: number]: string } = {
    1: "6kZ8CS5wMhHCvJpXyj7fjG", // Self Love
    2: "1zPGkKGFRHHRxlKlOBh2PN", // Protect My Peace
    3: "0N1ynMqQP7HLpqRTVcWPkX", // Liquor Talks
    4: "7LhKGqpGJhA5L3fBGRlZJl", // Watch How You Prayin
    5: "4YbrHIpL5R8a1KfxYjp8gY", // 2 Fucks
    6: "3zQDj8ZEywdMUSlgzs5Rwn", // Lose Lose
    7: "2pH2Yz2BhOvJXBoUVXGRsB", // Lies
    8: "1wgqD9mzKNJHLXoKJnC5d5", // Let Me Be
  };

  const handleTrackPlay = (trackId: number) => {
    const spotifyTrackId = spotifyTrackIds[trackId];
    if (spotifyTrackId) {
      // Open Spotify with the specific track
      const spotifyUrl = `https://open.spotify.com/track/${spotifyTrackId}`;
      window.open(spotifyUrl, '_blank');
      
      // Update UI state to show interaction
      setCurrentPlayingTrack(trackId);
      
      // Reset after a short delay
      setTimeout(() => {
        setCurrentPlayingTrack(null);
      }, 2000);
    }
  };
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
                <div className="space-y-4 mb-6">
                  {featuredAlbum.tracks.map((track) => (
                    <div key={track.id} className="bg-country-cream rounded-lg p-4">
                      <div className="flex justify-between items-center mb-3">
                        <span className="font-medium">
                          {track.id}. {track.name}
                        </span>
                        <span className="text-sm text-gray-500">
                          {track.duration}
                        </span>
                      </div>
                      <iframe
                        src={`https://open.spotify.com/embed/track/${spotifyTrackIds[track.id]}?utm_source=generator&theme=0`}
                        width="100%"
                        height="152"
                        frameBorder="0"
                        allowFullScreen
                        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                        loading="lazy"
                        className="rounded"
                      />
                    </div>
                  ))}
                </div>
                <Button 
                  className="bg-country-orange hover:bg-country-orange-light text-white font-semibold"
                  asChild
                >
                  <a 
                    href="https://open.spotify.com/album/2pH2Yz2BhOvJXBoUVXGRsB?si=aEDHRv_-S4qFjkizYbdN_g" 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    <MusicIcon className="w-4 h-4 mr-2" />
                    Listen on Spotify
                  </a>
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
            {albums.map((album, index) => (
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
                    asChild={index === 0 || index === 1 || index === 2}
                  >
                    {index === 0 ? (
                      <a 
                        href="https://open.spotify.com/album/2XdrQtbcsyrpsOnZ8ARwwy?si=YJB9TE0mQeC9c93JeHgsdA" 
                        target="_blank" 
                        rel="noopener noreferrer"
                      >
                        Listen Now →
                      </a>
                    ) : index === 1 ? (
                      <a 
                        href="https://open.spotify.com/album/2x0xmPSTeEFO1Su9q5pfcK?si=tEL8yDT4QuK_xrHPfCzrYQ" 
                        target="_blank" 
                        rel="noopener noreferrer"
                      >
                        Listen Now →
                      </a>
                    ) : index === 2 ? (
                      <a 
                        href="https://open.spotify.com/album/7xPCgkjaGAj1HSkqpkcfVe?si=LhJggzZiScy8AcmAEDgAPQ" 
                        target="_blank" 
                        rel="noopener noreferrer"
                      >
                        Listen Now →
                      </a>
                    ) : (
                      <span>Listen Now →</span>
                    )}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
