import { useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import MenuBar from '../MenuBar/MenuBar';
import Taskbar from '../Taskbar/Taskbar';
import DesktopIcon from '../DesktopIcon/DesktopIcon';
import Window from '../Window/Window';
import ContextMenu from '../ContextMenu/ContextMenu';
import MobileStatusBar from '../MobileStatusBar/MobileStatusBar';
import MobileHomeScreen from '../MobileHomeScreen/MobileHomeScreen';
import MobileAppView from '../MobileAppView/MobileAppView';
import { useOS } from '../../context/useOS';
import { useMobile } from '../../hooks/useMobile';
import { APPS, WALLPAPERS } from '../../config/apps';
import './Desktop.css';

export default function Desktop() {
  const { state, openWindow, setWallpaper, openMobileApp, closeMobileApp } = useOS();
  const isMobile = useMobile();
  const [ctxMenu, setCtxMenu] = useState<{ x: number; y: number } | null>(null);

  const closeMenu = useCallback(() => setCtxMenu(null), []);
  const nextWallpaper = () => setWallpaper((state.wallpaper + 1) % WALLPAPERS.length);
  const wallpaper = { background: WALLPAPERS[state.wallpaper] };

  if (isMobile) {
    return (
      <div className="desktop" style={wallpaper}>
        <MobileStatusBar />
        <AnimatePresence mode="wait">
          {state.activeAppId == null
            ? <MobileHomeScreen key="home" onOpenApp={openMobileApp} />
            : <MobileAppView key={state.activeAppId} appId={state.activeAppId} onBack={closeMobileApp} />
          }
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div
      className="desktop"
      style={wallpaper}
      onContextMenu={e => {
        e.preventDefault();
        setCtxMenu({ x: e.clientX, y: e.clientY });
      }}
      onClick={closeMenu}
    >
      <MenuBar onChangeWallpaper={nextWallpaper} />

      <div className="desktop-icons">
        {APPS.filter(app => app.onDesktop).map(app => <DesktopIcon key={app.id} app={app} />)}
      </div>

      {APPS.filter(app => !app.externalUrl).map(app => (
        <Window key={app.id} app={app} />
      ))}

      <Taskbar />

      {ctxMenu && (
        <ContextMenu
          x={ctxMenu.x}
          y={ctxMenu.y}
          onClose={closeMenu}
          onChangeWallpaper={nextWallpaper}
          onAbout={() => openWindow('about')}
        />
      )}
    </div>
  );
}
