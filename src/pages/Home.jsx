import HeroSection from '../components/Hero/HeroSection';
import MovieGrid from '../components/Movies/MovieGrid';

const Home = () => {
  return (
    <main className="bg-[#141414] min-h-screen">
      <HeroSection />
      <div className="max-w-7xl mx-auto">
        <MovieGrid title="Featured Movie" />
        {/* You can reuse MovieGrid for 'New Arrivals' or 'Trending' later */}
      </div>
    </main>
  );
};

export default Home;