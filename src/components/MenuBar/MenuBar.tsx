import { useEffect, useState } from 'react';
import { useOS } from '../../context/WindowContext';
import { APPS } from '../../config/apps';
import PixelIcon from '../PixelIcon/PixelIcon';
import './MenuBar.css';

interface Props {
  onChangeWallpaper: () => void;
}

const MENU_APPS = APPS.filter(app => app.pinned);

export default function MenuBar({ onChangeWallpaper }: Props) {
  const { openWindow } = useOS();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="menubar">
      <span className="menubar-logo"><PixelIcon name="treehole" size={24} /> MingdaOS</span>
      <nav className="menubar-nav">
        {MENU_APPS.map(app => (
          <button key={app.id} onClick={() => openWindow(app.id)}>{app.title}</button>
        ))}
        <button onClick={onChangeWallpaper}>Wallpaper</button>
      </nav>
      <time className="menubar-clock">
        {now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
        <b>{now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}</b>
      </time>
    </header>
  );
}
