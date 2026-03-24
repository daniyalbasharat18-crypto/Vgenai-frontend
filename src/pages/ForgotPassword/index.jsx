import { Box } from "@mui/material";
import { useFormik } from "formik";
import { useDispatch } from "react-redux";
import { forgotPassword } from "../../redux/auth/auth.action";
import InputBase from "../../components/form/inputBase";
import Button from "../../components/button";

const ForgetPassword = () => {
  const dispatch = useDispatch();
  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      email: "",
      newpassword: "",
    },
    onSubmit: async (values) => {
      try {
        const response = await dispatch(forgotPassword(values));
        if (response.payload.success) {
          alert("Password has been changed successfully!");
        } else {
          alert("Password has been changed successfully!");
        }
      } catch (error) {
        alert("Incorrect Email.");
      }
    },
  });
  return (
    <Box>
      <form
        onSubmit={formik.handleSubmit}
        style={{
          position: "relative",
          maxWidth: "500px",
          margin: "0 auto",
          padding: "2rem",
          top: "10pc",
          backgroundColor: "#f5f5f5",
          borderRadius: "8px",
        }}
      >
        <p
          style={{
            font: "15px",
            marginBottom: "2px",
            textAlign: "center",
            textDecoration: "bold",
            fontWeight: "600",
          }}
        >
          FORGOT PASSWORD
        </p>
        <InputBase
          name="email"
          placeholder="Email Address"
          sx={{ color: "white !important" }}
          onChange={formik.handleChange}
          style={{
            width: "100%",
            marginBottom: "15px",
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "5px",
          }}
        />
        <InputBase
          name="newpassword"
          placeholder="New Password"
          type="password"
          onChange={formik.handleChange}
          style={{
            width: "100%",
            marginBottom: "15px",
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "5px",
          }}
        />
        <Button
          type="submit"
          variant="contained"
          style={{
            width: "100%",
            padding: "10px",
            backgroundColor: "#007bff",
            border: "none",
            borderRadius: "5px",
            color: "#fff",
            cursor: "pointer",
            transition: "background-color 0.3s ease",
          }}
        >
          Submit
        </Button>
      </form>
    </Box>
  );
};
export default ForgetPassword;
