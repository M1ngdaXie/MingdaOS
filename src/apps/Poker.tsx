import PixelIcon from '../components/PixelIcon/PixelIcon';
import './apps.css';

export default function Poker() {
  return (
    <div className="app app--center">
      <PixelIcon name="poker" size={96} />
      <h2 className="app-title">Poker is under construction</h2>
      <p className="app-lead">A Texas Hold'em practice tool is in the works.<br />Check back later.</p>
    </div>
  );
}
