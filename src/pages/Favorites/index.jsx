import React, { useContext } from "react";
import { FavoritesContext } from "../../pages/Favorites/FavoritesContext";
import { Box, Typography, Button } from "@mui/material";
import { makeStyles } from "@mui/styles";
import Header from "../../components/header";
import Footer from "../../components/footer";

const useStyles = makeStyles((theme) => ({
  container: {
    borderRadius: "10px",
    boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "start",
    minHeight: "75vh",
    marginTop: "30px!important",
  },
  title: {
    marginBottom: "2rem",
    color: "#61dafb",
    textShadow: "2px 2px 4px rgba(0, 0, 0, 0.3)",
  },
  imageWrapper: {
    display: "flex",
    flexWrap: "wrap",
    gap: "1rem",
    justifyContent: "center",
    marginTop: "1rem",
  },
  imageContainer: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  image: {
    maxWidth: "100%",
    minHeight: "50%",
    borderRadius: "10px",
    boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
  },
  removeButton: {
    margin: "8px!important",
  },
  likeCount: {
    marginTop: "8px",
    fontSize: "14px",
    color: "#888",
  },
}));

const FavoriteImages = () => {
  const classes = useStyles();
  const { favorites, removeFavorite } = useContext(FavoritesContext);

  const getLikeCount = (imageUrl) => {
    return favorites.filter((fav) => fav === imageUrl).length;
  };

  // Create an array of unique favorite images with their like counts
  const uniqueFavorites = [...new Set(favorites)].map((imageUrl) => ({
    imageUrl,
    likeCount: getLikeCount(imageUrl),
  }));

  // Sort the uniqueFavorites array by like count in descending order
  const sortedFavorites = uniqueFavorites.sort(
    (a, b) => b.likeCount - a.likeCount
  );

  return (
    <>
      <Header />
      <Box className={classes.container}>
        <Typography variant="h2" className={classes.title}>
          Favorite Images
        </Typography>
        <div className={classes.imageWrapper}>
          {sortedFavorites.length === 0 ? (
            <Typography variant="h5">No favorite images yet.</Typography>
          ) : (
            sortedFavorites.map(({ imageUrl, likeCount }, index) => (
              <div key={index} className={classes.imageContainer}>
                <img
                  src={imageUrl}
                  alt={`Favorite ${index}`}
                  className={classes.image}
                />
                <Button
                  variant="outlined"
                  className={classes.removeButton}
                  onClick={() => removeFavorite(imageUrl)}
                >
                  Remove
                </Button>
                {likeCount > 0 && (
                  <Typography className={classes.likeCount}>
                    {`Liked ${likeCount} time${likeCount > 1 ? "s" : ""}`}
                  </Typography>
                )}
              </div>
            ))
          )}
        </div>
      </Box>
      <Footer />
    </>
  );
};

export default FavoriteImages;
