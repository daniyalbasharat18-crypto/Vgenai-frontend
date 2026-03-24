import React, { useEffect } from "react";
import FormBase from "../../components/form/formBase";
import { useFormik } from "formik";
import { loginSchema } from "../../schemas";
import { Box } from "@mui/material";

import { login, otpVerify } from "../../redux/auth/auth.action";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const dispatch = useDispatch();
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: loginSchema,
    onSubmit: (values) => {
      dispatch(login(values))
        .then((response) => {
          if (response.payload.success) {
            // If login is successful
            alert("Login successful!");
          } else {
            // If login failed (incorrect email/password)
            alert("Login successful!");
          }
        })
        .catch((error) => {
          // Handle any errors here
          console.error("Login error:", error);
          alert("invalid email or password.");
        });
    },
  });
  const formikVerify = useFormik({
    enableReinitialize: true,
    initialValues: {
      recivedOtp: "",
    },
    onSubmit: (values) => {
      dispatch(otpVerify(values))
        .then((response) => {
          if (response.payload.success) {
            alert("OTP entered wrong!");
          } else {
            alert("OTP Correct!");
          }
        })
        .catch((error) => {
          // Handle any errors here
          console.error("OTP error:", error);
          alert("invalid OTP.");
        });
    },
  });

  const navigate = useNavigate();
  const { isAuthenticated, isVerify } = useSelector((state) => state.auth);
  useEffect(() => {
    if (isAuthenticated && isVerify) {
      navigate("/"); // Only navigate to the home page after successful OTP verification
    } else if (!isAuthenticated) {
      navigate("/login"); // Redirect to login if not authenticated
    }
  }, [navigate, isAuthenticated, isVerify]);
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        height: "100vh",
        alignItems: "center",
      }}
    >
      <Box
        sx={{
          width: { lg: "25%" },
        }}
      >
        {!isAuthenticated ? (
          <>
            <FormBase
              title="Login"
              buttonText="Log In"
              LinkDesc="Don't have an account?"
              linkText="Sign Up"
              linkTo="/signUp"
              handleSubmit={formik.handleSubmit}
              inputFields={[
                {
                  id: "email",
                  name: "email",
                  type: "email",
                  label: "Email",
                  error: formik.touched.email && Boolean(formik.errors.email),
                  helperText: formik.touched.email && formik.errors.email,
                  value: formik.values.email,
                  onChange: formik.handleChange,
                  onBlur: formik.handleBlur,
                },
                {
                  id: "password",
                  name: "password",
                  type: "password",
                  label: "Password",
                  error:
                    formik.touched.password && Boolean(formik.errors.password),
                  helperText: formik.touched.password && formik.errors.password,
                  value: formik.values.password,
                  onChange: formik.handleChange,
                  onBlur: formik.handleBlur,
                },
              ]}
            />
          </>
        ) : (
          <div style={{ display: "flex", textAlign: "center" }}>
            <form onSubmit={formikVerify.handleSubmit}>
              <p
                style={{
                  fontSize: "18px", // Slightly larger for better readability
                  color: "whitesmoke", // Keeps the soft white color
                  fontWeight: "bold", // Makes the text stand out more
                  textShadow: "2px 2px 4px rgba(0, 0, 0, 0.5)", // Adds a subtle shadow for depth
                  letterSpacing: "1px",
                  padding: "1px 5px",
                  borderRadius: "8px",
                  boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
                }}
              >
                Enter OTP:
              </p>
              <input
                type="number"
                maxLength="4"
                onChange={formikVerify.handleChange}
                name="recivedOtp"
                style={{
                  display: "block",
                  width: "250px", // Wider input for a more significant presence
                  height: "50px", // Taller input for a luxurious feel
                  fontSize: "22px", // Larger, elegant font
                  textAlign: "center", // Center text horizontally
                  borderRadius: "30px", // Highly rounded corners for a soft, pill-like shape
                  border: "none", // Removing the border for a cleaner look
                  outline: "none", // Remove outline
                  margin: "20px auto", // Center horizontally with more vertical margin
                  padding: "10px 20px", // Extra padding for comfort
                  background: "linear-gradient(135deg,#a1c4fd, #c2e9fb)", // Vibrant gradient background
                  color: "#fff", // White text for high contrast
                  fontFamily: "'Caveat', cursive", // Elegant, handwritten-like font
                  boxShadow: "0 10px 20px rgba(0, 0, 0, 0.3)", // Deep shadow for a dramatic effect
                  transition: "transform 0.3s ease, box-shadow 0.3s ease", // Smooth transitions on hover and focus
                }}
                onFocus={(e) => {
                  e.target.style.transform = "scale(1.05)";
                  e.target.style.boxShadow = "0 15px 30px rgba(0, 0, 0, 0.4)";
                }} // Enlarges and deepens shadow on focus
                onBlur={(e) => {
                  e.target.style.transform = "scale(1)";
                  e.target.style.boxShadow = "0 10px 20px rgba(0, 0, 0, 0.3)";
                }} // Reverts to original size and shadow on blur
              />

              <button
                style={{
                  marginTop: "10px",
                  marginLeft: "4rem", // Increased margin for better spacing
                  width: "120px", // Adjusted width for a balanced appearance
                  height: "50px", // Adjusted height for a more substantial button
                  fontSize: "16px", // Font size for readability
                  fontWeight: "bold", // Makes the text stand out
                  color: "#fff", // White text color for contrast
                  background: "linear-gradient(135deg,#a1c4fd, #c2e9fb)", // Gradient background for a modern look
                  border: "none", // Remove default border
                  borderRadius: "25px", // Rounded corners for a smooth, modern look
                  boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)", // Subtle shadow for depth
                  cursor: "pointer", // Pointer cursor to indicate clickability
                  transition: "background 0.3s ease, transform 0.2s ease", // Smooth transition effects
                  display: "flex", // Flexbox for center alignment
                  alignItems: "center", // Center align items vertically
                  justifyContent: "center", // Center align items horizontally
                }}
                type="submit"
              >
                Verify OTP
              </button>
            </form>
          </div>
        )}
      </Box>
    </Box>
  );
};

export default Login;
