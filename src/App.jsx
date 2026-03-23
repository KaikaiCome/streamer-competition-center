import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Hero from './components/Hero/Hero';
import Navigation from './components/TournamentTabs/TournamentTabs';
import Footer from './components/Footer/Footer';
import TournamentPage from './pages/TournamentPage';
import PlayerPage from './pages/PlayerPage';
import { tournaments } from './data/tournaments';
import './styles/global.scss';
import './App.scss';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Hero />
        <Navigation tournaments={tournaments} />
        <Routes>
          <Route path="/" element={<Navigate to={`/tournament/${tournaments[0].id}`} replace />} />
          <Route path="/tournament/:id" element={<TournamentPage tournaments={tournaments} />} />
          <Route path="/tournament/:tournamentId/player/:playerId" element={<PlayerPage tournaments={tournaments} />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
