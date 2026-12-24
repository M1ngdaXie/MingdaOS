import './Dock.css';
import { useOS } from '../../context/WindowContext';
import { APPS } from '../../config/apps';
import PixelIcon from '../PixelIcon/PixelIcon';

export default function Dock() {
  const { state, openWindow, focusWindow } = useOS();
  const items = APPS.filter(app => app.pinned || state.windows[app.id].isOpen);

  return (
    <nav className="dock" aria-label="Dock">
      {items.map(app => {
        const { isOpen } = state.windows[app.id];
        return (
          <button
            key={app.id}
            className={`dock-item ${isOpen ? 'dock-item--open' : ''}`}
            aria-label={app.title}
            data-label={app.title}
            // focusWindow also restores minimized windows
            onClick={() => (isOpen ? focusWindow(app.id) : openWindow(app.id))}
          >
            <PixelIcon name={app.icon} size={48} />
          </button>
        );
      })}
    </nav>
  );
}
