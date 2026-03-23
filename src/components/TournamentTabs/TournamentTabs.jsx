import { Link, useLocation } from 'react-router-dom';
import './TournamentTabs.scss';

const Navigation = ({ tournaments }) => {
  const location = useLocation();
  
  return (
    <nav className="navigation">
      <div className="navigation-container">
        {tournaments.map((tournament) => (
          <Link
            key={tournament.id}
            to={`/tournament/${tournament.id}`}
            className={`nav-item ${location.pathname === `/tournament/${tournament.id}` ? 'active' : ''}`}
          >
            <span className="nav-icon">{tournament.icon}</span>
            <span className="nav-text">{tournament.name}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default Navigation;
