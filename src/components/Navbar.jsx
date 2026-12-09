import {
    LayoutGrid,
    CirclePlay,
    Users,
    FileText
} from 'lucide-react';
import logo from '../assets/urtunes-logo.png';

function Navbar() {
    return (
        <nav>
            <div className="nav-brand">
                <img className="nav-logo" src={logo} alt="" />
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