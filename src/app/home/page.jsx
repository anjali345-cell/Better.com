// HomePage.jsx
import Navbar from './Navbar';
import Hero from './Hero';
import BetterStoriesSection from './BetterStoriesSection';
import BetterFAQSection from './BetterFAQSection';
import Footer from '../about-us/Footer';
import Popover from './Popover';

const HomePage = () => (
  <div className="min-h-screen bg-[#02654F]">
    <Navbar />
    <Hero />
    <BetterStoriesSection />
    
    <BetterFAQSection />
    <Footer />
  </div>
);

export default HomePage;
