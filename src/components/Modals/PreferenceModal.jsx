import React from 'react';

const PreferenceModal = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      {/* Modal Container */}
      <div className="bg-white rounded-3xl p-8 w-full max-w-md text-gray-900 shadow-2xl relative animate-in fade-in zoom-in duration-300">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-5 right-5 text-gray-400 hover:text-black transition-colors"
        >
          ✕
        </button>
        
        {/* Header */}
        <div className="mb-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            🎬 Movie & Series Preferences
          </h2>
          <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-widest font-bold">
            Please select your interests
          </p>
        </div>

        <div className="space-y-6">
          {/* 1. Genres */}
          <div>
            <p className="font-bold text-sm mb-3 text-gray-800 text-left">1. Which genres do you enjoy?</p>
            <div className="grid grid-cols-2 gap-2">
              {['Action', 'Romance', 'Comedy', 'Horror', 'Sci-Fi', 'Drama'].map(genre => (
                <label key={genre} className="flex items-center gap-3 cursor-pointer group p-1 hover:bg-gray-50 rounded-lg transition-colors">
                  <input type="checkbox" className="w-4 h-4 rounded accent-blue-600 border-gray-300 cursor-pointer" />
                  <span className="text-sm font-medium text-gray-600 group-hover:text-blue-600">{genre}</span>
                </label>
              ))}
            </div>
          </div>

          {/* 2. Format (Added Info) */}
          <div>
            <p className="font-bold text-sm mb-3 text-gray-800 text-left">2. What are you looking for?</p>
            <div className="flex gap-4">
              {['Movies', 'TV Series', 'Both'].map(type => (
                <label key={type} className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="format" className="w-4 h-4 accent-blue-600 cursor-pointer" />
                  <span className="text-sm font-medium text-gray-600">{type}</span>
                </label>
              ))}
            </div>
          </div>

          {/* 3. Mood Search (New Info) */}
          <div>
            <p className="font-bold text-sm mb-3">3. Describe your mood (Optional)</p>
            <input 
              type="text" 
              placeholder="e.g. Something dark and mysterious..."
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* 3. Release Era (Added Info) */}
          <div>
            <p className="font-bold text-sm mb-3 text-gray-800 text-left">3. Preferred Release Era?</p>
            <select className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 outline-none focus:ring-2 focus:ring-blue-500">
              <option>Anytime</option>
              <option>New Releases (2020 - Present)</option>
              <option>Modern Classics (2000 - 2019)</option>
              <option>Old School (Pre-2000)</option>
            </select>
          </div>
          
          {/* Submit Button */}
          <button 
            onClick={onClose}
            className="w-full bg-[#007BFF] hover:bg-blue-700 text-white py-4 rounded-2xl font-bold shadow-lg shadow-blue-200 transition-all active:scale-[0.98] mt-2"
          >
            Submit Preferences
          </button>
        </div>
      </div>
    </div>
  );
};

export default PreferenceModal;