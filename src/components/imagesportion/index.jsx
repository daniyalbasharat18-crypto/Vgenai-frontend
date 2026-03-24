import React, { useState } from "react";
import { Box, Typography } from "@mui/material";
import { useStyles } from "./style";
import catpic from "../../Assets/images/Cat.png";
import dogpic from "../../Assets/images/Dog.png";
import horsepic from "../../Assets/images/Horse.png";
import { useTranslation } from "react-i18next";
function ImagePortion() {
  const { t } = useTranslation();
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseOver = () => {
    setIsHovered(true);
  };

  const handleMouseOut = () => {
    setIsHovered(false);
  };

  const classes = useStyles();

  return (
    <Box className={classes.maincontainer}>
      <Box className={classes.textcontainer}>
        <Typography className={classes.mainhead}>
          {t("imageportion.title")}
        </Typography>
        <Typography className={classes.description}>
          {t("imageportion.descriptiontitle")}
        </Typography>
        <Typography className={classes.paragraph}>
          {t("imageportion.description")}
        </Typography>
      </Box>

      <Box className={classes.imagecontainer}>
        <img
          className={`${classes.leftimg} ${
            isHovered ? classes.leftimgHovered : ""
          }`}
          src={catpic}
          alt="cat"
        />
        <img
          className={classes.centerimag}
          src={dogpic}
          alt="dog"
          onMouseOver={handleMouseOver}
          onMouseOut={handleMouseOut}
        />
        <img
          className={`${classes.rightimg} ${
            isHovered ? classes.rightimgHovered : ""
          }`}
          src={horsepic}
          alt="horse"
        />
      </Box>
    </Box>
  );
}

export default ImagePortion;
