import type React from 'react';
import { useRef } from 'react';
import { motion } from 'framer-motion';
import { APPS } from '../../config/apps';
import { ACCENTS } from '../PixelIcon/icons';
import './MobileAppView.css';

interface Props {
  appId: string;
  onBack: () => void;
}

export default function MobileAppView({ appId, onBack }: Props) {
  const app = APPS.find(a => a.id === appId);
  const touchStartY = useRef<number | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  if (!app) return null;

  const AppComponent = app.component;

  return (
    <motion.div
      className="mobile-app-view"
      style={{ '--accent': ACCENTS[app.icon] } as React.CSSProperties}
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      onTouchStart={e => {
        // Only a pull from the very top goes back; otherwise it is a normal scroll
        touchStartY.current = contentRef.current?.scrollTop ? null : e.touches[0].clientY;
      }}
      onTouchEnd={e => {
        if (touchStartY.current !== null && e.changedTouches[0].clientY - touchStartY.current > 60) onBack();
        touchStartY.current = null;
      }}
    >
      <div className="mobile-app-topbar">
        <button className="mobile-back-btn" onClick={onBack}>
          ← Home
        </button>
        <span className="mobile-app-title">{app.title}</span>
        <span className="mobile-app-topbar-spacer" />
      </div>
      <div className="mobile-app-content" ref={contentRef}>
        <AppComponent />
      </div>
    </motion.div>
  );
}
