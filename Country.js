import React, { useState } from "react";

const CountryFilter = () => {
  const [search, setSearch] = useState("");

  const countries = [
    "British Virgin Islands",
    "Cayman Islands",
    "Cook Islands",
    "Falkland Islands",
    "Faroe Islands",
    "Netherlands",
    "Netherlands Antilles",
    "Virgin Islands (US)"
  ];

  const filteredCountries = countries.filter((country) =>
    country.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>🌍 Country Filter</h2>
      <input
        type="text"
        placeholder="Search for a country..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.input}
      />
      <ul style={styles.list}>
        {filteredCountries.map((country, index) => (
          <li key={index} style={styles.item}>
            {country}
          </li>
        ))}
      </ul>
    </div>
  );
};

// Simple inline styling
const styles = {
  container: {
    width: "300px",
    margin: "40px auto",
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
  },
  title: {
    color: "#2ecc71",
  },
  input: {
    width: "100%",
    padding: "8px",
    fontSize: "16px",
    marginBottom: "10px",
    border: "1px solid #ccc",
    borderRadius: "4px",
  },
  list: {
    listStyle: "none",
    padding: 0,
    textAlign: "left",
  },
  item: {
    padding: "6px 10px",
    borderBottom: "1px solid #eee",
  },
};

export default CountryFilter;
