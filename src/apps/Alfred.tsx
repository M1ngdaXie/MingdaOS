import PixelIcon from '../components/PixelIcon/PixelIcon';
import './apps.css';

const FEATURES = ['Task & reminder management', 'Telegram bot interface', 'Home automation bridge', 'LLM-powered command routing'];

export default function Alfred() {
  return (
    <div className="app">
      <div className="app-hero">
        <div className="portrait"><PixelIcon name="alfred" size={96} /></div>
        <div>
          <h2 className="app-title">Alfred</h2>
          <p className="app-lead">Personal AI Agent</p>
        </div>
      </div>
      <p>
        Alfred is my self-hosted AI agent running on k3s. It handles task management, reminders,
        Telegram notifications, and acts as a personal ops layer for my homelab stack.
      </p>
      <ul className="bullets">
        {FEATURES.map(f => <li key={f}>{f}</li>)}
      </ul>
    </div>
  );
}
