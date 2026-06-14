import { useState } from "react";
import { ChevronDown } from "lucide-react";

// Dropdown component
function CustomDropdown({ placeholder, options, onSelect }) {
    const [selected, setSelected] = useState("");
    const [open, setOpen] = useState(false);

    return (
        <div className="custom-dropdown" onBlur={() => setOpen(false)} tabIndex={0}>
            <div className="dropdown-trigger" onClick={() => setOpen(!open)}>
                <span style={{ color: selected ? "#000" : "#757575" }}>
                    {selected || placeholder}
                </span>
                <ChevronDown
                    size={16}
                    color="#555"
                    style={{
                        transition: "transform 0.2s ease",
                        transform: open ? "rotate(180deg)" : "rotate(0deg)"
                    }}
                />
            </div>

            {open && (
                <ul className="dropdown-list">
                    <li className="dropdown-item" onMouseDown={() => {
                        setSelected("");
                        setOpen(false);
                        if (onSelect) onSelect("");
                    }}>
                       Clear Filter
                    </li>
                    {options.map((item) => (
                        <li
                            key={item}
                            className={`dropdown-item ${selected === item ? "active" : ""}`}
                            onMouseDown={() => { 
                                setSelected(item); 
                                setOpen(false); 
                                if (onSelect) onSelect(item);
                            }}
                        >
                            {item}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
export default CustomDropdown;