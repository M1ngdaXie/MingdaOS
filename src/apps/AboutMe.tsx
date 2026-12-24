import PixelIcon from '../components/PixelIcon/PixelIcon';
import { APP_VERSION } from '../config/version';
import './apps.css';

const SKILLS = ['Java/Spring Cloud', 'Go', 'TypeScript/Bun', 'Redis', 'k3s', 'Microservices'];

export default function AboutMe() {
  return (
    <div className="app">
      <div className="app-hero">
        <div className="portrait"><PixelIcon name="about" size={96} /></div>
        <div>
          <h2 className="app-title">Mingda Xie <span lang="zh-CN">解明达</span></h2>
          <p className="app-lead">Backend Developer · CS Master's @ Northeastern University</p>
        </div>
      </div>
      <p>
        Backend engineer. Distributed systems, infra, and the long tail of
        things that go wrong at 3am. Trust the math, not the institution.
      </p>
      <ul className="tags">
        {SKILLS.map(s => <li key={s}>{s}</li>)}
      </ul>
      <section className="letter">
        <div className="letter-head">
          <h3>Signed identity</h3>
          <a href={`/pgp.asc?v=${APP_VERSION}`} target="_blank" rel="noopener noreferrer">pgp.asc ↗</a>
        </div>
        <pre>{`-----BEGIN PGP SIGNED MESSAGE-----
Hash: SHA512

identity: Mingda Xie

email:    xiemingda2020@gmail.com
pgp:      8C50 AD5D CE0E 949E 39FA  F19D 609C 704E 544A 0BFD
-----BEGIN PGP SIGNATURE-----

iJEEARYKADkWIQSNntaQmSEMuam1aJhRySHSOW66vwUCafyKpRsUgAAAAAAEAA5t
YW51MiwyLjUrMS4xMiwwLDMACgkQUckh0jluur8brQD/RzlXBuVuQnGioNsibNDm
Rm85/5ed2BROS5gaH4FCBrQBALjMapIlyCYBNvIZNQX1eFCY/WNfZQXe3woeZYlP
E/IF
=k1lO
-----END PGP SIGNATURE-----`}</pre>
      </section>
    </div>
  );
}
