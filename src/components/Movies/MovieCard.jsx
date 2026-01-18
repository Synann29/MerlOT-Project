const MovieCard = ({ movie }) => {
  return (
    <div className="flex flex-col space-y-3 group cursor-pointer">
      <div className="relative overflow-hidden rounded-lg shadow-lg aspect-[2/3]">
        <img 
          src={movie.image} 
          alt={movie.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-2 py-1 rounded text-[10px] font-bold text-white uppercase">
          {movie.type}
        </div>
        <div className="absolute top-3 right-3 p-2 bg-white/20 backdrop-blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
          ❤️
        </div>
      </div>

      <div className="text-[10px] text-gray-400 font-semibold">{movie.year}</div>
      <h4 className="font-bold text-white truncate">{movie.title}</h4>
      
      <div className="flex items-center justify-between text-[10px]">
        <div className="flex items-center space-x-2">
          <span className="bg-yellow-500 text-black px-1 rounded font-black italic">IMDb</span>
          <span className="text-white">{movie.rating}</span>
        </div>
        <span className="text-red-500">🍅 <span className="text-white">{movie.rotten}</span></span>
      </div>
      
      <div className="text-[10px] text-gray-500 font-medium">
        {movie.genres.join(', ')}
      </div>
    </div>
  );
};

export default MovieCard;