import { useEffect, useRef } from 'react';
import PixelIcon from '../PixelIcon/PixelIcon';
import './ContextMenu.css';

interface Props {
  x: number;
  y: number;
  onClose: () => void;
  onChangeWallpaper: () => void;
  onAbout: () => void;
}

export default function ContextMenu({ x, y, onClose, onChangeWallpaper, onAbout }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [onClose]);

  return (
    <div ref={ref} className="context-menu" style={{ left: x, top: y }}>
      <button onClick={() => { onChangeWallpaper(); onClose(); }}>
        <PixelIcon name="picture" size={24} /> Change wallpaper
      </button>
      <button onClick={() => { onAbout(); onClose(); }}>
        <PixelIcon name="about" size={24} /> About Mingda
      </button>
    </div>
  );
}
