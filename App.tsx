import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from '@/context/AppContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HomePage from '@/pages/HomePage';
import GradePage from '@/pages/GradePage';
import TopicPage from '@/pages/TopicPage';
import GamePage from '@/pages/GamePage';
import ProgressPage from '@/pages/ProgressPage';
import ProfilePage from '@/pages/ProfilePage';

const App: React.FC = () => {
  return (
    <HashRouter>
      <AppProvider>
        <div className="min-h-screen flex flex-col font-nunito bg-[#FAFBFC]">
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/grade/:gradeId" element={<GradePage />} />
            <Route path="/grade/:gradeId/topic/:topicId" element={<TopicPage />} />
            <Route path="/games" element={<GamePage />} />
            <Route path="/progress" element={<ProgressPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Routes>
          <Footer />
        </div>
      </AppProvider>
    </HashRouter>
  );
};

export default App;
