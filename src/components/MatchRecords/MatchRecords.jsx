import { useState } from 'react';
import './MatchRecords.scss';

const MatchRecords = ({ matches }) => {
  const [filter, setFilter] = useState('all');

  const filteredMatches = matches.filter(match => {
    if (filter === 'all') return true;
    return match.type === filter;
  });

  return (
    <div className="match-records glass-card">
      <div className="match-records-header">
        <h3 className="match-records-title">近期赛事记录</h3>
        <div className="match-records-filters">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            全部赛事
          </button>
          <button 
            className={`filter-btn ${filter === 'official' ? 'active' : ''}`}
            onClick={() => setFilter('official')}
          >
            🌐 官方赛事
          </button>
          <button 
            className={`filter-btn ${filter === 'bounty' ? 'active' : ''}`}
            onClick={() => setFilter('bounty')}
          >
            🏆 赏金赛
          </button>
        </div>
      </div>
      <div className="match-records-table-wrapper">
        <table className="match-records-table">
          <thead>
            <tr>
              <th>日期</th>
              <th>赛事名称</th>
              <th>对手</th>
              <th>结果</th>
              <th>K/D/A</th>
              <th>伤害</th>
              <th>奖金池</th>
            </tr>
          </thead>
          <tbody>
            {filteredMatches.map((match) => (
              <tr key={match.id}>
                <td className="date-cell">{match.date}</td>
                <td className="name-cell">
                  <span className={`match-type-badge ${match.type}`}>
                    {match.type === 'official' ? '🌐' : '🏆'}
                  </span>
                  {match.name}
                </td>
                <td className="opponent-cell">{match.opponent}</td>
                <td>
                  <span className={`result-badge ${match.result}`}>
                    {match.result === 'win' ? '胜利' : '失利'}
                  </span>
                </td>
                <td className="kda-cell">{match.kda}</td>
                <td className="damage-cell">{match.damage.toLocaleString()}</td>
                <td className="prize-cell">
                  {match.type === 'bounty' ? `$${match.prizePool.toLocaleString()}` : `$${match.prizePool.toLocaleString()}`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MatchRecords;
