import Snowfall from '@/components/Snowfall';
import HeroSection from '@/components/HeroSection';
import ChristmasCountdown from '@/components/ChristmasCountdown';
import TeamSection from '@/components/TeamSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Animated snowfall background */}
      <Snowfall />
      
      {/* Background gradient overlay */}
      <div className="fixed inset-0 bg-gradient-to-b from-christmas-night/50 via-transparent to-christmas-night/80 pointer-events-none z-0" />
      
      {/* Main content */}
      <main className="relative z-10 container mx-auto max-w-6xl px-4">
        <HeroSection />
        
        {/* Countdown section */}
        <section className="py-8">
          <div className="bg-card/80 backdrop-blur-sm border border-border rounded-3xl p-8 card-glow">
            <ChristmasCountdown />
          </div>
        </section>
        
        <TeamSection />
        <Footer />
      </main>
    </div>
  );
};

export default Index;
