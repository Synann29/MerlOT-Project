import MovieCard from './MovieCard';
import { featuredMovies } from '../../data/Movies';

const MovieGrid = ({ title }) => {
  return (
    <section className="px-12 py-10">
      <div className="flex justify-between items-center mb-8">
        <h3 className="text-2xl font-bold text-white">{title}</h3>
        <button className="text-red-600 font-semibold text-sm flex items-center hover:underline">
          See more <span className="ml-2 text-lg">›</span>
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
        {featuredMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
};

export default MovieGrid;