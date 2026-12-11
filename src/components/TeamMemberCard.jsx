import { useState } from 'react';
import { UserRound } from 'lucide-react';
import DropDown from './DropDown.jsx';

function TeamMemberCard({ name, role, photo, contributions, skills }) {
    const [detailsOpen, setDetailsOpen] = useState(false);

    function toggleDetails(event) {
        setDetailsOpen(event.currentTarget.open);
    }
    const contributionList = contributions.length > 0
        ? contributions
        : ['To be added'];
    const skillList = skills.length > 0
        ? skills
        : ['To be added'];

    return (
        <div className="team-member-card">

            <div className="team-member-header">
                <div className="team-avatar">
                    {photo ? (
                        <img src={photo} alt={name} />
                    ) : (
                        <UserRound size={32} />
                    )}
                </div>

                <div>
                    <h3>{name}</h3>
                    <p>{role || 'To be added'}</p>
                </div>
            </div>

            <div className="team-member-details">
                <DropDown
                    title="Contributions"
                    open={detailsOpen}
                    onToggle={toggleDetails}
                    information={
                        <ul>
                            {contributionList.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                    }
                />

                <DropDown
                    title="Technical Skills Gained"
                    open={detailsOpen}
                    onToggle={toggleDetails}
                    information={
                        <ul>
                            {skillList.map((skill) => (
                                <li key={skill}>{skill}</li>
                            ))}
                        </ul>
                    }
                />
            </div>

        </div>
    );
}

export default TeamMemberCard;
