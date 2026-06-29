import { useState } from "react";

function FilterModal({ onApply, closeModal }) {
  const [filters, setFilters] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
  });

  const handleChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="modal">
      <div className="form">
        <h2>Filter Users</h2>

        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={filters.firstName}
          onChange={handleChange}
        />

        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          value={filters.lastName}
          onChange={handleChange}
        />

        <input
          type="text"
          name="email"
          placeholder="Email"
          value={filters.email}
          onChange={handleChange}
        />

        <input
          type="text"
          name="department"
          placeholder="Department"
          value={filters.department}
          onChange={handleChange}
        />

        <div className="button-group">
          <button onClick={() => onApply(filters)}>
            Apply Filters
          </button>

          <button onClick={closeModal}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default FilterModal;