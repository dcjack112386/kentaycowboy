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

// Sound effect configurations with gunshot themed audio
const soundEffects: Record<SoundEffect, { frequency: number; duration: number; volume: number }> = {
  'button-hover': { frequency: 120, duration: 80, volume: 0.15 },
  'button-click': { frequency: 180, duration: 200, volume: 0.25 },
  'cart-add': { frequency: 150, duration: 250, volume: 0.3 },
  'page-navigation': { frequency: 140, duration: 220, volume: 0.2 },
  'success': { frequency: 160, duration: 300, volume: 0.3 },
  'error': { frequency: 100, duration: 400, volume: 0.35 },
  'whoosh': { frequency: 80, duration: 150, volume: 0.2 },
  'cowbell': { frequency: 200, duration: 180, volume: 0.25 },
  'guitar-strum': { frequency: 130, duration: 250, volume: 0.25 },
  'harmonica': { frequency: 170, duration: 200, volume: 0.25 }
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
      
      // Create noise-based gunshot sound
      const bufferSize = audioContext.sampleRate * (config.duration / 1000);
      const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate);
      const output = buffer.getChannelData(0);
      
      // Generate white noise for gunshot base
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }
      
      // Create buffer source and filters for gunshot character
      const source = audioContext.createBufferSource();
      const gainNode = audioContext.createGain();
      const filterNode = audioContext.createBiquadFilter();
      
      source.buffer = buffer;
      source.connect(filterNode);
      filterNode.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      // Configure filter for different gunshot types
      switch (effect) {
        case 'button-hover':
          // Light gunshot click
          filterNode.type = 'highpass';
          filterNode.frequency.setValueAtTime(800, audioContext.currentTime);
          break;
        case 'button-click':
          // Sharp gunshot
          filterNode.type = 'bandpass';
          filterNode.frequency.setValueAtTime(400, audioContext.currentTime);
          filterNode.Q.setValueAtTime(3, audioContext.currentTime);
          break;
        case 'cart-add':
        case 'success':
          // Deeper gunshot
          filterNode.type = 'lowpass';
          filterNode.frequency.setValueAtTime(300, audioContext.currentTime);
          break;
        case 'error':
          // Heavy gunshot
          filterNode.type = 'lowpass';
          filterNode.frequency.setValueAtTime(200, audioContext.currentTime);
          break;
        default:
          // Standard gunshot
          filterNode.type = 'bandpass';
          filterNode.frequency.setValueAtTime(config.frequency, audioContext.currentTime);
          filterNode.Q.setValueAtTime(2, audioContext.currentTime);
      }
      
      // Sharp attack and quick decay for gunshot envelope
      gainNode.gain.setValueAtTime(0, audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(config.volume, audioContext.currentTime + 0.005);
      gainNode.gain.exponentialRampToValueAtTime(config.volume * 0.3, audioContext.currentTime + 0.02);
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + config.duration / 1000);
      
      source.start(audioContext.currentTime);
      source.stop(audioContext.currentTime + config.duration / 1000);
      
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