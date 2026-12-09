import Hero from './Hero';
import Enigma2026 from './Enigma2026';
import OurVolunteers from './OurVolunteers';
import Achievers from './Achievers';
import About from './About';
import Lineup from './Lineup';
import Gallery from './Gallery';

export default function Home(){
    return(
        <>
        <Hero />
        <Achievers />
        <OurVolunteers/>
        <About />
        <Lineup />
        <Gallery />
        </>
    );
}
