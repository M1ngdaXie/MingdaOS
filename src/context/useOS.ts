import { createContext, useContext } from 'react';
import type { OSState } from '../types';

export interface WindowContextType {
  state: OSState;
  openWindow: (id: string) => void;
  closeWindow: (id: string) => void;
  minimizeWindow: (id: string) => void;
  maximizeWindow: (id: string, viewportWidth: number, viewportHeight: number) => void;
  focusWindow: (id: string) => void;
  moveWindow: (id: string, x: number, y: number) => void;
  resizeWindow: (id: string, width: number, height: number) => void;
  setWallpaper: (index: number) => void;
  openMobileApp: (id: string) => void;
  closeMobileApp: () => void;
}

export const WindowContext = createContext<WindowContextType | null>(null);

export function useOS() {
  const ctx = useContext(WindowContext);
  if (!ctx) throw new Error('useOS must be used within WindowProvider');
  return ctx;
}
