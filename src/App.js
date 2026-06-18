import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Menu from './components/sections/Menu';
import Featured from './components/sections/Featured';
import Reviews from './components/sections/Reviews';
import Gallery from './components/sections/Gallery';
import Reservation from './components/sections/Reservation';
import Location from './components/sections/Location';
import './styles/global.css';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
        <Featured />
        <Reviews />
        <Gallery />
        <Reservation />
        <Location />
      </main>
      <Footer />
    </>
  );
}

export default App;
