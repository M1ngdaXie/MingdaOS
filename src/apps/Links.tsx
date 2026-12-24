import './apps.css';

const LINKS = [
  { label: 'GitHub', sub: 'github.com/m1ngdaxie', url: 'https://github.com/m1ngdaxie' },
  { label: 'Homepage', sub: 'm1ngdaxie.com', url: 'https://m1ngdaxie.com' },
  { label: '成语填空', sub: 'chengyu.m1ngdaxie.com', url: 'https://chengyu.m1ngdaxie.com' },
  { label: 'Email', sub: 'mingda@m1ngdaxie.com', url: 'mailto:mingda@m1ngdaxie.com' },
];

export default function Links() {
  return (
    <div className="app signs">
      {LINKS.map(l => (
        <a key={l.label} className="sign" href={l.url} target="_blank" rel="noopener noreferrer">
          <strong>{l.label}</strong>
          <span>{l.sub}</span>
        </a>
      ))}
    </div>
  );
}
