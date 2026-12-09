import {
    AudioLines,
    LayoutGrid,
    CirclePlay,
    Users,
    FileText
} from 'lucide-react';

function Navbar() {
    return (
        <nav>
            <div className="nav-brand">
                <AudioLines size={28} />
                <h1>URTunes</h1>
            </div>

            <div className="nav-group">
                <a href="#overview">
                    <LayoutGrid size={18} />
                    Overview
                </a>

                <a href="#demo">
                    <CirclePlay size={18} />
                    Demo
                </a>

                <a href="#team">
                    <Users size={18} />
                    Team
                </a>

                <a href="#postmortem">
                    <FileText size={18} />
                    Postmortem
                </a>
            </div>
        </nav>
    );
}

export default Navbar;