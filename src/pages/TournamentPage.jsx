import { useState, useMemo, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from 'recharts';
import { tournamentApi } from '../api/api';
import './TournamentPage.scss';

const TournamentPage = ({ tournaments }) => {
  const { id } = useParams();
  const tournament = tournaments.find(t => t.id === parseInt(id));
  const [activeStage, setActiveStage] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [showPlayerModal, setShowPlayerModal] = useState(false);
  
  useEffect(() => {
    setActiveStage(0);
    setSearchQuery('');
    setSelectedPlayer(null);
    setShowPlayerModal(false);
  }, [id]);

  if (!tournament) {
    return (
      <div className="not-found">
        <h2>赛事未找到</h2>
        <Link to="/">返回首页</Link>
      </div>
    );
  }

  const allPlayers = useMemo(() => {
    const players = [];
    tournament.stages.forEach(stage => {
      if (stage.groups) {
        stage.groups.forEach(group => {
          group.players.forEach(player => {
            if (!players.find(p => p.id === player.id)) {
              players.push(player);
            }
          });
        });
      }
    });
    return players;
  }, [tournament]);

  const filteredPlayers = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return allPlayers.filter(player => 
      player.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [allPlayers, searchQuery]);

  const currentStage = tournament.stages[activeStage];
  const isGroupStage = currentStage?.groups?.length > 0;
  const isKnockoutStage = currentStage?.matches?.length > 0;

  const knockoutMatches = useMemo(() => {
    if (!currentStage?.matches) return {};
    const rounds = {};
    currentStage.matches.forEach(match => {
      if (!rounds[match.round]) {
        rounds[match.round] = [];
      }
      rounds[match.round].push(match);
    });
    return rounds;
  }, [currentStage]);

  const handlePlayerSelect = (player) => {
    setSelectedPlayer(player);
    setSearchQuery('');
    setShowPlayerModal(true);
  };

  const mockPlayerStats = (player) => {
    const totalKills = player.wins * 8 + player.losses * 4;
    const totalDeaths = player.wins * 2 + player.losses * 6;
    const totalAssists = player.wins * 10 + player.losses * 5;
    
    return {
      kda: ((totalKills + totalAssists) / totalDeaths).toFixed(2),
      kills: totalKills,
      deaths: totalDeaths,
      assists: totalAssists,
      matches: [
        { round: '第1局', score: Math.floor(Math.random() * 10) + 15, kills: Math.floor(Math.random() * 8) + 5, survival: Math.floor(Math.random() * 15) + 20 },
        { round: '第2局', score: Math.floor(Math.random() * 10) + 15, kills: Math.floor(Math.random() * 8) + 5, survival: Math.floor(Math.random() * 15) + 20 },
        { round: '第3局', score: Math.floor(Math.random() * 10) + 15, kills: Math.floor(Math.random() * 8) + 5, survival: Math.floor(Math.random() * 15) + 20 },
        { round: '第4局', score: Math.floor(Math.random() * 10) + 15, kills: Math.floor(Math.random() * 8) + 5, survival: Math.floor(Math.random() * 15) + 20 },
        { round: '第5局', score: Math.floor(Math.random() * 10) + 15, kills: Math.floor(Math.random() * 8) + 5, survival: Math.floor(Math.random() * 15) + 20 },
      ],
      radarData: [
        { skill: '击杀能力', value: Math.floor(Math.random() * 30) + 70 },
        { skill: '生存意识', value: Math.floor(Math.random() * 30) + 70 },
        { skill: '团队配合', value: Math.floor(Math.random() * 30) + 70 },
        { skill: '伤害输出', value: Math.floor(Math.random() * 30) + 70 },
        { skill: '战术策略', value: Math.floor(Math.random() * 30) + 70 },
        { skill: '心态稳定', value: Math.floor(Math.random() * 30) + 70 },
      ]
    };
  };

  return (
    <div className="tournament-page">
      <div className="tournament-page-header">
        <div className="tournament-info">
          <span className="tournament-icon">{tournament.icon}</span>
          <div className="tournament-info-text">
            <h1 className="tournament-name">{tournament.name}</h1>
            <p className="tournament-description">{tournament.description}</p>
          </div>
          <div className="tournament-prize">
            <span className="prize-label">总奖金</span>
            <span className="prize-value neon-text">${tournament.totalPrize.toLocaleString()}</span>
          </div>
        </div>
        {tournament.winner && (
          <div className="tournament-winner">
            <span className="winner-label">🏆 冠军</span>
            <img src={tournament.winner.avatar} alt={tournament.winner.name} className="winner-avatar" />
            <span className="winner-name neon-text">{tournament.winner.name}</span>
          </div>
        )}
      </div>

      <div className="search-section">
        <div className="search-box">
          <input
            type="text"
            className="search-input"
            placeholder="搜索选手..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <span className="search-icon">🔍</span>
        </div>
        {filteredPlayers.length > 0 && (
          <div className="search-results">
            {filteredPlayers.map(player => (
              <div
                key={player.id}
                className="search-result-item"
                onClick={() => handlePlayerSelect(player)}
              >
                <img src={player.avatar} alt={player.name} className="search-result-avatar" />
                <span className="search-result-name">{player.name}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="stage-tabs">
        {tournament.stages.map((stage, index) => (
          <button
            key={stage.id}
            className={`stage-tab ${activeStage === index ? 'active' : ''}`}
            onClick={() => setActiveStage(index)}
          >
            {stage.name}
          </button>
        ))}
      </div>

      {isGroupStage && (
        <div className="stage-content">
          <div className="groups-grid">
            {currentStage.groups.map((group) => (
              <div key={group.id} className="group-card glass-card">
                <h3 className="group-title">{group.name}</h3>
                <div className="group-table">
                  <div className="group-header">
                    <span className="col-rank">排名</span>
                    <span className="col-player">选手</span>
                    <span className="col-score">积分</span>
                    <span className="col-status">状态</span>
                  </div>
                  {group.players.map((player, idx) => (
                    <div key={player.id} className={`group-row ${player.qualified ? 'qualified' : ''}`}>
                      <span className="col-rank">
                        <span className={`rank-badge ${idx < 2 ? 'top' : ''}`}>{idx + 1}</span>
                      </span>
                      <span className="col-player">
                        <img src={player.avatar} alt={player.name} className="player-avatar-sm" />
                        <span>{player.name}</span>
                      </span>
                      <span className="col-score neon-text">{player.score}</span>
                      <span className="col-status">
                        {player.qualified && <span className="qualified-badge">晋级</span>}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {isKnockoutStage && (
        <div className="stage-content">
          <div className="knockout-bracket">
            {Object.entries(knockoutMatches).map(([round, matches]) => (
              <div key={round} className="knockout-round">
                <h3 className="round-title">{round}</h3>
                <div className="round-matches">
                  {matches.map((match) => (
                    <div key={match.id} className="match-card glass-card">
                      <div className={`match-player ${match.winner === match.player1.name ? 'winner' : ''}`}>
                        <img src={match.player1.avatar} alt={match.player1.name} className="match-avatar" />
                        <span className="match-name">{match.player1.name}</span>
                        <span className="match-score neon-text">{match.player1.score}</span>
                      </div>
                      <div className="match-vs">VS</div>
                      <div className={`match-player ${match.winner === match.player2.name ? 'winner' : ''}`}>
                        <img src={match.player2.avatar} alt={match.player2.name} className="match-avatar" />
                        <span className="match-name">{match.player2.name}</span>
                        <span className="match-score neon-text">{match.player2.score}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {showPlayerModal && selectedPlayer && (
        <div className="player-modal-overlay" onClick={() => setShowPlayerModal(false)}>
          <div className="player-modal glass-card" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowPlayerModal(false)}>×</button>
            
            <div className="player-modal-header">
              <img src={selectedPlayer.avatar} alt={selectedPlayer.name} className="player-modal-avatar" />
              <h2 className="player-modal-name neon-text">{selectedPlayer.name}</h2>
            </div>

            <div className="player-modal-stats">
              <div className="stat-box">
                <span className="stat-label">KDA</span>
                <span className="stat-value neon-text">{mockPlayerStats(selectedPlayer).kda}</span>
              </div>
              <div className="stat-box">
                <span className="stat-label">击杀</span>
                <span className="stat-value">{mockPlayerStats(selectedPlayer).kills}</span>
              </div>
              <div className="stat-box">
                <span className="stat-label">死亡</span>
                <span className="stat-value">{mockPlayerStats(selectedPlayer).deaths}</span>
              </div>
              <div className="stat-box">
                <span className="stat-label">助攻</span>
                <span className="stat-value">{mockPlayerStats(selectedPlayer).assists}</span>
              </div>
            </div>

            <div className="player-modal-chart">
              <h3 className="chart-title">六维能力图</h3>
              <ResponsiveContainer width="100%" height={250}>
                <RadarChart data={mockPlayerStats(selectedPlayer).radarData}>
                  <PolarGrid stroke="rgba(255,255,255,0.2)" />
                  <PolarAngleAxis dataKey="skill" stroke="rgba(255,255,255,0.7)" fontSize={12} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="rgba(255,255,255,0.3)" fontSize={10} />
                  <Radar name="能力值" dataKey="value" stroke="#00E0FF" fill="#00E0FF" fillOpacity={0.3} strokeWidth={2} />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            <div className="player-modal-matches">
              <h3 className="chart-title">每局数据</h3>
              <div className="match-details-table">
                <div className="match-details-header">
                  <span>局数</span>
                  <span>得分</span>
                  <span>击杀</span>
                  <span>存活(分钟)</span>
                </div>
                {mockPlayerStats(selectedPlayer).matches.map((match, idx) => (
                  <div key={idx} className="match-details-row">
                    <span>{match.round}</span>
                    <span className="neon-text">{match.score}</span>
                    <span>{match.kills}</span>
                    <span>{match.survival}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TournamentPage;
