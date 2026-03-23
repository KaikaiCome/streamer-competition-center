import './StreamerTabs.scss';

const StreamerTabs = ({ streamers, activeStreamer, onSelect }) => {
  return (
    <div className="streamer-tabs">
      <div className="streamer-tabs-container">
        {streamers.map((streamer) => (
          <button
            key={streamer.id}
            className={`streamer-tab ${activeStreamer.id === streamer.id ? 'active' : ''}`}
            onClick={() => onSelect(streamer)}
          >
            <img 
              src={streamer.avatar} 
              alt={streamer.name} 
              className="streamer-tab-avatar"
            />
            <span className="streamer-tab-name">{streamer.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default StreamerTabs;
