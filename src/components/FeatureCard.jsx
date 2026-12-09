import { useState } from 'react';

function FeatureCard({ title, icon, caption, features, cover }) {
    const [flipped, setFlipped] = useState(false);

    return (
        <button
            type="button"
            className={`playlist-card ${flipped ? 'is-flipped' : ''}`}
            onClick={() => setFlipped(!flipped)}
            aria-pressed={flipped}
        >
            <div className="playlist-inner">
                <div className="playlist-front">
                    <div className={`playlist-cover ${cover}`}>
                        {icon}
                    </div>
                    <h3>{title}</h3>
                    <p>{caption}</p>
                </div>

                <div className="playlist-back">
                    <h3>{title}</h3>
                    <ul>
                        {features.map((feature) => (
                            <li key={feature}>{feature}</li>
                        ))}
                    </ul>
                    <span>Click to flip back</span>
                </div>
            </div>
        </button>
    );
}

export default FeatureCard;
