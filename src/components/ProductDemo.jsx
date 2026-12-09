function ProductDemo() {
    return (
        <section id="demo" className="product-demo">
            <div className="section-container">
                <p className="section-label">SECTION 2 - Product Demo</p>
                <h2 className="section-title">PLAY our Product Demonstration</h2>

                <p className="section-description">
                    Explore URTunes and discover how users can browse, discover, and purchase music from independent artists
                </p>

                <video className="demo-video" controls preload="metadata">
                    <source
                        src={`${import.meta.env.BASE_URL}demo.mp4`}
                        type="video/mp4"
                    />
                    Your browser does not support video playback.
                </video>

                <ul className="demo-points">
                    <li>Browsing and searching for music</li>
                    <li>Discovering trending songs</li>
                    <li>Adding songs to the shopping cart</li>
                    <li>Purchasing and accessing songs</li>
                </ul>
            </div>
        </section>
    );
}

export default ProductDemo;