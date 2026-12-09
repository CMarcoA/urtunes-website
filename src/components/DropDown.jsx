import { ChevronDown } from 'lucide-react';

function DropDown({ title, information, startOpen = false, open, onToggle, preview = false }) {
    const isOpen = open === undefined ? startOpen : open;

    return (
        <details className="drop-down" open={isOpen} onToggle={onToggle}>
            <summary className="dropdown-summary">
                <span className="dropdown-summary-row">
                    {title}
                    <ChevronDown size={20} />
                </span>

                {preview && (
                    <div className="dropdown-preview" aria-hidden="true">
                        {information}
                    </div>
                )}
            </summary>

            <div className="dropdown-content">
                {information}
            </div>
        </details>
    );
}

export default DropDown;
