import React from "react";
import { makeStyles } from "@mui/styles";
import { Box, Stack, Typography } from "@mui/material";
import InputBase from "../inputBase";
import Button from "../../button";
import { Link } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { useParams } from "react-router-dom";
import logo from "../../../Assets/logo/Logo.png";
const FormBase = ({
  title,
  buttonText,
  linkText,
  linkTo,
  LinkDesc,
  inputFields,
  handleSubmit,
}) => {
  const classes = useStyles();
  const path = useParams();
  console.log(path, "sdsadsdsd");
  const handleGoogleSignIn = async () => {
    window.location.href = "http://localhost:8000/api/googlesignIn";
  };

  return (
    <div className={classes.fullcontainer}>
      <div className={classes.logo}>
        <div className={classes.content}>
          <img className={classes.logopic} src={logo} alt="VGENAI" />
          <hr className={classes.line} />
          <Typography variant="h4" className={classes.logotext}>
            VGENAI
          </Typography>
        </div>
      </div>
      <div className={classes.formContainer}>
        <Typography className={classes.formCaption}>{title}</Typography>
        <form
          className={classes.formBase}
          autoComplete="off"
          onSubmit={handleSubmit}
        >
          {inputFields.map((value, index) => (
            <InputBase
              key={index}
              label={value.label}
              name={value.name}
              type={value.type}
              value={value.value}
              onChange={value.onChange}
              error={value.error}
              helperText={value.helperText}
              onBlur={value.onBlur}
            />
          ))}
          <Box className={classes.formActions}>
            <Button
              variant="contained"
              type="submit"
              onClick={(e) => console.log("submited")}
            >
              {buttonText}
            </Button>
            <Typography className={classes.middleText}>OR</Typography>
            <Button
              className={classes.button}
              onClick={handleGoogleSignIn} // Call the function to initiate Google OAuth
              startIcon={<FcGoogle />}
            >
              Sign in with Google
            </Button>

            <Stack direction="row" gap={1} justifyContent="center">
              <Typography>{LinkDesc}</Typography>
              <Link to={linkTo}>{linkText}</Link>
            </Stack>
            <Link to="/forgetPassword">Forgot Password</Link>
          </Box>
        </form>
      </div>
    </div>
  );
};

export default FormBase;

const useStyles = makeStyles((theme) => ({
  fullcontainer: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "60vw",
    height: "94vh",
    border: "10px solid rgba(255, 255, 255, 0.4)",
    borderRadius: "15px",
    padding: "20px",
    backgroundColor: "rgba(255, 255, 255, 0.8)",
    boxSizing: "border-box",
    overflow: "hidden",
    position: "relative",
    right: "17rem",
  },
  content: {
    marginBottom: "3rem",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
  },
  line: {
    width: "100%",
    height: "3px",
  },
  logo: {
    width: "30vw",
    height: "76.2vh",
    borderRadius: "15px",
    border: "2px solid rgba(255, 255, 255, 0.7)",
    display: "flex",
    justifyContent: "center",
    backgroundColor: "rgba(255, 255, 1, 0)",
    alignItems: "center",
    flexDirection: "column",
    boxShadow: "0 6px 12px rgba(0, 0, 0, 0.3) !important",
  },
  logopic: {
    height: "80px",
    width: "100px",
    objectFit: "contain",
  },
  logotext: {
    fontSize: "40px",
    color: "rgba(3, 3, 3, 0.5)",
  },

  formContainer: {
    display: "flex",
    flexDirection: "column",
    padding: "2rem",
    borderRadius: "15px",
    width: "29vw",
    backgroundColor: "rgba(255, 255, 255, 0.6) !important",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.3) !important",
  },
  formCaption: {
    textAlign: "center",
    fontSize: "1.875rem !important",
    fontWeight: "700 !important",
    marginBottom: "1rem !important",
  },
  formBase: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    gap: "0.6rem",
    textAlign: "center",
  },
  formActions: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    gap: "0.5rem",
    textAlign: "center",
  },
  button: {
    border: "2px solid #00000085 !important",
    borderRadius: "20px !important",
    textDecoration: "none !important",
    color: "black !important",
    fontSize: "15px !important",
    textTransform: "none !important",
  },
  middleText: {
    margin: "10px 0px !important",
  },
}));
