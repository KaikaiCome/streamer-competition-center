import { Link } from 'react-router-dom';
import { tournaments } from '../data/tournaments';
import './Home.scss';

const Home = () => {
  return (
    <div className="home">
      <div className="home-header">
        <h1 className="home-title">赛事数据中心</h1>
        <p className="home-subtitle">查看各大赛事的精彩数据与选手表现</p>
      </div>

      <div className="tournament-cards">
        {tournaments.map((tournament) => (
          <div key={tournament.id} className="tournament-card glass-card">
            <div className="tournament-card-header">
              <span className="tournament-card-icon">{tournament.icon}</span>
              <div className="tournament-card-info">
                <h3 className="tournament-card-name">{tournament.name}</h3>
                <p className="tournament-card-description">{tournament.description}</p>
              </div>
            </div>
            
            <div className="tournament-card-players">
              <h4 className="players-title">参赛选手</h4>
              <div className="players-grid">
                {tournament.streamers.map((streamer) => (
                  <Link 
                    key={streamer.id}
                    to={`/tournament/${tournament.id}/player/${streamer.id}`}
                    className="player-card glass-card"
                  >
                    <img 
                      src={streamer.avatar} 
                      alt={streamer.name} 
                      className="player-card-avatar"
                    />
                    <div className="player-card-info">
                      <span className="player-card-name">{streamer.name}</span>
                      <span className="player-card-stats">
                        {streamer.totalMatches}场 · {((streamer.wins / streamer.totalMatches) * 100).toFixed(1)}%胜率
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="tournament-card-stats">
              <div className="stat-item">
                <span className="stat-label">总参赛选手</span>
                <span className="stat-value">{tournament.streamers.length}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">总比赛场次</span>
                <span className="stat-value">
                  {tournament.streamers.reduce((sum, s) => sum + s.totalMatches, 0)}
                </span>
              </div>
              <div className="stat-item">
                <span className="stat-label">总奖金池</span>
                <span className="stat-value">
                  $
                  {tournament.streamers.reduce((sum, s) => sum + s.bountyEarnings, 0).toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
