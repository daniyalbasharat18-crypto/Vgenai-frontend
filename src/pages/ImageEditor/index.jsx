import { Box, Button, CircularProgress, Typography } from "@mui/material";
import axios from "axios";
import React, { useState, useEffect } from "react";
import { makeStyles } from "@mui/styles";
import Header from "../../components/header";
import Footer from "../../components/footer";

const ImageEditor = () => {
  const classes = useStyles();
  const [imageFile, setImageFile] = useState(null);
  const [maskFile, setMaskFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [randomImageUrl, setRandomImageUrl] = useState("");
  const [editedImageUrl, setEditedImageUrl] = useState(""); // New state for the edited image
  const [prompt, setPrompt] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetchRandomImage();
  }, []);
  const letterCount = prompt.length;

  const fetchRandomImage = async () => {
    try {
      const response = await axios.get("https://picsum.photos/250/250");
      setRandomImageUrl(response.request.responseURL);
    } catch (error) {
      console.error("Error fetching random image:", error);
    }
  };

  const addNotification = (message) => {
    const notifications =
      JSON.parse(localStorage.getItem("notifications")) || [];
    notifications.push(message);
    localStorage.setItem("notifications", JSON.stringify(notifications));

    // Dispatch event to refresh notifications
    window.dispatchEvent(new Event("notifications-updated"));
  };

  const handleEditImage = async () => {
    if (!imageFile || !maskFile || !prompt) {
      setError("Please provide an image, a mask, and a prompt for editing.");
      return;
    }
    setLoading(true);
    setError(""); // Clear any previous errors
    const formData = new FormData();
    formData.append("image", imageFile); // Matches backend name
    formData.append("mask", maskFile); // Matches backend name
    formData.append("prompt", prompt);

    // Add a notification for image editing start
    addNotification(`Image editing started with prompt: "${prompt}"`);

    try {
      const response = await axios.post(
        "http://localhost:8000/api/edit-Image",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      setEditedImageUrl(response.data.message);
      setRandomImageUrl("");
    } catch (err) {
      setError("Failed to edit image. Please try again.");
      console.error(err);
    }
    setLoading(false);
  };

  const handleBack = () => {
    setImageFile(null);
    setMaskFile(null);
    setLoading(false);
    setRandomImageUrl("");
    setEditedImageUrl("");
    setPrompt("");
    setError("");

    fetchRandomImage();
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    if (name === "image") setImageFile(files[0]);
    else if (name === "mask") setMaskFile(files[0]);
  };

  return (
    <>
      <Header />
      <Box className={classes.container}>
        <Box className={classes.title}>
          <Typography className={classes.tname}>Image Edit</Typography>
        </Box>
        {/* Display random image or edited image */}
        {randomImageUrl && !editedImageUrl && (
          <div>
            <img
              src={randomImageUrl}
              alt="Random"
              className={classes.responsiveImage}
            />
          </div>
        )}
        {editedImageUrl && (
          <div>
            <img
              src={editedImageUrl}
              alt="Edited"
              className={classes.responsiveImage}
            />
            <Typography style={{ color: "#61dafb" }}>Edited Image</Typography>
          </div>
        )}
        <Box className={classes.formContainer}>
          <input
            type="text"
            placeholder="Enter prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className={classes.inputField}
          />
          {/* Image and mask upload for editing */}
          <input
            type="file"
            name="image"
            onChange={handleFileChange}
            className={classes.fileInput}
          />
          <Typography className={classes.originalimage}>
            Original Image
          </Typography>
          <input
            type="file"
            name="mask"
            onChange={handleFileChange}
            className={classes.fileInput}
          />
          <Typography className={classes.maskimage}>Mask Image</Typography>
          <Button
            variant="contained"
            color="primary"
            onClick={handleEditImage}
            disabled={loading}
            className={classes.Editimagebutton}
          >
            {loading ? <CircularProgress size={24} /> : "Edit Image"}
          </Button>
          {error && (
            <Typography className={classes.errorText}>{error}</Typography>
          )}
        </Box>
        {/* Back button conditionally rendered */}
        {editedImageUrl && (
          <Button
            variant="contained"
            color="primary"
            onClick={handleBack}
            className={classes.backButton}
          >
            Back
          </Button>
        )}
        <Typography className={classes.letterCount}>
          {letterCount} letters
        </Typography>
      </Box>
      <Footer />
    </>
  );
};

export default ImageEditor;

const useStyles = makeStyles({
  container: {
    padding: "2rem",
    borderRadius: "10px",
    boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "start",
    minHeight: "100vh",
    minWidth: "90vw",
    marginTop: "30px!important",
  },
  title: {
    marginBottom: "2rem",
    color: "#61dafb",
    textShadow: "2px 2px 4px rgba(0, 0, 0, 0.3)",
  },
  tname: {
    fontSize: "3rem",
  },
  formContainer: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    marginTop: "1rem",
  },
  letterCount: {
    position: "relative",
    right: "28.5rem",
    top: "10px",
    color: "#fff",
    cursor: "pointer",
  },
  inputField: {
    marginRight: "1rem",
    padding: "0.5rem",
    fontSize: "1rem",
    border: "1px solid #ccc",
    borderRadius: "4px",
    width: "300px",
    height: "42px",
  },
  fileInput: {
    position: "relative",
    marginRight: "1rem",
    padding: "0.5rem",
    fontSize: "1rem",
    border: "1px solid #ccc",
    borderRadius: "4px",
    width: "250px",
    height: "42px",
    backgroundColor: "white",
  },
  originalimage: {
    position: "absolute",
    top: "3rem",
    left: "20rem",
    color: "white",
  },
  maskimage: {
    position: "absolute",
    top: "3rem",
    left: "37rem",
    color: "white",
  },
  errorText: {
    color: "red",
    marginTop: "1rem",
    fontWeight: "bold",
    fontSize: "1.1rem",
    textAlign: "center",
    textShadow: "1px 1px 2px rgba(0, 0, 0, 0.2)",
  },
  backButton: {
    marginTop: "1.5rem",
    backgroundColor: "#61dafb",
    color: "#fff",
    "&:hover": {
      backgroundColor: "#21a1f1",
    },
  },
});
