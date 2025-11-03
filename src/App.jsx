import React, { useContext } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import ProfilePage from './pages/ProfilePage';
import AppearancePage from './pages/AppearancePage';
import { ThemeContext } from './context/ThemeContext';
import './App.css';

const App = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={`app-container ${theme}`}>
      <Header />
      <main>
        <Routes>
          <Route path='/' element={<ProfilePage />} />
          <Route path='/appearance' element={<AppearancePage />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;