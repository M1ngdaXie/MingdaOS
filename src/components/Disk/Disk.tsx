import { APPS } from '../../config/apps';
import DesktopIcon from '../DesktopIcon/DesktopIcon';
import './Disk.css';

/** The file window that lists every app. */
export default function Disk() {
  const items = APPS.filter(app => app.id !== 'disk');

  return (
    <div className="disk">
      <div className="disk-info"><span>{items.length} items</span><span>Double-click to open</span></div>
      <div className="disk-grid">
        {items.map(app => <DesktopIcon key={app.id} app={app} />)}
      </div>
    </div>
  );
}
