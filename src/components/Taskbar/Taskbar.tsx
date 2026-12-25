import type React from 'react';
import { useOS } from '../../context/useOS';
import { APPS } from '../../config/apps';
import { ACCENTS } from '../PixelIcon/icons';
import PixelIcon from '../PixelIcon/PixelIcon';
import './Taskbar.css';

/** One tab per open window: brings it forward, or minimizes it if already in front. */
export default function Taskbar() {
  const { state, focusWindow, minimizeWindow } = useOS();
  const open = APPS.filter(app => state.windows[app.id].isOpen);
  const visible = open.map(app => state.windows[app.id]).filter(w => !w.isMinimized);
  const frontId = visible.sort((a, b) => b.zIndex - a.zIndex)[0]?.id;

  return (
    <nav className="taskbar" aria-label="Open windows">
      {open.map(app => {
        const isFront = app.id === frontId;
        return (
          <button
            key={app.id}
            className={isFront ? 'taskbar-tab taskbar-tab--front' : 'taskbar-tab'}
            style={{ '--accent': ACCENTS[app.icon] } as React.CSSProperties}
            aria-pressed={isFront}
            onClick={() => (isFront ? minimizeWindow(app.id) : focusWindow(app.id))}
          >
            <PixelIcon name={app.icon} size={24} />
            <span>{app.title}</span>
          </button>
        );
      })}
    </nav>
  );
}
