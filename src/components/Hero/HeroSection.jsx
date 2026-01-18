const HeroSection = () => {
  return (
    <div className="relative h-[85vh] flex items-center px-12 overflow-hidden">
      {/* Background with Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent z-10" />
      <img 
        src="https://static-www.adweek.com/wp-content/uploads/2019/05/john-wick-poster-qa-hed-page-2019.jpg?w=1240" 
        className="absolute inset-0 w-full h-full object-cover grayscale-[20%]" 
        alt="John Wick"
      />

      <div className="relative z-20 max-w-lg mt-16">
        <h2 className="text-5xl font-bold leading-tight mb-4">John Wick 3 :<br/>Parabellum</h2>
        <div className="flex items-center space-x-4 mb-4 text-xs">
          <span className="bg-[#F5C518] text-black px-1.5 py-0.5 rounded font-bold uppercase">IMDb</span>
          <span className="font-semibold text-gray-200 uppercase tracking-widest">86.0 / 100</span>
          <span className="text-red-500 font-bold ml-2">🍅 97%</span>
        </div>
        <p className="text-gray-300 text-sm leading-relaxed mb-8">
          John Wick is on the run after killing a member of the international assassins' guild, 
          and with a $14 million price tag on his head, he is the target of hit men and women everywhere.
        </p>
        <button className="bg-[#E50914] hover:bg-red-700 px-6 py-3 rounded-lg text-sm font-bold flex items-center transition uppercase tracking-wider">
          <span className="mr-2 text-lg leading-none">▶</span> Watch Trailer
        </button>
      </div>
    </div>
  );
};

export default HeroSection;