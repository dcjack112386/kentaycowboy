import { useState } from "react";
import { Play, Pause, SkipBack, SkipForward } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

interface Track {
  id: number;
  title: string;
  artist: string;
  duration: string;
  cover: string;
}

interface MusicPlayerProps {
  tracks: Track[];
  currentTrack?: Track;
}

export default function MusicPlayer({ tracks, currentTrack }: MusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState([25]);
  const [currentTime] = useState("1:23");
  
  const displayTrack = currentTrack || tracks[0];
  
  // Spotify album information
  const spotifyAlbum = {
    id: "2pH2Yz2BhOvJXBoUVXGRsB",
    embedUrl: "https://open.spotify.com/embed/album/2pH2Yz2BhOvJXBoUVXGRsB?utm_source=generator&theme=0",
    title: "Latest Album",
    artist: "Kentay Cowboy"
  };

  return (
    <div className="bg-country-brown rounded-lg p-6 text-white">
      <h3 className="text-xl font-serif mb-4 text-center">Now Playing</h3>
      
      {/* Spotify Album Embed */}
      <div className="mb-6">
        <iframe 
          src={spotifyAlbum.embedUrl}
          width="100%" 
          height="352" 
          style={{ border: 0, borderRadius: '12px' }}
          allowFullScreen
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
          loading="lazy"
        />
      </div>

      {displayTrack && (
        <>
          <div className="flex items-center space-x-4 mb-4">
            <img 
              src={displayTrack.cover} 
              alt="Track cover" 
              className="w-16 h-16 rounded object-cover"
            />
            <div className="flex-1">
              <h4 className="font-semibold">{displayTrack.title}</h4>
              <p className="text-country-tan">{displayTrack.artist}</p>
            </div>
          </div>
        </>
      )}
      {displayTrack && (
        <div className="space-y-4">
          <div className="flex items-center justify-center space-x-6">
            <Button 
              variant="ghost" 
              size="icon"
              className="text-white hover:text-country-orange-light hover:bg-country-brown-dark"
            >
              <SkipBack className="h-6 w-6" />
            </Button>
            <Button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="bg-country-orange hover:bg-country-orange-light w-12 h-12 rounded-full"
            >
              {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6 ml-1" />}
            </Button>
            <Button 
              variant="ghost" 
              size="icon"
              className="text-white hover:text-country-orange-light hover:bg-country-brown-dark"
            >
              <SkipForward className="h-6 w-6" />
            </Button>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-country-tan">{currentTime}</span>
            <Slider
              value={progress}
              onValueChange={setProgress}
              max={100}
              step={1}
              className="flex-1"
            />
            <span className="text-sm text-country-tan">{displayTrack.duration}</span>
          </div>
        </div>
      )}
    </div>
  );
}
