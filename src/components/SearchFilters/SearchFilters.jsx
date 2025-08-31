import React from "react";
import "./SearchFilters.css";

function SearchFilters() {
  return (
    <div className="search-filters-container">
      {/* Title */}
      <h2 className="title">
        Find Expert Doctors For An In-Clinic Session Here
      </h2>

      {/* Search Bar */}
      <div className="search-bar">
        <input type="text" placeholder="Location" className="location-input" />
        <input type="text" placeholder="Search doctors, clinics..." className="search-input" />
        <button className="search-btn">Search</button>
      </div>

      {/* Filters */}
      <div className="filters">
        <button>Expertise</button>
        <button>Gender</button>
        <button>Fees</button>
        <button>Languages</button>
        <button>All Filters</button>
      </div>

      {/* Active Filter Tags */}
      <div className="active-filters">
        <span className="filter-tag">Hair Care ✕</span>
        <span className="filter-tag">Female ✕</span>
      </div>
    </div>
  );
}

export default SearchFilters;
