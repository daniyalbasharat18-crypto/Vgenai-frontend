import { Box, Typography } from "@mui/material";
import React from "react";
import { useStyles } from "./style";
import Button from "../button";
import magicbutton from "../../Assets/icons/magic.png";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Burner = () => {
  const classes = useStyles();
  const { t } = useTranslation();

  return (
    <Box className={classes.main}>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          padding: "30px 0px 0px 0px",
        }}
      >
        <Typography className={classes.heading}>{t("burner.title")}</Typography>
        <Typography className={classes.description}>
          {t("burner.subtitle")}
        </Typography>
        <Typography className={classes.paragraph}>
          {t("burner.description")}
        </Typography>
        <Button
          className={classes.button}
          component={Link}
          to="/createAiImage"
          startIcon={<img src={magicbutton} alt="magicimage" />}
        >
          {t("burner.button")}
        </Button>
      </Box>
    </Box>
  );
};

export default Burner;
