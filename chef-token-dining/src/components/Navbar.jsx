import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          Chef Token Dining
        </Link>
        <ul className="navbar-menu">
          <li>
            <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
              셰프 탐색
            </Link>
          </li>
          <li>
            <Link to="/portfolio" className={location.pathname === '/portfolio' ? 'active' : ''}>
              내 토큰
            </Link>
          </li>
          <li>
            <Link to="/redemption" className={location.pathname === '/redemption' ? 'active' : ''}>
              교환 내역
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
