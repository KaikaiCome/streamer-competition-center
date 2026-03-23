import './KPICards.scss';

const KPICards = ({ streamer }) => {
  const winRate = ((streamer.wins / streamer.totalMatches) * 100).toFixed(1);
  const kda = ((streamer.kills + streamer.assists) / streamer.deaths).toFixed(2);
  
  const cards = [
    {
      id: 'total-matches',
      icon: '🎮',
      label: '总场次',
      value: streamer.totalMatches,
      subtext: `官方赛 + 赏金赛`
    },
    {
      id: 'win-rate',
      icon: '📈',
      label: '胜率',
      value: `${winRate}%`,
      subtext: `${streamer.wins}胜 / ${streamer.losses}负`
    },
    {
      id: 'kda',
      icon: '⚔️',
      label: 'KDA',
      value: kda,
      subtext: `${streamer.kills}杀 / ${streamer.deaths}死 / ${streamer.assists}助攻`
    },
    {
      id: 'highest-kills',
      icon: '🔥',
      label: '单场最高击杀',
      value: streamer.highestKills,
      subtext: '个人爆发力'
    },
    {
      id: 'bounty-earnings',
      icon: '💰',
      label: '赏金赛累计奖金',
      value: `$${streamer.bountyEarnings.toLocaleString()}`,
      subtext: '美元'
    }
  ];

  return (
    <div className="kpi-cards">
      {cards.map((card, index) => (
        <div 
          key={card.id} 
          className="kpi-card glass-card"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <div className="kpi-card-header">
            <span className="kpi-card-icon">{card.icon}</span>
            <span className="kpi-card-label">{card.label}</span>
          </div>
          <div className="kpi-card-value neon-text">{card.value}</div>
          <div className="kpi-card-subtext">{card.subtext}</div>
        </div>
      ))}
    </div>
  );
};

export default KPICards;
