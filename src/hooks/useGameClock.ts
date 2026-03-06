import { useEffect, useRef } from 'react';
import { useGameStore } from '../store/gameStore';

export const useGameClock = () => {
  const { gameSpeed, advanceTime, tutorialActive } = useGameStore();
  const intervalRef = useRef<number | null>(null);
  
  useEffect(() => {
    // Clear existing interval
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    
    // Don't run clock during tutorial or when paused
    if (gameSpeed === 0 || tutorialActive) return;
    
    // Set interval based on speed (faster speed = shorter interval)
    const baseInterval = 1000; // 1 second base
    const interval = baseInterval / gameSpeed;
    
    intervalRef.current = window.setInterval(() => {
      advanceTime();
    }, interval);
    
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [gameSpeed, advanceTime, tutorialActive]);
  
  return null;
};
