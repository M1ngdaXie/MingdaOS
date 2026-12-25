import type { ComponentType } from 'react';
import type { IconName } from '../components/PixelIcon/icons';

export interface WindowState {
  id: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: { x: number; y: number };
  size: { width: number; height: number };
  prevPosition: { x: number; y: number };
  prevSize: { width: number; height: number };
}

export interface AppConfig {
  id: string;
  title: string;
  icon: IconName;
  /** Listed in the menu bar. */
  pinned?: boolean;
  /** Also shown as an icon on the desktop itself. */
  onDesktop?: boolean;
  openAtStart?: boolean;
  defaultSize: { width: number; height: number };
  defaultPosition: { x: number; y: number };
  component: ComponentType;
  externalUrl?: string;
}

export interface OSState {
  windows: Record<string, WindowState>;
  topZ: number;
  wallpaper: number;
  activeAppId: string | null;
}

export type OSAction =
  | { type: 'OPEN'; id: string }
  | { type: 'CLOSE'; id: string }
  | { type: 'MINIMIZE'; id: string }
  | { type: 'MAXIMIZE'; id: string; viewportWidth: number; viewportHeight: number }
  | { type: 'FOCUS'; id: string }
  | { type: 'MOVE'; id: string; x: number; y: number }
  | { type: 'RESIZE'; id: string; width: number; height: number }
  | { type: 'SET_WALLPAPER'; index: number }
  | { type: 'MOBILE_OPEN'; id: string }
  | { type: 'MOBILE_CLOSE' };
