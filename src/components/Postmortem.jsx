import { useState } from 'react';
import DropDown from './DropDown.jsx';

const tracks = [
    { number: '01', title: 'What Went Well' },
    { number: '02', title: 'Lessons' },
    { number: '03', title: 'Technical Challenges' },
    { number: '04', title: 'Iteration 2 Retrospective', encore: true },
];

function Postmortem() {
    const [selected, setSelected] = useState(0);
    const track = tracks[selected];

    return (
        <section id="postmortem" className="postmortem">
            <div className="section-container">
                <p className="section-label">
                    SECTION 4 - Postmortem
                </p>

                <h2 className="section-title">SETLISTS - Our Development Postmortem</h2>

                <div className={`setlist ${track.encore ? 'setlist-encore' : ''}`}>
                    <div className="setlist-tracks">
                        {tracks.map((item, index) => (
                            <button
                                key={item.number}
                                type="button"
                                className={`setlist-track ${index === selected ? 'is-selected' : ''} ${item.encore ? 'is-encore' : ''}`}
                                onClick={() => setSelected(index)}
                                aria-pressed={index === selected}
                            >
                                <span>{item.number}</span>
                                {item.title}
                            </button>
                        ))}
                    </div>

                    <div className={`setlist-notes postmortem-card ${track.encore ? 'retrospective-card' : ''}`}>
                        <div key={selected} className="setlist-notes-body">
                        <h3>{track.number} - {track.title}</h3>

                        {selected === 0 && (
                            <ul>
                                <li>Almost all important user actions were added in the first iteration.</li>
                                <li>All 5 new features we planned for iteration 2 made it in, and we added any missing functionality from iteration 1.</li>
                                <li>We always made changes in branches, and kept the standard of 3 approvals for every merge request.</li>
                                <li>We took code improvement suggestions seriously, and only accepted tech debt when we needed to get features out on time.</li>
                                <li>Everyone completed their responsibilities. In the few cases where someone ran out of time, they made sure to address it in the next iteration.</li>
                            </ul>
                        )}

                        {selected === 1 && (
                            <ul>
                                <li>Code review made a noticeable difference. Having more than one person look at code they didn't write caught things the author missed.</li>
                                <li>Communication was vital at every stage, especially to get everyone's components working together.</li>
                                <li>On a project this size, a lot of things ended up being more work than we anticipated.</li>
                                <li>We need to set aside time to get everyone's code into main and still have everything working. Leaving all the merge requests until the very end of the iteration did not go well.</li>
                            </ul>
                        )}

                        {selected === 2 && (
                            <ul>
                                <li>Handling the activity lifecycle, including media player issues and the back button.</li>
                            </ul>
                        )}

                        {selected === 3 && (
                            <>
                                <h4>Identified Area of Improvement</h4>
                                <p>
                                    We submitted iteration 1 with a significant number of failing tests.
                                    During that iteration, we were unaware of how much work constant
                                    testing would take. We forgot to check if all our unit tests passed
                                    or failed before submitting. That was a major mistake, and one we
                                    hope not to make again.
                                </p>

                                <h4>What Changed?</h4>
                                <p>
                                    In response, we became more careful about the ways the project can
                                    break when new features and merge requests are added. In iteration 2,
                                    we ran more tests before and after merging new feature branches.
                                </p>

                                <h4>Was the Improvement Successful?</h4>
                                <p>
                                    Yes. We have more tests now, and all of them pass as of the end of
                                    iteration 2. We are also more aware of the issues that can show up
                                    just before a deadline. The increase in the number of tests and the
                                    test pass rate from iteration 1 to iteration 2 can be observed in
                                    our GitLab releases.
                                </p>

                                <DropDown
                                    title="Read our full retrospective"
                                    information={
                                        <>
                                            <h4>Weakness from Previous Iterations</h4>
                                            <p>
                                                During the course of Iteration 1, we underestimated the amount of work that would go into continuously testing our application. This led to a major issue during the submission of our first iteration, where we had neglected to check whether all of our unit tests passed before submitting. Although we had written tests alongside our features, a significant number of them were failing at the time of submission. Looking back, the issue was not simply a lack of tests, but rather a lack of consistency in how we used them throughout development.
                                            </p>
                                            <p>
                                                As each group member was working on different features, it was easy to focus on whether our own feature worked without considering how our changes could affect the rest of the application. A feature working independently did not necessarily mean that it would continue to work once integrated with the changes made by other group members. By leaving some of this verification until the end of the iteration, we gave ourselves less time to identify and resolve issues before the deadline. This made us realize that testing needed to be a regular part of our development process rather than something we primarily focused on before submission.
                                            </p>

                                            <h4>Corrective Actions</h4>
                                            <p>
                                                In response to the issues we encountered in Iteration 1, we became more vigilant about the ways in which our application could break upon the addition of new features and merge requests. During Iteration 2, we ran our tests more frequently, both before and after merging new feature branches. Testing before a merge helped us check whether the changes introduced any failures, while testing after a merge helped us verify that the changes worked alongside the existing implementation.
                                            </p>
                                            <p>
                                                We also expanded our test suite as we introduced more functionality into URTunes. For example, our cart tests check that albums added by one user do not appear in another user's cart, while our store tests check that the correct number of albums is returned. These tests are important because an application appearing to work through the user interface does not necessarily mean that the underlying logic is behaving as intended.
                                            </p>
                                            <p>
                                                This became increasingly important as we moved from stub persistence towards SQLite and continued adding features. With more parts of the application interacting with one another, changes to existing functionality could have consequences beyond the feature being worked on. By the third iteration, our experience from the previous two iterations gave us a better understanding of why regression and integration testing should be considered when planning our final release, rather than leaving all verification until the deadline.
                                            </p>

                                            <h4>Measurable Evidence of Improvement</h4>
                                            <p>
                                                By the end of Iteration 2, we had increased the number of tests in our application and achieved a 100% test pass rate, compared to the failing tests present in our Iteration 1 submission. This improvement can be measured by comparing the test results of the corresponding GitLab releases. Having more tests pass is particularly meaningful because we were able to introduce additional functionality without carrying the earlier test failures into the second release.
                                            </p>
                                            <p>
                                                However, a passing test suite does not guarantee that the application is free of bugs. We still need to consider what our tests actually cover, especially when testing interactions between different parts of the application. The main lesson we took from this experience is that completing a feature and verifying that it works with the rest of the application should not be treated as separate responsibilities. In future projects, we would allocate time for testing throughout each iteration and make a final test run part of our release process.
                                            </p>
                                        </>
                                    }
                                />
                            </>
                        )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Postmortem;
