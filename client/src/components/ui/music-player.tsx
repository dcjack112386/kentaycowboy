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
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  
  const currentTrack_ = currentTrack || tracks[currentTrackIndex];
  
  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % tracks.length);
  };
  
  const previousTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + tracks.length) % tracks.length);
  };

  return (
    <div className="bg-country-brown rounded-lg p-6 text-white">
      <h3 className="text-xl font-serif mb-4 text-center">Now Playing</h3>
      
      <div className="flex items-center space-x-4 mb-4">
        <img 
          src={currentTrack_.cover} 
          alt="Track cover" 
          className="w-16 h-16 rounded object-cover"
        />
        <div className="flex-1">
          <h4 className="font-semibold">{currentTrack_.title}</h4>
          <p className="text-country-tan">{currentTrack_.artist}</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-center space-x-6">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={previousTrack}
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
            onClick={nextTrack}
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
          <span className="text-sm text-country-tan">{currentTrack_.duration}</span>
        </div>
      </div>
    </div>
  );
}
