import React, { useReducer, useCallback } from 'react';
import type { AppConfig, OSState, OSAction, WindowState } from '../types';
import { APPS } from '../config/apps';
import { WindowContext } from './useOS';
import { MENUBAR_HEIGHT, TASKBAR_HEIGHT } from '../config/layout';

/** Shrinks and shifts a window's default frame so it fits the current screen. */
function fitToScreen({ defaultPosition: pos, defaultSize: size }: AppConfig) {
  const bottom = window.innerHeight - TASKBAR_HEIGHT - 12;
  const width = Math.min(size.width, window.innerWidth - 24);
  const height = Math.min(size.height, bottom - MENUBAR_HEIGHT - 12);
  return {
    size: { width, height },
    position: {
      x: Math.max(12, Math.min(pos.x, window.innerWidth - width - 12)),
      y: Math.max(MENUBAR_HEIGHT + 12, Math.min(pos.y, bottom - height)),
    },
  };
}

const BASE_Z = 10;

function initState(): OSState {
  const windows: Record<string, WindowState> = {};
  let topZ = BASE_Z;
  for (const app of APPS) {
    const { position, size } = fitToScreen(app);
    windows[app.id] = {
      id: app.id,
      isOpen: !!app.openAtStart,
      isMinimized: false,
      isMaximized: false,
      zIndex: app.openAtStart ? ++topZ : 1,
      position,
      size,
      prevPosition: position,
      prevSize: size,
    };
  }
  return { windows, topZ, wallpaper: 0, activeAppId: null };
}

function reducer(state: OSState, action: OSAction): OSState {
  switch (action.type) {
    case 'OPEN': {
      const base = state.topZ + 1;
      // Normalize z-indices if we're approaching Dock's z-index (500)
      if (base >= 480) {
        const openWindows = Object.values(state.windows).filter(w => w.isOpen && w.id !== action.id);
        openWindows.sort((a, b) => a.zIndex - b.zIndex);
        const normalized: Record<string, WindowState> = { ...state.windows };
        openWindows.forEach((w, i) => { normalized[w.id] = { ...w, zIndex: 10 + i }; });
        normalized[action.id] = {
          ...state.windows[action.id],
          isOpen: true,
          isMinimized: false,
          zIndex: 10 + openWindows.length,
        };
        return { ...state, topZ: 10 + openWindows.length, windows: normalized };
      }
      return {
        ...state,
        topZ: base,
        windows: {
          ...state.windows,
          [action.id]: {
            ...state.windows[action.id],
            isOpen: true,
            isMinimized: false,
            zIndex: base,
          },
        },
      };
    }
    case 'CLOSE':
      return {
        ...state,
        windows: {
          ...state.windows,
          [action.id]: { ...state.windows[action.id], isOpen: false, isMinimized: false, isMaximized: false },
        },
      };
    case 'MINIMIZE':
      return {
        ...state,
        windows: {
          ...state.windows,
          [action.id]: { ...state.windows[action.id], isMinimized: true },
        },
      };
    case 'MAXIMIZE': {
      const win = state.windows[action.id];
      if (win.isMaximized) {
        return {
          ...state,
          windows: {
            ...state.windows,
            [action.id]: {
              ...win,
              isMaximized: false,
              position: { ...win.prevPosition },
              size: { ...win.prevSize },
            },
          },
        };
      }
      return {
        ...state,
        windows: {
          ...state.windows,
          [action.id]: {
            ...win,
            isMaximized: true,
            prevPosition: { ...win.position },
            prevSize: { ...win.size },
            position: { x: 0, y: MENUBAR_HEIGHT },
            // viewport dims passed in from caller — keeps reducer pure
            size: { width: action.viewportWidth, height: action.viewportHeight - MENUBAR_HEIGHT - TASKBAR_HEIGHT },
          },
        },
      };
    }
    case 'FOCUS': {
      const base = state.topZ + 1;
      if (base >= 480) {
        const openWindows = Object.values(state.windows).filter(w => w.isOpen && w.id !== action.id);
        openWindows.sort((a, b) => a.zIndex - b.zIndex);
        const normalized: Record<string, WindowState> = { ...state.windows };
        openWindows.forEach((w, i) => { normalized[w.id] = { ...w, zIndex: 10 + i }; });
        normalized[action.id] = { ...state.windows[action.id], zIndex: 10 + openWindows.length, isMinimized: false };
        return { ...state, topZ: 10 + openWindows.length, windows: normalized };
      }
      return {
        ...state,
        topZ: base,
        windows: {
          ...state.windows,
          [action.id]: { ...state.windows[action.id], zIndex: base, isMinimized: false },
        },
      };
    }
    case 'MOVE':
      return {
        ...state,
        windows: {
          ...state.windows,
          [action.id]: { ...state.windows[action.id], position: { x: action.x, y: action.y }, isMaximized: false },
        },
      };
    case 'RESIZE':
      return {
        ...state,
        windows: {
          ...state.windows,
          [action.id]: { ...state.windows[action.id], size: { width: action.width, height: action.height }, isMaximized: false },
        },
      };
    case 'SET_WALLPAPER':
      return { ...state, wallpaper: action.index };
    case 'MOBILE_OPEN':
      return { ...state, activeAppId: action.id };
    case 'MOBILE_CLOSE':
      return { ...state, activeAppId: null };
    default:
      return state;
  }
}

export function WindowProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, initState);

  const openWindow = useCallback((id: string) => dispatch({ type: 'OPEN', id }), []);
  const closeWindow = useCallback((id: string) => dispatch({ type: 'CLOSE', id }), []);
  const minimizeWindow = useCallback((id: string) => dispatch({ type: 'MINIMIZE', id }), []);
  const maximizeWindow = useCallback((id: string, viewportWidth: number, viewportHeight: number) => dispatch({ type: 'MAXIMIZE', id, viewportWidth, viewportHeight }), []);
  const focusWindow = useCallback((id: string) => dispatch({ type: 'FOCUS', id }), []);
  const moveWindow = useCallback((id: string, x: number, y: number) => dispatch({ type: 'MOVE', id, x, y }), []);
  const resizeWindow = useCallback((id: string, w: number, h: number) => dispatch({ type: 'RESIZE', id, width: w, height: h }), []);
  const setWallpaper = useCallback((index: number) => dispatch({ type: 'SET_WALLPAPER', index }), []);
  const openMobileApp = useCallback((id: string) => dispatch({ type: 'MOBILE_OPEN', id }), []);
  const closeMobileApp = useCallback(() => dispatch({ type: 'MOBILE_CLOSE' }), []);

  return (
    <WindowContext.Provider value={{ state, openWindow, closeWindow, minimizeWindow, maximizeWindow, focusWindow, moveWindow, resizeWindow, setWallpaper, openMobileApp, closeMobileApp }}>
      {children}
    </WindowContext.Provider>
  );
}
