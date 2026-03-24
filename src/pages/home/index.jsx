import React, { useEffect } from "react";
import Burner from "../../components/burnerportion";
import { Box } from "@mui/material";
import Section from "../../components/section";
import Header from "../../components/header";
import ImagePortion from "../../components/imagesportion";
import Footer from "../../components/footer";

const Homepage = () => {
  // Extract and store the token from the URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");
    if (token) {
      localStorage.setItem("vgenai", token);
      window.history.replaceState({}, document.title, window.location.pathname);
      console.log("Token stored successfully:", token);
    } else {
      console.error("Token not found in the URL");
    }
  }, []);

  return (
    <Box
      sx={{
        position: "relative",
        background:
          "var(--pixlr-com-ebony-radial-portage-portage, radial-gradient(40% 40% at 60% 20%, rgba(119, 138, 232, 0.25) 0%, rgba(119, 138, 232, 0) 80%), #0A0F20)",
      }}
    >
      <Header />
      <Burner />
      <Section />
      <ImagePortion />
      <Footer />
    </Box>
  );
};

export default Homepage;
