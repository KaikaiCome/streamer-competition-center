import './Footer.scss';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-left">
          <p className="footer-copyright">
            © 2026 VibeStats. All rights reserved.
          </p>
        </div>
        <div className="footer-center">
          <p className="footer-source">
            数据来源：官方赛事API · 赏金赛数据库
          </p>
        </div>
        <div className="footer-right">
          <p className="footer-update">
            最后更新：2026-03-23 12:00:00
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
