import './DesktopIcon.css';
import type { AppConfig } from '../../types';
import { useOS } from '../../context/useOS';
import PixelIcon from '../PixelIcon/PixelIcon';

export default function DesktopIcon({ app }: { app: AppConfig }) {
  const { openWindow } = useOS();

  function open() {
    if (app.externalUrl) window.open(app.externalUrl, '_blank', 'noopener,noreferrer');
    else openWindow(app.id);
  }

  return (
    <button
      className="desktop-icon"
      // Safari does not focus buttons on click, and focus is what shows the selection
      onClick={e => e.currentTarget.focus()}
      onDoubleClick={open}
      onKeyDown={e => { if (e.key === 'Enter') open(); }}
    >
      <PixelIcon name={app.icon} size={64} />
      <span className="desktop-icon-label">{app.title}</span>
    </button>
  );
}
