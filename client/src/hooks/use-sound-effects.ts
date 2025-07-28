import { useRef, useCallback } from 'react';

// Define sound effect types
export type SoundEffect = 
  | 'button-hover'
  | 'button-click'
  | 'cart-add'
  | 'page-navigation'
  | 'success'
  | 'error'
  | 'whoosh'
  | 'cowbell'
  | 'guitar-strum'
  | 'harmonica';

// Sound effect configurations with country rap themed audio
const soundEffects: Record<SoundEffect, { frequency: number; duration: number; volume: number }> = {
  'button-hover': { frequency: 330, duration: 100, volume: 0.1 },
  'button-click': { frequency: 440, duration: 150, volume: 0.2 },
  'cart-add': { frequency: 523, duration: 200, volume: 0.3 },
  'page-navigation': { frequency: 392, duration: 250, volume: 0.2 },
  'success': { frequency: 659, duration: 400, volume: 0.3 },
  'error': { frequency: 220, duration: 300, volume: 0.3 },
  'whoosh': { frequency: 150, duration: 200, volume: 0.15 },
  'cowbell': { frequency: 800, duration: 100, volume: 0.25 },
  'guitar-strum': { frequency: 196, duration: 300, volume: 0.2 },
  'harmonica': { frequency: 587, duration: 250, volume: 0.2 }
};

export function useSoundEffects() {
  const audioContextRef = useRef<AudioContext | null>(null);
  const isEnabledRef = useRef(true);

  // Initialize audio context on first use
  const getAudioContext = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    return audioContextRef.current;
  }, []);

  // Play a sound effect
  const playSound = useCallback((effect: SoundEffect) => {
    if (!isEnabledRef.current) return;

    try {
      const audioContext = getAudioContext();
      const config = soundEffects[effect];
      
      // Create oscillator for the base tone
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.setValueAtTime(config.frequency, audioContext.currentTime);
      
      // Add some country/western flavor based on effect type
      switch (effect) {
        case 'guitar-strum':
          oscillator.type = 'sawtooth';
          // Add slight frequency slide down for guitar-like effect
          oscillator.frequency.exponentialRampToValueAtTime(
            config.frequency * 0.9, 
            audioContext.currentTime + config.duration / 1000
          );
          break;
        case 'harmonica':
          oscillator.type = 'square';
          break;
        case 'cowbell':
          oscillator.type = 'triangle';
          break;
        case 'whoosh':
          oscillator.type = 'sawtooth';
          oscillator.frequency.exponentialRampToValueAtTime(
            config.frequency * 0.5, 
            audioContext.currentTime + config.duration / 1000
          );
          break;
        default:
          oscillator.type = 'sine';
      }
      
      // Volume envelope
      gainNode.gain.setValueAtTime(0, audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(config.volume, audioContext.currentTime + 0.01);
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + config.duration / 1000);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + config.duration / 1000);
      
    } catch (error) {
      console.warn('Sound effect failed to play:', error);
    }
  }, [getAudioContext]);

  // Play multiple sounds in sequence (for complex effects)
  const playSequence = useCallback((effects: SoundEffect[], delay: number = 100) => {
    effects.forEach((effect, index) => {
      setTimeout(() => playSound(effect), index * delay);
    });
  }, [playSound]);

  // Toggle sound effects on/off
  const toggleSound = useCallback(() => {
    isEnabledRef.current = !isEnabledRef.current;
    return isEnabledRef.current;
  }, []);

  // Get current sound state
  const isSoundEnabled = useCallback(() => isEnabledRef.current, []);

  return {
    playSound,
    playSequence,
    toggleSound,
    isSoundEnabled
  };
}