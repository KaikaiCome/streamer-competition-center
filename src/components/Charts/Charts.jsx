import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import './Charts.scss';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="chart-tooltip">
        <p className="chart-tooltip-label">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} style={{ color: entry.color }} className="chart-tooltip-value">
            {entry.name}: {entry.name === 'KDA' ? entry.value : `${entry.value}%`}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const LineChartSection = ({ data }) => {
  const [visibleLines, setVisibleLines] = useState({ kda: true, winRate: true });

  const toggleLine = (key) => {
    setVisibleLines(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const formatDate = (date) => {
    const d = new Date(date);
    return `${d.getMonth() + 1}/${d.getDate()}`;
  };

  return (
    <div className="chart-section glass-card">
      <h3 className="chart-section-title">近30天 KDA 与 胜率趋势</h3>
      <div className="chart-legend-custom">
        <button 
          className={`legend-btn ${visibleLines.kda ? 'active' : ''}`}
          onClick={() => toggleLine('kda')}
        >
          <span className="legend-dot kda"></span>
          KDA
        </button>
        <button 
          className={`legend-btn ${visibleLines.winRate ? 'active' : ''}`}
          onClick={() => toggleLine('winRate')}
        >
          <span className="legend-dot winRate"></span>
          胜率
        </button>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis 
            dataKey="date" 
            stroke="rgba(255,255,255,0.5)" 
            fontSize={12}
            tickFormatter={formatDate}
          />
          <YAxis 
            yAxisId="left" 
            stroke="rgba(255,255,255,0.5)" 
            fontSize={12}
            domain={[0, 'auto']}
          />
          <YAxis 
            yAxisId="right" 
            orientation="right" 
            stroke="rgba(255,255,255,0.5)" 
            fontSize={12}
            domain={[0, 100]}
            tickFormatter={(value) => `${value}%`}
          />
          <Tooltip content={<CustomTooltip />} />
          {visibleLines.kda && (
            <Line 
              yAxisId="left"
              type="monotone" 
              dataKey="kda" 
              name="KDA"
              stroke="#00E0FF" 
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 6, fill: '#00E0FF' }}
            />
          )}
          {visibleLines.winRate && (
            <Line 
              yAxisId="right"
              type="monotone" 
              dataKey="winRate" 
              name="胜率"
              stroke="#00FF88" 
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 6, fill: '#00FF88' }}
            />
          )}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

const RadarChartSection = ({ data }) => {
  return (
    <div className="chart-section glass-card">
      <h3 className="chart-section-title">六维能力评估</h3>
      <ResponsiveContainer width="100%" height={300}>
        <RadarChart data={data}>
          <PolarGrid stroke="rgba(255,255,255,0.2)" />
          <PolarAngleAxis 
            dataKey="skill" 
            stroke="rgba(255,255,255,0.7)"
            fontSize={13}
            tickLine={false}
          />
          <PolarRadiusAxis 
            angle={30} 
            domain={[0, 100]} 
            stroke="rgba(255,255,255,0.3)"
            fontSize={11}
          />
          <Radar
            name="能力值"
            dataKey="value"
            stroke="#00E0FF"
            fill="#00E0FF"
            fillOpacity={0.3}
            strokeWidth={2}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

const Charts = ({ streamer }) => {
  return (
    <div className="charts-container">
      <LineChartSection data={streamer.kdaTrend} />
      <RadarChartSection data={streamer.radarData} />
    </div>
  );
};

export default Charts;
