function ProductDemo() {
    return (
        <section id="demo" className="product-demo">
            <div className="section-container">
                <p className="section-label">SECTION 2 - Product Demo</p>
                <h2 className="section-title">PLAY our Product Demonstration</h2>

                <p className="section-description">
                    The product demonstration is still ongoing. The walkthrough is being put together, so there is no video to play yet.
                </p>

                <div className="demo-status">
                    <p className="demo-status-label">Ongoing</p>
                    <p>The recording will be added here once the demo is finished.</p>
                </div>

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