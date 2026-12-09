
function AudioWave() {
    const bars = Array.from({ length: 40 });

    return (
        <div className="audio-wave" aria-hidden="true">
            {bars.map((_, index) => (
                <div
                    key={index}
                    className="audio-bar"
                    style={{
                        height: `${20 + (index * 37) % 80}%`,
                        animationDelay: `${index * -0.12}s`,
                        animationDuration: `${5 + (index % 5) * 0.3}s`
                    }}
                />
            ))}
        </div>
    );
}

export default AudioWave;