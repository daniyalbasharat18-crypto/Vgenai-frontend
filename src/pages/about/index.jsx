import React from "react";
import Header from "../../components/header";
import { Typography, Box } from "@mui/material";
import { makeStyles } from "@mui/styles";
import { useTranslation } from "react-i18next";
import Footer from "../../components/footer";
import backgroundImage from "../../Assets/images/location.webp";

const About = () => {
  const classes = useStyles();
  const { t } = useTranslation();

  return (
    <>
      <Header />
      <Box className={classes.pageContainer}>
        <Box className={classes.mainContainer}>
          <img
            src={backgroundImage}
            alt="location"
            className={classes.backgroundImage}
          />
          <Box className={classes.about}>
            <Typography className={classes.title}>
              {t("about.title")}
            </Typography>
            <Box className={classes.para}>{t("about.content")}</Box>
          </Box>
        </Box>
      </Box>
      <Footer />
    </>
  );
};

const useStyles = makeStyles({
  pageContainer: {
    display: "flex",
    flexDirection: "column",
    marginTop: "10px",
    minHeight: "78vh",
    backgroundColor: "#0A0F20", // Main background color
    backgroundImage:
      "radial-gradient(circle at top left, rgba(255, 255, 255, 0.0), transparent)", // Adds subtle light gradient
  },
  mainContainer: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  about: {
    // border: "5px solid black",
    position: "relative",
    top: "6rem",
  },
  backgroundImage: {
    position: "absolute",
    top: "5rem",
    height: "70vh",
    width: "60vw",
    opacity: "0.66",
    objectFit: "cover",
    borderStyle: "none",
    borderRadius: "10px",
  },
  title: {
    color: "#FFFFFF",
    fontSize: "3rem !important", // Changed to rem for better responsiveness
    fontFamily: "Montserrat",
    fontWeight: "800",
    textTransform: "uppercase",
    textAlign: "center",
    textShadow: "4px 4px 15px rgba(9, 9, 9, 9)", // Add depth with stronger shadow
    letterSpacing: "2px",
  },
  para: {
    width: "100%",
    maxWidth: "800px",
    textAlign: "center",
    fontWeight: "600",
    fontSize: "1rem", // Changed to rem for better responsiveness
    color: "rgba(200, 200, 200, 1)",
    lineHeight: "1.7",

    borderRadius: "20px",
    marginBottom: "4%",
  },
});

export default About;
