import './DesktopIcon.css';
import type { AppConfig } from '../../types';
import PixelIcon from '../PixelIcon/PixelIcon';

interface Props {
  app: AppConfig;
  onOpen: () => void;
}

export default function DesktopIcon({ app, onOpen }: Props) {
  return (
    <button
      className="desktop-icon"
      onDoubleClick={onOpen}
      onKeyDown={e => { if (e.key === 'Enter') onOpen(); }}
    >
      <PixelIcon name={app.icon} size={48} />
      <span className="desktop-icon-label">{app.title}</span>
    </button>
  );
}
