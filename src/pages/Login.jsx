import React from 'react';

// Added { onLogin } prop here
const Login = ({ onLogin }) => {
  const backgroundPosters = Array(12).fill("https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=300");

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents page reload
    onLogin();          // Triggers the state change in App.jsx
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-black">
      
      {/* 1. Background Poster Grid */}
      <div className="absolute inset-0 grid grid-cols-4 md:grid-cols-6 gap-2 opacity-40 scale-110 rotate-3">
        {backgroundPosters.map((src, i) => (
          <img key={i} src={src} className="w-full h-64 object-cover rounded-md" alt="bg-poster" />
        ))}
      </div>

      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />

      {/* 2. Login Card */}
      <div className="relative z-10 w-full max-w-md p-10 bg-white/90 backdrop-blur-xl rounded-[2rem] shadow-2xl text-gray-900 mx-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black italic tracking-tighter mb-2">
            Merl<span className="text-blue-600">OT</span>
          </h1>
          <p className="text-gray-500 text-sm font-medium">Please login to your account</p>
        </div>

        {/* Added onSubmit handler */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Email Address</label>
            <input 
              type="email" 
              required
              placeholder="Enter your email"
              className="w-full px-4 py-3 bg-gray-100 border-none rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Password</label>
            <input 
              type="password" 
              required
              placeholder="••••••••"
              className="w-full px-4 py-3 bg-gray-100 border-none rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
          </div>

          <div className="flex justify-end">
            <a href="#" className="text-xs font-bold text-blue-600 hover:underline">Forgot Password?</a>
          </div>

          <button 
            type="submit"
            className="w-full py-4 bg-[#007BFF] hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-200 transition-all active:scale-[0.98]"
          >
            Login
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-gray-500">
          Don't have an account? <a href="#" className="text-blue-600 font-bold hover:underline">Sign Up</a>
        </div>
      </div>
    </div>
  );
};

export default Login;