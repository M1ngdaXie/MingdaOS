import { APPS } from '../../config/apps';
import PixelIcon from '../PixelIcon/PixelIcon';
import './MobileHomeScreen.css';

interface Props {
  onOpenApp: (id: string) => void;
}

export default function MobileHomeScreen({ onOpenApp }: Props) {
  return (
    <main className="mobile-home">
      <button className="nameplate" onClick={() => onOpenApp('about')}>
        <span className="nameplate-photo"><PixelIcon name="about" size={64} /></span>
        <span><strong>Mingda Xie</strong>Backend developer</span>
      </button>
      <div className="mobile-icon-grid">
        {APPS.filter(app => app.id !== 'disk').map(app => (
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
