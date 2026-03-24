import React, { createContext, useState, useEffect } from "react";

export const FavoritesContext = createContext();

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState(
    () => JSON.parse(localStorage.getItem("favorites")) || []
  );

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const addFavorite = (imageUrl) => {
    setFavorites((prevFavorites) => {
      if (!prevFavorites.includes(imageUrl)) {
        return [...prevFavorites, imageUrl];
      }
      return prevFavorites;
    });
  };

  const removeFavorite = (imageUrl) => {
    setFavorites((prevFavorites) =>
      prevFavorites.filter((item) => item !== imageUrl)
    );
  };

  return (
    <FavoritesContext.Provider
      value={{ favorites, addFavorite, removeFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};
