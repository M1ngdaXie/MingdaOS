import './apps.css';

const PROJECTS = [
  { name: 'CampusNest', desc: 'Campus housing platform with Spring Cloud microservices, Redis caching, and k3s deployment.', tags: ['Java', 'Spring Cloud', 'Redis', 'k3s'] },
  { name: 'Alfred Bot', desc: 'Personal AI agent — task management, reminders, home automation bridge.', tags: ['Go', 'TypeScript', 'Bun'] },
  { name: 'go-local-rag-email', desc: 'Local-first Gmail assistant: semantic search and AI summaries via RAG, runs offline.', tags: ['Go', 'Qdrant', 'SQLite', 'RAG'] },
  { name: 'Collab Platform', desc: 'Real-time collaborative workspace with WebSocket rooms and conflict resolution.', tags: ['TypeScript', 'Bun', 'WebSocket'] },
  { name: '成语填空', desc: 'Daily Chinese idiom guessing game — Wordle-style, runs at chengyu.m1ngdaxie.com.', tags: ['React', 'TypeScript'] },
  { name: 'Treehole', desc: 'Anonymous ephemeral chat — messages vanish after timeout, no database, no logs.', tags: ['Go', 'WebSocket'] },
];

export default function Projects() {
  return (
    <ul className="app entries">
      {PROJECTS.map(p => (
        <li key={p.name} className="entry">
          <h3>{p.name}</h3>
          <p>{p.desc}</p>
          <ul className="tags">
            {p.tags.map(t => <li key={t}>{t}</li>)}
          </ul>
        </li>
      ))}
    </ul>
  );
}
