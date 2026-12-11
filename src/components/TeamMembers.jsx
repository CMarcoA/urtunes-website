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
                            "Created a navigation bar to switch between major app views",
                            "Contributed to the store page layout and its functionality",
                            "Built the song previews feature"
                        ]}
                        skills={[
                            "Working in branches, creating merge requests, and resolving merge conflicts",
                            "Reviewing code and applying software principles to improve code quality",
                            "Making UI layouts for Android phones and working with Android Studio"
                        ]}
                    />

                    <TeamMemberCard
                        name="Nazar"
                        role="Song Library"
                        photo={`${import.meta.env.BASE_URL}nazar-teamcard.jpg`}
                        contributions={[
                            "Developed the personal song library",
                            "Implemented access to users' music collections",
                            "Integrated library functionality with other application features"
                        ]}
                        skills={[
                            "Android UI development",
                            "Data persistence and retrieval",
                            "Integration between application components"
                        ]}
                    />

                    <TeamMemberCard
                        name="Raymond"
                        role="Authentication & User Management"
                        photo={`${import.meta.env.BASE_URL}raymond-teamcard.jpg`}
                        contributions={[
                            "Implemented user login and authentication",
                            "Developed user account management",
                            "Handled user-related application logic"
                        ]}
                        skills={[
                            "Authentication and account management",
                            "Input validation and error handling",
                            "Android development and software architecture"
                        ]}
                    />

                    <TeamMemberCard
                        name="Daxx Wagner"
                        role="Song Library"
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
                            "Developed the shopping cart and checkout system",
                            "Implemented SQLite database persistence",
                            "Developed unit tests for cart and purchase functionality",
                            "Designed and developed the React presentation website"
                        ]}
                        skills={[
                            "SQLite and relational database integration",
                            "Dependency injection and layered architecture",
                            "Unit testing and regression testing",
                            "React, JavaScript and CSS development"
                        ]}
                    />
                </div>
            </div>
        </section>
    );
}

export default TeamMembers;