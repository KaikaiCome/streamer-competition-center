import './Hero.scss';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-left">
          <h1 className="hero-title">
            <span className="hero-title-main neon-text">VibeStats</span>
            <span className="hero-title-tag">官方赛事 + 赏金赛数据</span>
          </h1>
          <p className="hero-subtitle">
            <span className="hero-subtitle-icon">🏆</span>
            追踪顶尖主播 & 民间赏金赛 · 实时数据面板
          </p>
        </div>
        <div className="hero-right">
          <div className="hero-update">
            <span className="hero-update-label">数据更新</span>
            <span className="hero-update-time">2分钟前</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
