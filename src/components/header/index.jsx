import React, { useState } from "react";
import { Avatar, Box, Icon, MenuItem, Menu } from "@mui/material";
import { makeStyles } from "@mui/styles";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { resetAuth } from "../../redux/auth/auth.slicer";
import logo from "../../Assets/logo/Logo1.png";
import BtnIcon from "../../Assets/icons/magic.png";
import Button from "../button/index";
import LanguageSelector from "../dropdown";
import { useTranslation } from "react-i18next";
import Notification from "../../pages/Notification";

const Header = ({ notificationCount, notifications }) => {
  const classes = useStyles();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);

  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  const { t } = useTranslation();
  const { i18n } = useTranslation();
  const changeLanguage = (newLanguage) => {
    i18n.changeLanguage(newLanguage);
  };

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    dispatch(resetAuth());
    navigate("/");
  };

  return (
    <>
      <Box className={classes.mainContainer}>
        <Box className={classes.logo}>
          <Link to="/">
            <img width="80px" src={logo} alt="logo" />
          </Link>
        </Box>
        <Box className={classes.innerContainer}>
          <Link to="/" className={classes.linkStyle}>
            {t("header.headerLinkl")}
          </Link>
          <Link to="/about" className={classes.linkStyle}>
            {t("header.headerLink2")}
          </Link>
          <Link to="/emoji" className={classes.linkStyle}>
            {t("header.headerLink3")}
          </Link>
          <Box>
            <Button
              variant="contained"
              component={Link}
              to="/createAiImage"
              sx={{
                borderRadius: "25px",
                background:
                  "linear-gradient(rgba(148, 46, 215, 0.8), rgba(37, 169, 219, 0.7)) !important",
                padding: "5px 5px",
              }}
            >
              <span>
                <Icon>
                  <img src={BtnIcon} alt="button" />
                </Icon>
              </span>{" "}
              {t("header.headerLink4")}
            </Button>
          </Box>
          <Link to="/imageedit" className={classes.linkStyle}>
            {t("header.headerLink5")}
          </Link>
          <Link to="/qualitycheck" className={classes.linkStyle}>
            {t("header.headerLink6")}
          </Link>
          <Link to="/imagecomparison" className={classes.linkStyle}>
            {t("header.headerLink7")}
          </Link>
          <Link to="/shop" className={classes.linkStyle}>
            {t("header.headerLink8")}
          </Link>

          <LanguageSelector
            className={classes.languageSelector}
            language={i18n.language}
            changeLanguage={changeLanguage}
          />
          <div>
            <Avatar onClick={handleClick} />
            <Menu
              id="avatar-menu"
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleClose}
            >
              <MenuItem onClick={handleClose}>
                <Link to="/changepassword" className={classes.menuLink}>
                  Change Password
                </Link>
              </MenuItem>
              <MenuItem onClick={handleClose}>
                <Link to="/history" className={classes.menuLink}>
                  History
                </Link>
              </MenuItem>
              <MenuItem onClick={handleClose}>
                <Link to="/favorites" className={classes.menuLink}>
                  Favorites
                </Link>
              </MenuItem>
              <MenuItem onClick={handleClose}>
                <Link to="/feedback" className={classes.menuLink}>
                  Feedback
                </Link>
              </MenuItem>
            </Menu>
          </div>
          <Button
            onClick={isAuthenticated ? handleLogout : () => navigate("/login")}
          >
            {isAuthenticated ? "Logout" : "Login"}
          </Button>
        </Box>
        <Notification
          notificationCount={notificationCount}
          notifications={notifications}
        />
      </Box>
    </>
  );
};

export default Header;

const useStyles = makeStyles({
  mainContainer: {
    display: "flex",
    backgroundColor: "transparent !important",
    width: "100%",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    fontFamily: "Montserrat !important",
    fontWeight: "600 !important",
    top: 0,
  },
  innerContainer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    columnGap: "1.5rem",
    color: "white",
    flexWrap: "wrap",
  },
  linkStyle: {
    textDecoration: "none",
    color: "white",
  },
  logo: {
    marginTop: "6px",
    marginLeft: "6px",
  },
});
