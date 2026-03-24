import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import KPICards from '../components/KPICards/KPICards';
import Charts from '../components/Charts/Charts';
import MatchRecords from '../components/MatchRecords/MatchRecords';
import { streamerApi } from '../api/api';
import './PlayerPage.scss';

const PlayerPage = ({ tournaments }) => {
  const { tournamentId, playerId } = useParams();
  const [playerData, setPlayerData] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const tournament = tournaments.find(t => t.id === parseInt(tournamentId));
  
  useEffect(() => {
    const fetchPlayerData = async () => {
      try {
        const response = await streamerApi.getById(playerId);
        setPlayerData(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching player data:', error);
        setLoading(false);
      }
    };

    fetchPlayerData();
  }, [playerId]);
  
  if (loading) {
    return <div className="app-container">Loading...</div>;
  }
  
  if (!tournament || !playerData) {
    return (
      <div className="not-found">
        <h2>选手未找到</h2>
        <Link to="/">返回首页</Link>
      </div>
    );
  }

  return (
    <div className="player-page">
      <div className="player-page-header">
        <div className="player-info">
          <img 
            src={playerData.avatar} 
            alt={playerData.name} 
            className="player-avatar"
          />
          <div className="player-details">
            <h1 className="player-name">{playerData.name}</h1>
            <div className="player-tournament">
              <Link to={`/tournament/${tournament.id}`} className="tournament-link">
                <span className="tournament-icon">{tournament.icon}</span>
                <span className="tournament-name">{tournament.name}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="player-content">
        <KPICards streamer={playerData} />
        <Charts streamer={playerData} />
        <MatchRecords matches={playerData.matches} />
      </div>
    </div>
  );
};

export default PlayerPage;
