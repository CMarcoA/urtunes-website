import TeamMemberCard from './TeamMemberCard.jsx';

function TeamMembers() {
    return (
        <section id="team" className="team-section">
            <div className="section-container">
                <p className="section-label">
                    SECTION 3 - Meet the Team
                </p>

                <h2 className="section-title">LISTEN to what the team has to say</h2>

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
                            "Created the project video demonstration",
                            "Frequently reviewed code and made some bug fixes"
                        ]}
                        skills={[
                            "Working in branches, creating merge requests, and resolving merge conflicts",
                            "Reviewing code and applying software principles to improve code quality",
                            "Planning features and breaking them down into stories and tasks",
                            "Making UI layouts for Android phones and working with Android studio"
                        ]}
                    />

                    <TeamMemberCard
                        name="Nazar Dyakiv"
                        role="Upload, trending, and data analytics"
                        photo={`${import.meta.env.BASE_URL}nazar-teamcard.jpg`}
                        contributions={[
                            "Created the upload album feature that allows users to upload their songs files to the app",
                            "Added the trending feature in the store page",
                            "Made the data analytics feature that displays the commercial performance of a user using bar charts",
                            "Contributed in code review and fixing bugs"
                        ]}
                        skills={[
                            "Developed version control skills by collaborating on a team project using git",
                            "Interact with existing code written by other developers",
                            "Working with android frameworks in android studio",
                            "Gained experience writing unit tests with Mockito and writing integration tests against a real system"
                        ]}
                    />

                    <TeamMemberCard
                        name="Raymond Ogunrinde"
                        role="Accounts, search, and promotions"
                        photo={`${import.meta.env.BASE_URL}raymond-teamcard.jpg`}
                        contributions={[
                            "Built account creation, login and sign-up",
                            "Built search and filter so users can find music",
                            "Built the sales and promotions feature so artists can put their own albums on sale, and the discounted prices show in the store and cart",
                            "Created a dedicated account page that shows account info, with log out and start promotion options",
                            "Designed the app logo and launcher icon and frequently reviewed code and made bug fixes"
                        ]}
                        skills={[
                            "Designing normalized SQLite schemas and writing versioned migrations that preserve existing user data",
                            "Writing isolated unit tests with Mockito and integration tests against a real SQLite database",
                            "Building Android UIs on a layered architecture with dependency injection and SOLID/DRY principles",
                            "Collaborating through a feature-branch Git workflow: merge requests, resolving merge conflicts, and recovering lost work with shelves and stashes"
                        ]}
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
                        role="Cart, SQLite Database, and the presentation site"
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