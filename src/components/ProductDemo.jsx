function ProductDemo() {
    return (
        <section id="demo" className="product-demo">
            <div className="section-container">
                <p className="section-label">SECTION 2 - Product Demo</p>
                <h2 className="section-title">PLAY our Product Demonstration</h2>

                <p className="section-description">
                    Watch our full demo with a side of music video.
                </p>

                <div className="demo-player">
                    <iframe
                        src="https://www.youtube.com/embed/AfG11vCZBVA"
                        title="URTunes product demonstration"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                    />
                </div>

                <ul className="demo-points">
                    <li>Browsing and searching for music</li>
                    <li>Discovering trending songs</li>
                    <li>Finding promos on albums</li>
                    <li>Seeing promo prices in the store and cart</li>
                    <li>Adding songs to the shopping cart</li>
                    <li>Purchasing and accessing songs</li>
                </ul>
            </div>
        </section>
    );
}

export default ProductDemo;