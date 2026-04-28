import React, { useState } from "react";

function Navbar({ onSearch }) {
  const [search, setSearch] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    onSearch(value); // send to parent
  };

  return (
    <div className="p-3 bg-white shadow-sm d-flex align-items-center">

      <h4 className="me-3">Instagram</h4>

      <input
        type="text"
        placeholder="Search..."
        className="form-control w-25 me-2"
        value={search}
        onChange={handleChange}
      />

      <button className="btn btn-outline-secondary">
        <i className="bi bi-search"></i>
      </button>

    </div>
  );
}

export default Navbar;