import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PixelIcon from '../PixelIcon/PixelIcon';
import { WALLPAPERS } from '../../config/apps';
import './BootScreen.css';

interface Props {
  onComplete: () => void;
}

export default function BootScreen({ onComplete }: Props) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const doneRef = useRef(false); // guard against StrictMode double-fire

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        const next = p + 2;
        return next > 100 ? 100 : next;
      });
    }, 30);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress >= 100 && !doneRef.current) {
      doneRef.current = true;
      const t1 = setTimeout(() => setVisible(false), 400);
      const t2 = setTimeout(onComplete, 900);
      return () => { clearTimeout(t1); clearTimeout(t2); };
    }
  }, [progress, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="boot-screen"
          style={{ background: WALLPAPERS[0] }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="boot-dialog">
            <PixelIcon name={progress < 35 ? 'seed' : progress < 75 ? 'sprout' : 'treehole'} size={96} />
            <div>
              <h1>Welcome to MingdaOS</h1>
              <div className="boot-progress-track">
                <div className="boot-progress-bar" style={{ width: `${progress}%` }} />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
