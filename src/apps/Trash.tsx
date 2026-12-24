import PixelIcon from '../components/PixelIcon/PixelIcon';
import './apps.css';

export default function Trash() {
  return (
    <div className="app app--center">
      <PixelIcon name="trash" size={96} />
      <h2 className="app-title">The trash is empty.</h2>
      <p className="app-lead">just like my social life</p>
    </div>
  );
}
