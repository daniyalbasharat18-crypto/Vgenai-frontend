import React from "react";

const LanguageSelection = ({ languages, selectedLanguage, onChange }) => {
  return (
    <div>
      <label htmlFor="language-select">Select Language: </label>
      <select
        id="language-select"
        value={selectedLanguage}
        onChange={(e) => onChange(e.target.value)}
        style={{
          backgroundColor: "white", // Set background color to white
          color: "black !important", // Set text color to black
          border: "5px solid #ccc !important", // Add a light gray border
          borderRadius: "5px", // Add border radius for rounded corners
          padding: "0.5rem", // Add padding inside the select box
        }}
      >
        {languages.map((lang) => (
          <option key={lang.code} value={lang.code}>
            {lang.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default LanguageSelection;
