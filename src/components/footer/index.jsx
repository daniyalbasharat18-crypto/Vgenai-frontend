import React from "react";
import { Box, Typography } from "@mui/material";
import logo from "../../Assets/logo/Logo1.png";
import { makeStyles } from "@mui/styles";
import { useTranslation } from "react-i18next"; // Import useTranslation hook

const Footer = () => {
  const { t } = useTranslation(); // Initialize useTranslation hook
  const classes = useStyles();

  return (
    <Box className={classes.mainContainer}>
      <Box className={classes.logo}>
        <img width="80px" src={logo} alt="logo" />
      </Box>
      <Box className={classes.para}>
        <Typography>{t("Footer.title")}</Typography>
      </Box>
    </Box>
  );
};

export default Footer;

const useStyles = makeStyles({
  mainContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0.2em 2em",
    flexWrap: "wrap",
    borderTop:
      "0.756px solid var(--pixlr-com-black-10, rgba(0, 0, 0, 0.10)) !important",
  },

  logo: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },
  para: {
    color: "rgba(153, 153, 153, 1)",
    fontFamily: "Montserrat!important",
    fontWeight: "400!important",
    fontSize: "9px!important",
  },
});
