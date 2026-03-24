import React, { useState } from "react";
import { makeStyles } from "@mui/styles";
import Header from "../../components/header";
import Footer from "../../components/footer";
import jsPDF from "jspdf";
import { Typography } from "@mui/material";

const useStyles = makeStyles({
  Maincontainer: {
    minHeight: "78vh",
  },
  container: {
    maxWidth: "800px",
    margin: "0 auto",
    padding: "20px",
  },
  header: {
    textAlign: "center",
    color: "#61dafb",
    marginBottom: "20px",
    fontSize: "40px",
  },
  form: {
    display: "flex",
    flexDirection: "row",
    gap: "20px",
    marginBottom: "20px",
    flexWrap: "wrap", // Allow wrapping to handle smaller screens
  },
  inputWrapper: {
    display: "flex",
    flexDirection: "column",
    gap: "5px",
    flex: "1 1 45%", // Allow input wrappers to grow and wrap
  },
  buttonContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    marginTop: "20px",
  },
  button: {
    position: "relative",
    fontSize: "18px",
    left: "15rem",
    padding: "15px 40px",
    borderRadius: "8px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    cursor: "pointer",
    transition: "all 0.3s ease-in",
    "&:hover": {
      backgroundColor: "#0056b3",
      transform: "scale(1.1)",
    },
  },
  backButton: {
    padding: "15px 40px",
    borderRadius: "8px",
    backgroundColor: "#f44336",
    color: "white",
    fontSize: "18px",
    border: "none",
    cursor: "pointer",
    transition: "all 0.3s ease-in",
    "&:hover": {
      backgroundColor: "#d32f2f",
      transform: "scale(1.1)",
    },
    position: "absolute",
    left: "52rem",
  },
  results: {
    marginTop: "20px",
    padding: "10px",
    borderRadius: "10px",
  },
  error: {
    color: "red",
    textAlign: "center",
  },
  imagePreview: {
    display: "block",
    maxWidth: "100%",
    maxHeight: "300px",
    objectFit: "contain",
    margin: "10px 0",
  },
  input1: {
    padding: "0.5rem",
    fontSize: "1rem",
    border: "1px solid #ccc",
    borderRadius: "8px",
    width: "300px",
    height: "42px",
    backgroundColor: "white",
  },
  input2: {
    padding: "0.5rem",
    fontSize: "1rem",
    border: "1px solid #ccc",
    borderRadius: "8px",
    width: "300px",
    height: "42px",
    backgroundColor: "white",
  },
  label1: {
    fontSize: "1.3rem",
    color: "white",
  },
  label2: {
    fontSize: "1.3rem",
    color: "white",
  },
  resultheading: {
    color: "#61dafb",
    fontSize: "2rem",
  },
  resulttext: {
    fontSize: "1rem",
    color: "white",
  },
});

function Comparison() {
  const classes = useStyles();
  const [image1, setImage1] = useState(null);
  const [image2, setImage2] = useState(null);
  const [image1Preview, setImage1Preview] = useState(null);
  const [image2Preview, setImage2Preview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showBackButton, setShowBackButton] = useState(false);
  const [setNotifications] = useState([]);

  const handleImageUpload = (e, setImage, setPreview) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };
  const addNotification = (message) => {
    setNotifications((prev) => [...prev, message]);
    try {
      const storedNotifications =
        JSON.parse(localStorage.getItem("notifications")) || [];
      storedNotifications.push(message);
      localStorage.setItem(
        "notifications",
        JSON.stringify(storedNotifications)
      );
    } catch (err) {
      console.error("Error updating localStorage notifications:", err);
    }

    // Dispatch an event to update notifications globally
    window.dispatchEvent(new Event("notifications-updated"));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!image1 || !image2) {
      alert("Please upload both images.");
      return;
    }

    const formData = new FormData();
    formData.append("image1", image1);
    formData.append("image2", image2);

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch("http://localhost:5002/compare", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await response.json();
      setResult(data);
      setShowBackButton(true);
    } catch (error) {
      console.error("Error:", error);
      setResult({ error: "An error occurred while comparing images." });
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    setImage1("");
    setImage2("");
    setImage1Preview(null);
    setImage2Preview(null);
    setResult(null);
    setShowBackButton(false);
  };

  const handleDownloadPDF = async () => {
    const doc = new jsPDF();

    // Title for the PDF
    doc.setFontSize(20);
    doc.text("Image Comparison Results", 20, 20);

    if (result.error) {
      // Handle errors
      doc.setFontSize(16);
      doc.setTextColor("red");
      doc.text(result.error, 20, 40);
    } else {
      // Add result details
      doc.setFontSize(16);
      doc.setTextColor(0, 0, 0);
      doc.text(`Image 1 Dimensions: ${result["Image 1 Dimensions"]}`, 20, 40);
      doc.text(`Image 1 Sharpness: ${result["Image 1 Sharpness"]}`, 20, 50);
      doc.text(`Image 2 Dimensions: ${result["Image 2 Dimensions"]}`, 20, 60);
      doc.text(`Image 2 Sharpness: ${result["Image 2 Sharpness"]}`, 20, 70);
      doc.text(
        `Pixel Difference (%): ${result["Pixel Difference (%)"]}`,
        20,
        80
      );

      // Convert both images to Base64 format
      try {
        const image1Base64 = await getBase64FromUrl(image1Preview);
        const image2Base64 = await getBase64FromUrl(image2Preview);

        // Add images to the PDF
        doc.addImage(image1Base64, "JPEG", 20, 90, 80, 80); // Left image
        doc.addImage(image2Base64, "JPEG", 110, 90, 80, 80); // Right image

        // Add labels under the images
        doc.setFontSize(14);
        doc.text("Image 1", 45, 180); // Centered under the first image
        doc.text("Image 2", 135, 180); // Centered under the second image
      } catch (error) {
        console.error("Error converting images to Base64: ", error);
        doc.setTextColor("red");
        doc.text("Error adding images to PDF.", 20, 180);
      }
    }

    // Save the PDF with a filename
    doc.save("comparison_results.pdf");
    addNotification("PDF 'comparison_results' has been downloaded.");
  };

  const getBase64FromUrl = (url) => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = "Anonymous";
      img.src = url;
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, img.width, img.height);
        const dataURL = canvas.toDataURL("image/jpeg");
        resolve(dataURL);
      };
      img.onerror = (err) => reject(err);
    });
  };

  return (
    <>
      <Header />
      <div className={classes.Maincontainer}>
        <h1 className={classes.header}>Image Comparison</h1>
        <div className={classes.container}>
          <form className={classes.form} onSubmit={handleSubmit}>
            <div className={classes.inputWrapper}>
              <label className={classes.label1} htmlFor="image1">
                Upload Image 1:
              </label>
              <input
                type="file"
                id="image1"
                accept="image/*"
                className={classes.input1}
                onChange={(e) =>
                  handleImageUpload(e, setImage1, setImage1Preview)
                }
              />
              {image1Preview && (
                <img
                  src={image1Preview}
                  alt="First uploaded file preview"
                  className={classes.imagePreview}
                />
              )}
            </div>
            <div className={classes.inputWrapper}>
              <label className={classes.label2} htmlFor="image2">
                Upload Image 2:
              </label>
              <input
                type="file"
                id="image2"
                className={classes.input2}
                accept="image/*"
                onChange={(e) =>
                  handleImageUpload(e, setImage2, setImage2Preview)
                }
              />
              {image2Preview && (
                <img
                  src={image2Preview}
                  alt="Second uploaded file preview"
                  className={classes.imagePreview}
                />
              )}
            </div>
            <div className={classes.buttonContainer}>
              {!result && !loading && (
                <button
                  className={classes.button}
                  type="submit"
                  disabled={loading}
                >
                  {loading ? "Comparing..." : "Compare Images"}
                </button>
              )}
            </div>
          </form>

          {result && (
            <div className={classes.results}>
              {result.error ? (
                <p className={classes.error}>{result.error}</p>
              ) : (
                <>
                  <h2 className={classes.resultheading}>Comparison Results</h2>
                  <Typography className={classes.resulttext}>
                    <p>Image 1 Dimensions: {result["Image 1 Dimensions"]}</p>
                    <p>Image 1 Sharpness: {result["Image 1 Sharpness"]}</p>
                    <p>Image 2 Dimensions: {result["Image 2 Dimensions"]}</p>
                    <p>Image 2 Sharpness: {result["Image 2 Sharpness"]}</p>
                    <p>
                      Pixel Difference (%): {result["Pixel Difference (%)"]}
                    </p>
                  </Typography>
                  <button
                    className={classes.button}
                    onClick={handleDownloadPDF}
                  >
                    Download PDF Report
                  </button>
                  {showBackButton && (
                    <button
                      className={classes.backButton}
                      type="button"
                      onClick={handleBack}
                    >
                      Back
                    </button>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Comparison;
