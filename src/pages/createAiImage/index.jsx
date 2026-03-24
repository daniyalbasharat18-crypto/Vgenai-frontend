import React, { useState, useEffect, useContext } from "react";
import Header from "../../components/header";
import { Box, Typography, Button, CircularProgress } from "@mui/material";
import { makeStyles } from "@mui/styles";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FullscreenIcon from "@mui/icons-material/Fullscreen";
import CloudDownloadIcon from "@mui/icons-material/CloudDownload";
import { FavoritesContext } from "../../pages/Favorites/FavoritesContext";

import ShareIcon from "@mui/icons-material/Share";
import axios from "axios";
import Footer from "../../components/footer";
import {
  FacebookShareButton,
  LinkedinShareButton,
  WhatsappShareButton,
} from "react-share";
import { FacebookIcon, LinkedinIcon, WhatsappIcon } from "react-share";

const ImageGenerator = () => {
  const classes = useStyles();
  const [notifications] = useState([]);
  const [prompt, setPrompt] = useState("");
  const [filter, setFilter] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [randomImageUrl, setRandomImageUrl] = useState("");
  const [likeCount, setLikeCount] = useState(0);
  const [liked, setLiked] = useState(false);
  const [submittedPrompt, setSubmittedPrompt] = useState("");
  const [error, setError] = useState("");
  const [showWatermark, setShowWatermark] = useState(false);
  const [notificationCount, setNotificationCount] = useState(0);
  const [resizeSize, setResizeSize] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    fetchRandomImage();
  }, []);

  const { favorites, addFavorite, removeFavorite } =
    useContext(FavoritesContext);

  const fetchRandomImage = async () => {
    try {
      const response = await axios.get("https://picsum.photos/250/250");
      setRandomImageUrl(response.request.responseURL);
    } catch (error) {
      console.error("Error fetching random image:", error);
    }
  };

  // handle events

  const handleSubmit = async () => {
    if (!prompt) {
      setError("Prompt cannot be empty");
      return;
    }
    setError("");
    setLoading(true);
    setSubmittedPrompt(prompt);
    setIsGenerating(true);

    try {
      const response = await axios.post(
        "http://localhost:8000/api/text-to-image",
        {
          prompt,
          size: "256x256",
        }
      );

      const { message: imageUrl, resizedImage } = response.data;

      setImageUrl(imageUrl);
      setRandomImageUrl("");
      setPrompt("");
      setIsEditing(false);

      const newNotification = `Image generated with prompt: "${prompt}"`;

      const storedNotifications =
        JSON.parse(localStorage.getItem("notifications")) || [];
      const updatedNotifications = [...storedNotifications, newNotification];
      localStorage.setItem(
        "notifications",
        JSON.stringify(updatedNotifications)
      );
      window.dispatchEvent(new Event("notifications-updated"));
      setNotificationCount(updatedNotifications.length);
      if (resizedImage) {
        const byteString = atob(resizedImage);
        const mimeString = "image/png";
        const buffer = new Uint8Array(byteString.length);

        for (let i = 0; i < byteString.length; i++) {
          buffer[i] = byteString.charCodeAt(i);
        }
        const blob = new Blob([buffer], { type: mimeString });
        const objectUrl = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = objectUrl;
        link.target = "_blank";
        link.download = "resized_image.png";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(objectUrl);
      } else {
        handleDownload();
      }
    } catch (error) {
      console.error(error);
      setError(
        error.response?.data?.message ||
          "An error occurred while generating the image. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleResize = async () => {
    if (!resizeSize || !imageUrl) {
      setError("Please select a size to resize.");
      return;
    }
    setError("");
    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:8000/api/resize-image", // Backend API for resizing the image
        { imageUrl, size: resizeSize }
      );
      const { resizedImageUrl } = response.data; // Assuming resizedImageUrl is returned
      setImageUrl(resizedImageUrl);
    } catch (error) {
      console.error(error);
      setError("An error occurred while resizing the image.");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (imageUrl) {
      const link = document.createElement("a");
      link.href = imageUrl;
      link.target = "_blank"; // Open in a new tab
      link.download = "generated_image.png";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const letterCount = prompt.length;

  useEffect(() => {
    if (imageUrl && favorites.includes(imageUrl)) {
      setLiked(true);
      setLikeCount(1); // Assuming the like count should be 1 if it's in favorites
    } else {
      setLiked(false);
      setLikeCount(0); // Resetting like count if it's not in favorites
    }
  }, [imageUrl, favorites]);

  const handleLike = () => {
    setLiked(!liked);
    if (!liked) {
      setLikeCount(likeCount + 1);
      addFavorite(imageUrl);
    } else {
      setLikeCount(likeCount - 1);
      removeFavorite(imageUrl);
    }
  };
  const openFullscreen = () => {
    if (imageUrl) {
      const fullScreenWindow = window.open(imageUrl);
      if (fullScreenWindow) {
        fullScreenWindow.focus();
      }
    }
  };

  const addWatermark = () => {
    setShowWatermark((prevShowWatermark) => !prevShowWatermark);
  };

  const copyImageUrl = () => {
    if (imageUrl) {
      navigator.clipboard.writeText(imageUrl).then(() => {
        alert("Image URL copied to clipboard");
      });
    }
  };
  return (
    <>
      <Header
        notificationCount={notificationCount}
        notifications={notifications}
      />

      <Box className={classes.container}>
        <Typography variant="h2" className={classes.title}>
          AI Image Generator
        </Typography>

        {randomImageUrl && (
          <div>
            <img
              src={randomImageUrl}
              alt="Random"
              className={classes.responsiveImage}
            />
          </div>
        )}

        {showWatermark && (
          <div className={classes.watermarkContainer}>
            <div id="watermarkText" className={classes.watermarkText}>
              VGENAI
            </div>
          </div>
        )}

        {imageUrl && (
          <div className={classes.imageWrapper}>
            <h2 style={{ color: "#fff" }}>Generated Image:</h2>
            <img
              src={imageUrl}
              alt="Generated"
              className={`${classes.responsiveImage} ${
                filter === "warmContrast"
                  ? classes.warmContrast
                  : filter === "vivid"
                  ? classes.vivid
                  : filter === "coolTone"
                  ? classes.coolTone
                  : filter === "softGlow"
                  ? classes.softGlow
                  : filter === "highContrast"
                  ? classes.highContrast
                  : ""
              }`}
            />
            <div className={classes.buttonContainer}>
              <Button
                variant="outlined"
                color="primary"
                onClick={handleDownload}
                startIcon={<CloudDownloadIcon />}
              >
                Download
              </Button>
              <Button
                variant="outlined"
                color="primary"
                onClick={handleLike}
                startIcon={liked ? <FavoriteIcon /> : <FavoriteBorderIcon />}
              >
                {liked ? "Unlike" : "Like"}
              </Button>
              <Button
                variant="outlined"
                color="primary"
                onClick={openFullscreen}
                startIcon={<FullscreenIcon />}
              >
                Fullscreen
              </Button>
              <Button variant="outlined" color="primary" onClick={addWatermark}>
                Add Watermark
              </Button>
              <Button
                variant="outlined"
                color="primary"
                onClick={copyImageUrl}
                startIcon={<ShareIcon />}
              >
                Share
              </Button>
            </div>
            <div className={classes.shareButtons}>
              <FacebookShareButton
                url={imageUrl}
                quote="Check out this VGENAI  generated image!"
              >
                <FacebookIcon size={32} round />
              </FacebookShareButton>
              <LinkedinShareButton
                url={imageUrl}
                title="Check out this VGENAI  generated image!"
              >
                <LinkedinIcon size={32} round />
              </LinkedinShareButton>
              <WhatsappShareButton
                url={imageUrl}
                title="Check out this VGENAI  generated image!"
              >
                <WhatsappIcon size={32} round />
              </WhatsappShareButton>
            </div>
          </div>
        )}

        {submittedPrompt && (
          <Typography variant="h5" className={classes.imageDetail}>
            Image Detail: {submittedPrompt}
          </Typography>
        )}

        <Box className={classes.formContainer}>
          <input
            type="text"
            placeholder="Enter prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className={classes.inputField}
            disabled={isEditing}
          />

          {imageUrl && (
            <>
              <select
                value={resizeSize}
                onChange={(e) => setResizeSize(e.target.value)}
                className={classes.inputFieldsize}
                disabled={isEditing}
              >
                <option value="">Resize Image</option>
                <option value="512x512">512x512</option>
                <option value="1024x1024">1024x1024</option>
              </select>

              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className={classes.inputFieldsize}
                disabled={isEditing}
              >
                <option value="">Filter</option>
                <option value="warmContrast">Warm Contrast</option>
                <option value="vivid">Vivid</option>
                <option value="coolTone">Cool Tone</option>
                <option value="softGlow">Soft Glow</option>
                <option value="highContrast">High Contrast</option>
              </select>

              <Button
                className={classes.resizebutton}
                variant="contained"
                color="primary"
                onClick={handleResize}
                disabled={loading || isEditing}
              >
                {loading ? <CircularProgress size={24} /> : "Resize Image"}
              </Button>
            </>
          )}
          <Button
            variant="contained"
            color="primary"
            onClick={handleSubmit}
            disabled={loading || isGenerating}
            className={classes.generateimg}
          >
            {loading ? <CircularProgress size={24} /> : "Generate Image"}
          </Button>
          <Typography className={classes.letterCount}>
            {letterCount} letters
          </Typography>
        </Box>

        {error && (
          <Typography className={classes.errorText}>{error}</Typography>
        )}
      </Box>
      <Footer />
    </>
  );
};

export default ImageGenerator;

const useStyles = makeStyles(() => ({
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
  formContainer: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    marginTop: "1rem",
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

  inputFieldsize: {
    marginRight: "1rem",
    padding: "0.5rem",
    fontSize: "1rem",
    border: "1px solid #ccc",
    borderRadius: "4px",
    width: "125px",
    height: "42px",
  },
  letterCount: {
    position: "absolute",
    left: "10px",
    top: "50px",
    color: "#fff",
    cursor: "pointer",
  },
  errorText: {
    color: "red",
    marginTop: "2rem",
  },
  favicon: {
    color: "red",
    marginLeft: "20px",
  },
  imageWrapper: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginTop: "1rem",
  },
  responsiveImage: {
    maxWidth: "100%",
    maxHeight: "100%",
  },

  warmContrast: {
    filter: "contrast(1.5) saturate(1.2) sepia(0.3)",
  },
  vivid: {
    filter: "contrast(2) saturate(1.5)",
  },
  coolTone: {
    filter: "contrast(1.1) saturate(0.8) hue-rotate(180deg)",
  },
  softGlow: {
    filter: "brightness(1.3) blur(2px) opacity(0.9)",
  },
  highContrast: {
    filter: "contrast(2) brightness(0.9)",
  },
  buttonContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    marginTop: "1rem",
    gap: "1rem",
  },
  shareButtons: {
    display: "flex",
    gap: "0.5rem",
    marginTop: "1rem",
  },
  imageDetail: {
    marginTop: "1rem",
    marginRight: "10rem",
    color: "#fff",
  },
  watermarkContainer: {
    position: "absolute",
    top: "64%",
    left: "50%",
    transform: "translate(-50%, -50%)",
  },
  watermarkText: {
    color: "#fff",
    fontSize: "30px",
    opacity: "0.5",
    padding: "10px 10px",
    fontWeight: "bolder",
  },
  resizebutton: {
    marginRight: "1rem !important",
  },
  generateimg: {
    marginleft: "2rem !important",
  },
}));
