import PixelIcon from '../components/PixelIcon/PixelIcon';
import './apps.css';

export default function Chengyu() {
  return (
    <div className="app app--center">
      <PixelIcon name="chengyu" size={96} />
      <h2 className="app-title" lang="zh-CN">成语填空</h2>
      <p className="app-lead">Wordle-style Chinese idiom guessing game</p>
      <p>
        Guess the 4-character Chinese idiom (成语) in 6 tries.
        Correct characters turn green, misplaced turn yellow.
        A new puzzle drops every day at midnight.
      </p>
      <a className="btn" href="https://chengyu.m1ngdaxie.com" target="_blank" rel="noopener noreferrer">
        Launch game
      </a>
    </div>
  );
}
