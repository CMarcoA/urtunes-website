import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import ProjectOverview from './components/ProjectOverview.jsx';
import ProductDemo from './components/ProductDemo.jsx';
import TeamMembers from './components/TeamMembers.jsx';
import Postmortem from './components/Postmortem.jsx';
import Footer from './components/Footer.jsx';

import './App.css';

function App() {
    return (
        <>
            <Navbar />
            <main>
                <Hero />
                <ProjectOverview />
                <ProductDemo />
                <TeamMembers />
                <Postmortem />
            </main>
            <Footer />
        </>
    );
}

export default App;