import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Volume2, VolumeX } from "lucide-react";
import { useSoundEffects } from "@/hooks/use-sound-effects";

export function SoundToggle() {
  const { toggleSound, isSoundEnabled, playSound } = useSoundEffects();
  const [enabled, setEnabled] = useState(isSoundEnabled());

  const handleToggle = () => {
    const newState = toggleSound();
    setEnabled(newState);
    
    if (newState) {
      // Play a sound to confirm audio is enabled
      playSound('success');
    }
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={handleToggle}
      className="text-white hover:bg-country-brown fixed top-4 right-4 z-[60]"
      title={enabled ? "Disable sound effects" : "Enable sound effects"}
    >
      {enabled ? (
        <Volume2 className="h-5 w-5" />
      ) : (
        <VolumeX className="h-5 w-5" />
      )}
    </Button>
  );
}