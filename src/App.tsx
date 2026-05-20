import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { UserProvider } from './context/UserContext';
import SplashScreen from './components/Layout/Splashscreen.tsx';
import Layout from './components/Layout/Layout';
import Missions from './pages/Missions/Missions';
import MesAgences from './pages/MesAgences/MesAgences';
import Paiements from './pages/Paiements/Paiements';
import MesDisponibilites from './pages/MesDisponibilites/MesDisponibilites';
import Profil from './pages/Profil/Profil';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    // Vérifier si le splash a déjà été vu dans cette session
    const splashShown = sessionStorage.getItem('splashShown');
    if (splashShown) {
      setShowSplash(false);
    }
  }, []);

  const handleSplashFinish = () => {
    sessionStorage.setItem('splashShown', 'true');
    setShowSplash(false);
  };

  if (showSplash) {
    return <SplashScreen onFinish={handleSplashFinish} duration={2500} />;
  }

  return (
    <UserProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Navigate to="/missions" replace />} />
            <Route path="missions" element={<Missions />} />
            <Route path="mes-agences" element={<MesAgences />} />
            <Route path="paiements" element={<Paiements />} />
            <Route path="mes-disponibilites" element={<MesDisponibilites />} />
            <Route path="profil" element={<Profil />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </UserProvider>
  );
}