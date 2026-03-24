import React, { useState } from "react";
import FormBase from "../../components/form/formBase";
import { Box } from "@mui/material";
import { useFormik } from "formik";
import { userRegister } from "../../redux/auth/auth.action";
import { useDispatch } from "react-redux";
import * as Yup from "yup";
const Signup = ({ history }) => {
  const dispatch = useDispatch();
  const [errorMessage] = useState("");
  const [successMessage] = useState("");

  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
    },
    validationSchema: Yup.object({
      firstName: Yup.string().required("First name is required"),
      lastName: Yup.string().required("Last name is required"),
      email: Yup.string()
        .email("Invalid email address")
        .required("Email is required")
        .test("email-format", "Email must end with '.com'", (value) =>
          value.endsWith(".com")
        ),
      password: Yup.string()
        .min(8, "Password must be at least 8 characters")
        .required("Password is required"),
    }),
    onSubmit: async (values, { resetForm, setSubmitting }) => {
      try {
        console.log("Submitting form with values:", values);

        const response = await dispatch(userRegister(values));
        console.log("Response:", response);
        if (response && response.payload.success) {
          resetForm();
          alert("User has been signed up successfully!");
        } else if (response && response.payload.message) {
          alert(response.payload.message);
        } else {
          alert("An unexpected error occurred. Please try again later.");
        }
      } catch (error) {
        console.error("Error:", error);

        alert("User Already Exist.");
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <>
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Box
          sx={{
            width: "30%",
            textAlign: "center",
            marginTop: "10px",
          }}
        >
          {errorMessage && <p>{errorMessage}</p>}
          {successMessage && <p>{successMessage}</p>}
          <FormBase
            title="Register"
            buttonText="Register"
            LinkDesc="Already a member?"
            linkText="Login"
            linkTo="/"
            handleSubmit={formik.handleSubmit}
            inputFields={[
              {
                id: "firstName",
                name: "firstName",
                type: "text",
                label: "First Name",
                error:
                  formik.touched.firstName && Boolean(formik.errors.firstName),
                helperText: formik.touched.firstName && formik.errors.firstName,
                value: formik.values.firstName,
                onChange: formik.handleChange,
                onBlur: formik.handleBlur,
              },
              {
                id: "lastName",
                name: "lastName",
                type: "text",
                label: "Last Name",
                error:
                  formik.touched.lastName && Boolean(formik.errors.lastName),
                helperText: formik.touched.lastName && formik.errors.lastName,
                value: formik.values.lastName,
                onChange: formik.handleChange,
                onBlur: formik.handleBlur,
              },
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
        </Box>
      </div>
    </>
  );
};

export default Signup;
