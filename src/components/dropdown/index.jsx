import React from "react";
import { MenuItem, Select } from "@mui/material";
const LanguageSelector = ({ changeLanguage, language }) => {
  const languages = [
    { name: "English", key: "en" },
    { name: "urdu", key: "ur" },
  ];

  return (
    <div
      style={{
        borderColor: "white",
        borderWidth: "0.0001px",
        borderStyle: "solid",
      }}
    >
      <Select
        onChange={(e) => changeLanguage(e.target.value)}
        value={language}
        sx={{ padding: 0, height: 40 }}
        style={{ color: "white", border: "none" }}
      >
        {languages?.map(({ name, key }) => (
          <MenuItem
            key={key}
            value={key}
            sx={{ padding: "10px 40px 10px 40px" }}
          >
            {name}
          </MenuItem>
        ))}
      </Select>
    </div>
  );
};

export default LanguageSelector;
