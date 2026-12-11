import TeamMemberCard from './TeamMemberCard.jsx';

function TeamMembers() {
    return (
        <section id="team" className="team-section">
            <div className="section-container">
                <p className="section-label">
                    SECTION 3 - Meet the Team
                </p>

                <h2 className="section-title">LISTEN to what the team has to say about URTunes</h2>

                <div className="team-grid">
                    <TeamMemberCard
                        name="Joel Janzen"
                        role="Navigation, store, and song previews"
                        photo={`${import.meta.env.BASE_URL}joel-teamcard.jpg`}
                        contributions={[
                            "Proposed some of the initial music app concept",
                            "Created a navigation bar to switch between major app views",
                            "Contributed to the store page layout and its functionality",
                            "Built the song previews feature",
                            "Frequently reviewed code and made some bug fixes",
                            "Working on the video, but I'll put credits into the demo video itself"
                        ]}
                        skills={[
                            "Working in branches, creating merge requests, and resolving merge conflicts",
                            "Reviewing code and applying software principles to improve code quality",
                            "Planning features and breaking them down into stories and tasks",
                            "Making UI layouts for Android phones and working with Android studio"
                        ]}
                    />

                    <TeamMemberCard
                        name="Nazar"
                        role=""
                        photo={`${import.meta.env.BASE_URL}nazar-teamcard.jpg`}
                        contributions={[]}
                        skills={[]}
                    />

                    <TeamMemberCard
                        name="Raymond"
                        role=""
                        photo={`${import.meta.env.BASE_URL}raymond-teamcard.jpg`}
                        contributions={[]}
                        skills={[]}
                    />

                    <TeamMemberCard
                        name="Daxx Wagner"
                        role="Song library, Integration testing, Documentation"
                        photo={`${import.meta.env.BASE_URL}daxx-teamcard.jpg`}
                        contributions={[
                            "Proposed the initial concept for the video presentation",
                            "Implemented the entirety of the Song Library feature",
                            "Created majority of integration tests for sprint 2",
                            "Assisted in documentation contributions for sprint 1 and 3",
                            "Assisted in code reviewing and refactoring",
                            "Wrote the vision statement"
                        ]}
                        skills={[
                            "Working in Git within a team environment, as in proper commit/merge/branch procedures with respect to other team members",
                            "Interfacing with Android Studio systems and syntax",
                            "Using test suite libraries such as Mockito and Junit to write tests for my code"
                        ]}
                    />

                    <TeamMemberCard
                        name="Marco Andrew"
                        role="Cart, Database & Web Development"
                        photo={`${import.meta.env.BASE_URL}marco-teamcard.jpg`}
                        contributions={[
                            "Designed and implemented the shopping cart and checkout system, including account-specific carts, purchase validation and song library integration",
                            "Developed SQLite persistence layer, transitioning the application from stub persistence to a relational database",
                            "Managed the Cart feature with unit and integration tests, and additionally review code and helped refactored certain parts to improve app",
                            "Developed project presentation website (React, Vite, JavaScript and CSS)"
                        ]}
                        skills={[
                            "Relational database design, SQLite integration and SQL queries within Android applications",
                            "Software Engineering SOLID Principles, Layered architecture",
                            "Automated unit and integration test, JUnit testing in Android Studio"
                        ]}
                    />
                </div>
            </div>
        </section>
    );
}

export default TeamMembers;