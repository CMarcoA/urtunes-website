import AudioWave from './AudioWave.jsx';

function Hero(){
    return(
        <section className="hero">
            <AudioWave />

            <div className="hero-content">
                <p className="hero-kicker">COMP3350 - Group 08 - Fall 2026</p>
                <h1>Presenting <span>URTunes</span></h1>
                <p className="hero-tagline">Support small artists. Support URTunes.</p>
            </div>
        </section>
    )
}

export default Hero;