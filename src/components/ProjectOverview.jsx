import DropDown from './DropDown.jsx';
import FeatureCard from './FeatureCard.jsx';

import {
    UploadCloud,
    ChartNoAxesCombined,
    Store,
    Library
} from 'lucide-react';

function ProjectOverview() {
    return (
        <section id="overview" className="overview">
            <div className="section-container">

                <p className="section-label">
                    SECTION 1 - Project Overview
                </p>

                <h2 className="section-title">
                    SHARE URTunes, DISCOVER new ones!
                </h2>

                <p className="section-description">
                    URTunes aims to bridge the gap between independent artists and music lovers!
                </p>

                <DropDown
                    title="Our Vision"
                    preview
                    information={
                        <>
                            <h4 className="vision-line">Making Music. Worthwhile.</h4>
                            <p>
                                URTunes is dedicated to making it as easy as
                                possible to share your tunes, and just as easy
                                to discover new ones. We seek to simplify the
                                process of distributing music and lower the
                                barrier to entry, giving everyone a shot at
                                greatness. 
                                
                                Artists have full control: no upload
                                limits or lengthy approval process, just pure
                                beats. Here, artists and listeners are ONE.
                                Every account has the ability to upload and
                                purchase as much music as they desire.
                            </p>

                            <p>
                                The main ways of getting music out today have
                                big upfront and ongoing costs. We removed that
                                barrier! Creating an account and uploading your
                                first track is completely free. 
                            </p>

                            <p>
                                Is writing music a hobby of yours? Unlike other
                                music services, URTunes provides a low
                                commitment opportunity to start sharing your
                                work without risk. Are you looking for exposure
                                rather than profits? You can release albums
                                that are free for everyone, so new listeners
                                have no excuse but to check out your sound!
                            </p>

                            <p>
                                At URTunes, support artists on your own terms.
                                Instead of paying for a subscription service
                                that only pays the big names in the industry,
                                you're directly funding the artists you care
                                about. They set the costs; you pay what you're
                                willing to. Artists have full control over
                                sales and promotions on their albums, so they
                                can give back to their fans too!
                            </p>
                        </>
                    }
                />

                <DropDown
                    title="Intended Users"
                    preview
                    information={
                        <>
                            <h4>Independent Artists</h4>

                            <p>
                                URTunes is a place for artists of any level,
                                from those who are just starting out to those
                                who have refined their craft. Everyone is
                                treated as an equal, and is welcome to share
                                their unique, creative ideas with the world.
                            </p>

                            <h4>Curious Listeners</h4>

                            <p>
                                URTunes is for curious listeners as much as
                                it's for aspiring artists. When everyone is
                                able to share something, there will be
                                something for everyone. This is a vast creative
                                space where anything is possible, so what are
                                you waiting for? Start exploring!
                            </p>

                            <h4>Account Management</h4>

                            <p>
                                Since anyone can upload almost anything, we
                                recommend adults manage accounts. That doesn't
                                mean eager young musicians can't share their
                                tunes, but parents should be cautious of giving
                                kids their own accounts.
                            </p>
                        </>
                    }
                />

            </div>

            <div className="playlist-section">
                <div className="section-container">
                <h3 className="subsection-title">
                    PLAYLISTS of what we offer in URTunes
                </h3>
                <p className="playlist-hint">Flip our playlist to learn more!</p>

                <div className="feature-group">
                    <FeatureCard
                        title="PLAYLIST 1 - Uploading"
                        cover="cover-upload"
                        caption="Albums, tags, and your own prices"
                        icon={<UploadCloud size={64} />}
                        features={[
                            "Create your own albums and upload them to the store in just a few clicks",
                            "Add genre tags to make your music easier to find",
                            "Sell your music at any price you wish, from completely free up to a premium"
                        ]}
                    />

                    <FeatureCard
                        title="PLAYLIST 2 - Artist Features"
                        cover="cover-artist"
                        caption="Analytics, links, and promotions"
                        icon={<ChartNoAxesCombined size={64} />}
                        features={[
                            "View informative data analytics for all your releases",
                            "Share links to your music to grow your audience",
                            "Create sales and promotions for your albums, on your own schedule and rates"
                        ]}
                    />

                    <FeatureCard
                        title="PLAYLIST 3 - Store"
                        cover="cover-store"
                        caption="Search, trending, and previews"
                        icon={<Store size={64} />}
                        features={[
                            "Search for albums by title, artist, or song name, and filter by genre to find beats that match your style",
                            "Check out what's currently trending",
                            "Preview songs to get a taste of an album before making your decision"
                        ]}
                    />

                    <FeatureCard
                        title="PLAYLIST 4 - Library"
                        cover="cover-library"
                        caption="Your collection and ratings"
                        icon={<Library size={64} />}
                        features={[
                            "Build your library with the latest and greatest hits, hidden gems, and everything in between",
                            "Rate songs to share your experience with the artist and other fans"
                        ]}
                    />
                </div>
                </div>

            </div>
        </section>
    );
}

export default ProjectOverview;