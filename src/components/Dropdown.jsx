import { useState } from "react";
import Dropdown from "react-bootstrap/Dropdown";

function YearDropdown({ onYearSelect }) {
  const years = [];
  for (let y = 2024; y >= 2016; y--) years.push(y);

  const [selectedYear, setSelectedYear] = useState("2024");

  const handleSelect = (year) => {
    setSelectedYear(year);
    if (onYearSelect) onYearSelect(year);
  };

  return (
    <div className="year-dropdown-wrapper">
      {/* 👇 Label OUTSIDE dropdown */}
      <span className="year-label">Select Year</span>

      <Dropdown>
        <Dropdown.Toggle
          variant="light"
          size="sm"
          className="year-toggle"
        >
          {selectedYear}
        </Dropdown.Toggle>

        <Dropdown.Menu>
          {years.map((year) => (
            <Dropdown.Item
              key={year}
              onClick={() => handleSelect(year)}
            >
              {year}
            </Dropdown.Item>
          ))}
        </Dropdown.Menu>
      </Dropdown>
    </div>
  );
}

export default YearDropdown;
