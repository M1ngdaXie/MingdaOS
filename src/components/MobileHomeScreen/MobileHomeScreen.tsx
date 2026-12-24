import { APPS } from '../../config/apps';
import PixelIcon from '../PixelIcon/PixelIcon';
import './MobileHomeScreen.css';

interface Props {
  onOpenApp: (id: string) => void;
}

export default function MobileHomeScreen({ onOpenApp }: Props) {
  return (
    <main className="mobile-home">
      <button className="nameplate nameplate--mobile" onClick={() => onOpenApp('about')}>
        <strong>Mingda Xie</strong>
        <span>Backend developer</span>
      </button>
      <div className="mobile-icon-grid">
        {APPS.map(app => (
          <button
            key={app.id}
            className="mobile-icon-cell"
            onClick={() =>
              app.externalUrl
                ? window.open(app.externalUrl, '_blank', 'noopener,noreferrer')
                : onOpenApp(app.id)
            }
          >
            <span className="mobile-icon-slot"><PixelIcon name={app.icon} size={48} /></span>
            <span className="mobile-icon-label">{app.title}</span>
          </button>
        ))}
      </div>
    </main>
  );
}
