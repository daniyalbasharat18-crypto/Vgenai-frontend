import React, { useState, useEffect } from "react";
import Header from "../../components/header";
import JSZip from "jszip";
import { saveAs } from "file-saver";
import { usePaymentInputs } from "react-payment-inputs";
import Footer from "../../components/footer";

const Shop = () => {
  const [imageFile, setImageFile] = useState(null);
  const [price, setPrice] = useState("");
  const [priceValid, setPriceValid] = useState(true);
  const [imageList, setImageList] = useState([]);
  const [purchasedItems, setPurchasedItems] = useState([]);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [paymentError, setPaymentError] = useState("");

  useEffect(() => {
    const savedImages = localStorage.getItem("imageList");
    if (savedImages) {
      setImageList(JSON.parse(savedImages));
    }
  }, []);

  useEffect(() => {
    if (imageList.length > 0) {
      localStorage.setItem("imageList", JSON.stringify(imageList));
    } else {
      localStorage.removeItem("imageList");
    }
  }, [imageList]);

  const handlePriceChange = (e) => {
    const newPrice = e.target.value;
    setPrice(newPrice);
    setPriceValid(/^\d*(\.\d{0,2})?$/.test(newPrice)); // Allow up to 2 decimal places
  };

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    setImageFile(file);
  };

  const convertImageToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleImageUpload = async () => {
    if (imageFile && priceValid && price) {
      try {
        const base64Image = await convertImageToBase64(imageFile);
        setImageList([
          ...imageList,
          { url: base64Image, price: parseFloat(price) },
        ]);
        setPrice("");
        setImageFile(null);
      } catch (error) {
        console.error("Error uploading image:", error);
      }
    }
  };

  const handleDelete = (index) => {
    setImageList(imageList.filter((_, i) => i !== index));
  };

  const handleAddToCart = (index) => {
    setPurchasedItems([...purchasedItems, imageList[index]]);
  };

  const handleRemoveFromCart = (index) => {
    setPurchasedItems(purchasedItems.filter((_, i) => i !== index));
  };

  const calculateTotal = () => {
    return purchasedItems
      .reduce((total, item) => total + item.price, 0)
      .toFixed(2);
  };

  const handlePurchase = () => {
    setIsPaymentModalOpen(true);
  };
  const handlegoback = () => {
    setIsPaymentModalOpen(false);
  };

  const handleCompletePayment = async () => {
    if (
      !meta.erroredInputs.cardNumber &&
      !meta.erroredInputs.expiryDate &&
      !meta.erroredInputs.cvc
    ) {
      setPaymentError("");
      setTimeout(async () => {
        const zip = new JSZip();
        const imgFolder = zip.folder("images");

        purchasedItems.forEach((item, index) => {
          const imgData = item.url.split(",")[1];
          imgFolder.file(`image_${index + 1}.png`, imgData, { base64: true });
        });

        const content = await zip.generateAsync({ type: "blob" });
        saveAs(content, "images.zip");
        setPurchasedItems([]);
        setIsPaymentModalOpen(false);
        alert("Payment successful! Images downloaded.");
      }, 2000);
    } else {
      setPaymentError("Please provide valid payment details.");
    }
  };

  const handleRemoveAllFromCart = () => {
    setPurchasedItems([]);
  };

  const { getCardNumberProps, getExpiryDateProps, getCVCProps, meta } =
    usePaymentInputs();

  const styles = {
    container: {
      minHeight: "72vh",
      textAlign: "center",
      marginTop: "40px",
      padding: "0 20px",
      fontFamily: "'Roboto', sans-serif",
    },
    title: {
      color: "#61dafb",
      marginBottom: "30px",
      fontSize: "36px",
      fontWeight: "bold",
      lineHeight: "1.2",
    },
    uploadSection: {
      marginBottom: "30px",
      display: "flex",
      justifyContent: "center",
      gap: "15px",
      flexDirection: "column",
      alignItems: "center",
    },
    inputFile: {
      padding: "12px",
      fontSize: "16px",
      border: "1px solid #ced4da",
      borderRadius: "8px",
      backgroundColor: "#f9f9f9",
      cursor: "pointer",
      transition: "border-color 0.3s ease",
      marginBottom: "10px",
    },
    inputPrice: {
      padding: "12px",
      fontSize: "16px",
      border: `1px solid ${priceValid ? "#ced4da" : "#dc3545"}`,
      borderRadius: "8px",
      backgroundColor: "#f9f9f9",
      transition: "border-color 0.3s ease",
      width: "100%",
      maxWidth: "250px",
      marginBottom: "10px",
    },

    button: {
      padding: "12px 24px",
      backgroundColor: "#007bff",
      color: "white",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
      transition: "background-color 0.3s ease, transform 0.3s ease",
      opacity: !imageFile || !priceValid || !price ? 0.5 : 1,
      transform:
        !imageFile || !priceValid || !price ? "scale(1)" : "scale(1.05)",
    },
    buttonDisabled: {
      backgroundColor: "#ccc",
      cursor: "not-allowed",
    },

    modalContent: {
      backgroundColor: "#fff",
      padding: "20px",
      borderRadius: "10px",
      width: "400px",
    },
    errorText: {
      color: "red",
    },
  };

  return (
    <>
      <Header />
      <div style={styles.container}>
        <h2 style={styles.title}>Upload Your Images & Set Price</h2>
        <div style={styles.uploadSection}>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageSelect}
            style={styles.inputFile}
          />
          <input
            type="text"
            placeholder="Set Price"
            value={price}
            onChange={handlePriceChange}
            style={{
              ...styles.inputPrice,
            }}
          />
          {!priceValid && (
            <p style={{ color: "#dc3545", marginTop: "10px" }}>
              Please enter a valid price.
            </p>
          )}
          <button
            style={{
              ...styles.button,
              ...(imageFile && price && priceValid
                ? {}
                : styles.buttonDisabled),
            }}
            onClick={handleImageUpload}
            disabled={!imageFile || !price || !priceValid}
            onMouseEnter={(e) => (e.target.style.backgroundColor = "#0056b3")}
            onMouseLeave={(e) => (e.target.style.backgroundColor = "#007bff")}
          >
            Upload
          </button>
        </div>

        {/* Display Image List */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "30px",
          }}
        >
          {imageList.map((image, index) => (
            <div
              key={index}
              style={{
                position: "relative",
                width: "280px",
                border: "1px solid #ddd",
                borderRadius: "12px",
                boxShadow: "0 6px 12px rgba(0, 0, 0, 0.1)",
                overflow: "hidden",
                transition: "transform 0.3s ease",
              }}
            >
              <img
                src={image.url}
                alt="Uploaded"
                style={{
                  width: "100%",
                  height: "200px",
                  objectFit: "cover",
                  borderRadius: "12px 12px 0 0",
                }}
              />
              <span
                style={{
                  position: "absolute",
                  bottom: "10px",
                  left: "10px",
                  backgroundColor: "rgba(0, 0, 0, 0.6)",
                  color: "white",
                  padding: "6px 12px",
                  borderRadius: "6px",
                  fontSize: "18px",
                  fontWeight: "bold",
                }}
              >
                ${image.price.toFixed(2)}
              </span>
              <div
                style={{
                  position: "absolute",
                  top: "10px",
                  right: "10px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                <button
                  onClick={() => handleAddToCart(index)}
                  style={{
                    backgroundColor: "#28a745",
                    color: "white",
                    border: "none",
                    padding: "8px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    transition: "background-color 0.3s ease",
                  }}
                  onMouseEnter={(e) =>
                    (e.target.style.backgroundColor = "#218838")
                  }
                  onMouseLeave={(e) =>
                    (e.target.style.backgroundColor = "#28a745")
                  }
                >
                  Add to Cart
                </button>
                <button
                  onClick={() => handleDelete(index)}
                  style={{
                    backgroundColor: "#dc3545",
                    color: "white",
                    border: "none",
                    padding: "8px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    transition: "background-color 0.3s ease",
                  }}
                  onMouseEnter={(e) =>
                    (e.target.style.backgroundColor = "#c82333")
                  }
                  onMouseLeave={(e) =>
                    (e.target.style.backgroundColor = "#dc3545")
                  }
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Cart */}
        {purchasedItems.length > 0 && (
          <div style={{ marginTop: "40px" }}>
            <h3
              style={{
                color: "#007bff",
                fontSize: "28px",
                fontFamily: "'Roboto', sans-serif",
                fontWeight: "bold",
              }}
            >
              Your Cart
            </h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
                gap: "20px",
                justifyContent: "center",
              }}
            >
              {purchasedItems.map((item, index) => (
                <div
                  key={index}
                  style={{
                    minWidth: "220px",
                    border: "1px solid #ddd",
                    borderRadius: "12px",
                    boxShadow: "0 6px 12px rgba(0, 0, 0, 0.1)",
                    backgroundColor: "#fff",
                    padding: "10px",
                    textAlign: "center",
                    transition: "transform 0.3s ease",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.transform = "scale(1.05)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.transform = "scale(1)")
                  }
                >
                  <img
                    src={item.url}
                    alt={`Purchased ${index}`}
                    style={{
                      width: "200px",
                      height: "130px",
                      objectFit: "cover",
                      borderRadius: "8px",
                      marginBottom: "10px",
                    }}
                  />
                  <p style={{ margin: "10px 0", fontWeight: "bold" }}>
                    Price: ${item.price.toFixed(2)}
                  </p>
                  <button
                    onClick={() => handleRemoveFromCart(index)}
                    style={{
                      padding: "8px 16px",
                      backgroundColor: "#dc3545",
                      color: "white",
                      border: "none",
                      borderRadius: "8px",
                      cursor: "pointer",
                      transition: "background-color 0.3s ease",
                    }}
                    onMouseEnter={(e) =>
                      (e.target.style.backgroundColor = "#c82333")
                    }
                    onMouseLeave={(e) =>
                      (e.target.style.backgroundColor = "#dc3545")
                    }
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
            <h4
              style={{
                color: "#007bff",
                fontSize: "28px",
                fontFamily: "'Roboto', sans-serif",
                fontWeight: "bold",
              }}
            >
              Total:{" "}
              <span
                style={{
                  color: "#ffff",
                }}
              >
                ${calculateTotal()}
              </span>
            </h4>
            <button
              onClick={handlePurchase}
              style={{
                padding: "12px 24px",
                backgroundColor: "#007bff",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                marginRight: "1rem",
              }}
            >
              Proceed to Payment
            </button>
            <button
              onClick={handleRemoveAllFromCart}
              style={{
                padding: "12px 24px",
                backgroundColor: "#007bff",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              Remove All
            </button>
          </div>
        )}

        {/* Payment Modal */}
        {isPaymentModalOpen && (
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              backdropFilter: "blur(2px)" /* Adds a blur effect */,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              zIndex: 1000,
            }}
          >
            <div
              style={{
                background: "rgba(255, 255, 255, 0.6)", // Semi-transparent white
                padding: "20px",
                borderRadius: "10px",
                width: "400px",
                backdropFilter: "blur(15px)", // Adds a blur effect to the background
                boxShadow: "0 4px 6px rgba(0, 0, 0, 0.2)", // O
              }}
            >
              <h3
                style={{
                  marginBottom: "20px",
                  color: "#007bff",
                  fontSize: "24px",
                  fontWeight: "bold",
                }}
              >
                Enter Payment Details:
              </h3>
              <div style={{ marginBottom: "10px" }}>
                <label style={{ color: "#007bff", fontWeight: "bold" }}>
                  Card Number:
                </label>
                <input {...getCardNumberProps()} style={{ width: "100%" }} />
              </div>
              <div style={{ marginBottom: "10px" }}>
                <label style={{ color: "#007bff", fontWeight: "bold" }}>
                  Expiry Date:
                </label>
                <input {...getExpiryDateProps()} style={{ width: "100%" }} />
              </div>
              <div style={{ marginBottom: "20px" }}>
                <label style={{ color: "#007bff", fontWeight: "bold" }}>
                  CVC:
                </label>
                <input {...getCVCProps()} style={{ width: "100%" }} />
              </div>
              {paymentError && <p style={{ color: "red" }}>{paymentError}</p>}
              <button
                onClick={handleCompletePayment}
                style={{
                  padding: "12px 24px",
                  backgroundColor: "#007bff",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  marginRight: "1rem",
                }}
              >
                Complete Payment
              </button>
              <button
                onClick={handlegoback}
                style={{
                  padding: "12px 24px",
                  backgroundColor: "#007bff",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  marginRight: "1rem",
                }}
              >
                Back to Cart
              </button>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default Shop;
