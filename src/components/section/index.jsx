import React from "react";
import { Typography, Box } from "@mui/material";
import { useStyles } from "./style";
import { useTranslation } from "react-i18next";
const Section = () => {
  const classes = useStyles();
  const { t } = useTranslation();

  return (
    <Box className={classes.main}>
      <Typography className={classes.heading}>
        {t("section.toolTitle")}
      </Typography>
      <Typography className={classes.description}>
        {t("section.toolDescription")}
      </Typography>
    </Box>
  );
};

export default Section;
