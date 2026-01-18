import React from 'react';

const Navbar = ({ onLogout, onOpenPrefs }) => {
  return (
    <nav className="flex items-center justify-between px-10 py-6 absolute w-full z-50 bg-gradient-to-b from-black/80 to-transparent">
      <div className="flex items-center space-x-12 text-white">
        <h1 className="text-2xl font-bold tracking-tighter cursor-default">
          Merl<span className="text-blue-500">OT</span>
        </h1>
        <div className="hidden md:flex items-center space-x-8 text-lg font-medium text-white">
          <a href="#" className="border-b-2 border-white pb-1">Home</a>
          <a href="#" className="text-gray-400 hover:text-white transition">Movies</a>
          <a href="#" className="text-gray-400 hover:text-white transition">Favorite</a>
          {/* Logout Button */}
          <button 
            onClick={onLogout}
            className="text-gray-400 hover:text-red-500 transition font-medium"
          >
            Logout
          </button>
        </div>
      </div>
      
      {/* Updated button to trigger the Modal */}
      <button 
        onClick={onOpenPrefs}
        className="bg-[#007BFF] hover:bg-blue-600 px-5 py-2 rounded-full text-lg font-semibold flex items-center shadow-lg transition-transform active:scale-95 text-white"
      >
        <span className="mr-2">✨</span> Movie Recommendation
      </button>
    </nav>
  );
};

export default Navbar;