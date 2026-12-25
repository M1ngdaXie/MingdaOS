import type React from 'react';
import { Rnd } from 'react-rnd';
import { motion, AnimatePresence } from 'framer-motion';
import { useOS } from '../../context/useOS';
import type { AppConfig } from '../../types';
import { ACCENTS } from '../PixelIcon/icons';
import './Window.css';

interface Props {
  app: AppConfig;
}

export default function Window({ app }: Props) {
  const { state, closeWindow, minimizeWindow, maximizeWindow, focusWindow, moveWindow, resizeWindow } = useOS();
  const win = state.windows[app.id];
  const isFocused = !Object.values(state.windows).some(w => w.isOpen && !w.isMinimized && w.zIndex > win.zIndex);
  const isVisible = win.isOpen && !win.isMinimized;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key={app.id}
          style={{ position: 'fixed', zIndex: win.zIndex, top: 0, left: 0, width: 0, height: 0 }}
          // Fade only: scaling here makes react-rnd measure its bounds offset wrong
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
        >
          <Rnd
            position={win.position}
            size={win.size}
            onDragStop={(_, d) => moveWindow(app.id, d.x, d.y)}
            onResizeStop={(_, __, ref, ___, pos) => {
              resizeWindow(app.id, ref.offsetWidth, ref.offsetHeight);
              moveWindow(app.id, pos.x, pos.y);
            }}
            dragHandleClassName="window-titlebar"
            minWidth={280}
            minHeight={200}
            bounds="window"
            onMouseDown={() => focusWindow(app.id)}
          >
            <div
              className={`window ${isFocused ? 'window--focused' : 'window--unfocused'}`}
              style={{ width: '100%', height: '100%', '--accent': ACCENTS[app.icon] } as React.CSSProperties}
            >
              <div className="window-titlebar">
                <button
                  className="window-btn window-btn--close"
                  onClick={() => closeWindow(app.id)}
                  title="Close"
                  aria-label={`Close ${app.title}`}
                />
                <span className="window-title">{app.title}</span>
                <button
                  className="window-btn window-btn--minimize"
                  onClick={() => minimizeWindow(app.id)}
                  title="Minimize"
                  aria-label={`Minimize ${app.title}`}
                />
                <button
                  className="window-btn window-btn--maximize"
                  onClick={() => maximizeWindow(app.id, window.innerWidth, window.innerHeight)}
                  title="Maximize"
                  aria-label={`Maximize ${app.title}`}
                />
              </div>
              <div className="window-content">
                <app.component />
              </div>
            </div>
          </Rnd>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
