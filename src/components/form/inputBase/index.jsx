import { TextField } from "@mui/material";
import React from "react";

const InputBase = ({ ...props }) => {
  return (
    <div>
      <TextField
        {...props}
        fullWidth
        size="medium"
        autoComplete="off"
        sx={{
          border: "1px solid #fff",
          borderRadius: "5px",
          color: "#fff !important",
          "&::placeholder": {
            paddingLeft: "20px",
          },
        }}
      />
    </div>
  );
};

export default InputBase;
