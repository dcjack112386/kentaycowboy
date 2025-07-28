import { Button } from "@/components/ui/button";
import { useSoundEffects } from "@/hooks/use-sound-effects";
import { forwardRef } from "react";

interface SoundButtonProps extends React.ComponentProps<typeof Button> {
  soundEffect?: 'button-hover' | 'button-click' | 'cart-add' | 'success' | 'guitar-strum' | 'cowbell';
  hoverSound?: boolean;
}

export const SoundButton = forwardRef<HTMLButtonElement, SoundButtonProps>(
  ({ soundEffect = 'button-click', hoverSound = true, children, onClick, onMouseEnter, ...props }, ref) => {
    const { playSound } = useSoundEffects();

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      playSound(soundEffect);
      onClick?.(e);
    };

    const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (hoverSound) {
        playSound('button-hover');
      }
      onMouseEnter?.(e);
    };

    return (
      <Button
        ref={ref}
        onClick={handleClick}
        onMouseEnter={handleMouseEnter}
        {...props}
      >
        {children}
      </Button>
    );
  }
);

SoundButton.displayName = "SoundButton";