import React, { useState } from 'react';
import Home from './pages/Home';
import Login from './pages/Login';
import Navbar from './components/Layout/Navbar';
import PreferenceModal from './components/Modals/PreferenceModal'; // Make sure to create this file

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="bg-[#141414] min-h-screen font-sans antialiased text-white relative">
      {isLoggedIn ? (
        <>
          <Navbar 
            onLogout={() => setIsLoggedIn(false)} 
            onOpenPrefs={() => setIsModalOpen(true)} 
          />
          <Home />
          
          {/* Preference Modal Overlay */}
          {isModalOpen && (
            <PreferenceModal onClose={() => setIsModalOpen(false)} />
          )}
        </>
      ) : (
        <Login onLogin={() => setIsLoggedIn(true)} />
      )}
    </div>
  );
}

export default App;