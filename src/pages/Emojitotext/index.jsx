import React, { useState } from "react";
import Header from "../../components/header";
import { Box, Typography } from "@mui/material";
import { makeStyles } from "@mui/styles";
import Picker from "emoji-picker-react";
import { useDispatch, useSelector } from "react-redux";
import { imageGenerate } from "../../redux/imageGenrator/imageGenrator.action";
import Footer from "../../components/footer";

const EmojiGenerator = () => {
  const classes = useStyles();
  const dispatch = useDispatch();
  const [chosenEmoji, setChosenEmoji] = useState(null);
  const [prompt, setPrompt] = useState("");
  const { result, isImageGeneratedLoading } = useSelector(
    (state) => state.image
  );

  const addNotification = (message) => {
    const notifications =
      JSON.parse(localStorage.getItem("notifications")) || [];
    notifications.push(message);
    localStorage.setItem("notifications", JSON.stringify(notifications));

    // Dispatch the event to refresh notifications
    window.dispatchEvent(new Event("notifications-updated"));
  };

  // Emoji picker handler
  const onEmojiClick = (event, emojiObject) => {
    setChosenEmoji(emojiObject);
    setPrompt(prompt + emojiObject.emoji);

    // Dispatching emoji for image generation
    const jsonData = { emoji: emojiObject.emoji };
    dispatch(imageGenerate(jsonData));

    // Add notification after emoji selection
    addNotification(`You have selected: ${emojiObject.emoji}`);
  };

  return (
    <>
      <Header />
      <Box className={classes.container}>
        <Typography variant="h2" className={classes.title}>
          Emoji to Text Generator
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: "4rem" }}>
          <Box>
            <Picker onEmojiClick={onEmojiClick} />
            {chosenEmoji ? (
              <span style={{ color: "white" }}>
                You chose: {chosenEmoji.emoji}
              </span>
            ) : (
              <span style={{ color: "white" }}>No emoji chosen</span>
            )}
          </Box>
          <Box sx={{ width: "40vw", color: "white" }}>
            {isImageGeneratedLoading ? (
              "Loading..."
            ) : (
              <>
                <span style={{ fontWeight: "600" }}>CODE POINT: </span>
                {result?.codepoints}
                <br />
                <span style={{ fontWeight: "600" }}>Emoji Name: </span>
                {result?.generated_text}
                <br />
                <span style={{ fontWeight: "600" }}>Group: </span>
                {result?.group}
                <br />
                <span style={{ fontWeight: "600" }}>Random Text: </span>
                {result?.random_text}
                <br />
                <span style={{ fontWeight: "600" }}>Sub-Group: </span>
                {result?.sub_group}
              </>
            )}
          </Box>
        </Box>
      </Box>
      <Footer />
    </>
  );
};

export default EmojiGenerator;

const useStyles = makeStyles({
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "start",
    minHeight: "75vh",
    marginTop: "25px!important",
  },
  title: {
    marginBottom: "2rem !important",
    color: "#61dafb",
    textShadow: "2px 2px #000",
  },
  formContainer: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    marginTop: "1rem !important",
  },
  inputField: {
    marginRight: "1rem",
    padding: "0.5rem",
    fontSize: "1rem",
    border: "1px solid #ccc",
    borderRadius: "4px",
    width: "500px",
    height: "42px !important",
  },
  letterCount: {
    position: "absolute",
    left: "2px !important",
    top: "50px !important",
    color: "#fff !important",
    cursor: "pointer",
  },
});
