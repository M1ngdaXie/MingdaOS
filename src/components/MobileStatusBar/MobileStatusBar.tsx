import { useEffect, useState } from 'react';
import PixelIcon from '../PixelIcon/PixelIcon';
import './MobileStatusBar.css';

export default function MobileStatusBar() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="mobile-statusbar">
      <span className="mobile-statusbar-logo"><PixelIcon name="treehole" size={24} /> MingdaOS</span>
      <time>{now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}</time>
    </header>
  );
}
