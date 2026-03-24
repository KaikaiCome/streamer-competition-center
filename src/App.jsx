import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Hero from './components/Hero/Hero';
import Navigation from './components/TournamentTabs/TournamentTabs';
import Footer from './components/Footer/Footer';
import TournamentPage from './pages/TournamentPage';
import PlayerPage from './pages/PlayerPage';
import { tournamentApi } from './api/api';
import './styles/global.scss';
import './App.scss';

function App() {
  const [tournaments, setTournaments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTournaments = async () => {
      try {
        const response = await tournamentApi.getAll();
        setTournaments(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching tournaments:', error);
        setLoading(false);
      }
    };

    fetchTournaments();
  }, []);

  if (loading) {
    return <div className="app-container">Loading...</div>;
  }

  return (
    <Router>
      <div className="app-container">
        <Hero />
        <Navigation tournaments={tournaments} />
        <Routes>
          <Route path="/" element={<Navigate to={`/tournament/${tournaments[0]?.id || 1}`} replace />} />
          <Route path="/tournament/:id" element={<TournamentPage tournaments={tournaments} />} />
          <Route path="/tournament/:tournamentId/player/:playerId" element={<PlayerPage tournaments={tournaments} />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
