import React from "react";
import { Box } from "@mui/material";
import { useDispatch } from "react-redux";
import { useFormik } from "formik";
import InputBase from "../../components/form/inputBase";
import Button from "../../components/button";
import { changePassword } from "../../redux/auth/auth.action";
import styles from "./style"; // Import styles here
import Header from "../../components/header";
import Footer from "../../components/footer";

const ChangePassword = () => {
  const dispatch = useDispatch();
  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      email: "",
      oldpassword: "",
      newpassword: "",
      confirmpassword: "",
    },
    validate: (values) => {},
    onSubmit: (values, { resetForm }) => {
      // Dispatch password change action
      dispatch(changePassword(values));
      // Optionally, reset form after submission
      resetForm();
      // Check if password is updated and alert message accordingly
      if (values.newpassword !== "" && values.confirmpassword !== "") {
        alert("Password updated!");
      } else {
        alert(
          "Please enter new password,confirm password and old password correctly"
        );
      }
    },
  });

  return (
    <>
      <Header />
      <Box style={styles.changePasswordContainer}>
        <form onSubmit={formik.handleSubmit}>
          <h2 style={styles.changePasswordTitle}>Change Password</h2>
          <div style={styles.formInput}>
            <label style={styles.label} htmlFor="email">
              Email
            </label>
            <InputBase id="email" name="email" onChange={formik.handleChange} />
          </div>
          <div style={styles.formInput}>
            <label style={styles.label} htmlFor="oldpassword">
              Old Password
            </label>
            <InputBase
              id="oldpassword"
              name="oldpassword"
              type="password"
              onChange={formik.handleChange}
            />
          </div>
          <div style={styles.formInput}>
            <label style={styles.label} htmlFor="newpassword">
              New Password
            </label>
            <InputBase
              id="newpassword"
              name="newpassword"
              type="password"
              onChange={formik.handleChange}
            />
          </div>
          <div style={styles.formInput}>
            <label style={styles.label} htmlFor="confirmpassword">
              Confirm Password
            </label>
            <InputBase
              id="confirmpassword"
              name="confirmpassword"
              type="password"
              onChange={formik.handleChange}
            />
          </div>
          <Button variant="contained" type="submit">
            Confirm
          </Button>
        </form>
      </Box>
      <Footer />
    </>
  );
};
export default ChangePassword;
