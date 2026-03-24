import axios from "axios";

// User Login
export const loginApi = async (payload) => {
  try {
    const res = await axios
      .create({ baseURL: "http://localhost:8000/api/" })
      .post("signIn", payload);
    return res;
  } catch (error) {
    throw error;
  }
};

// User Registration
export const registerApi = async (payload) => {
  try {
    const res = await axios
      .create({ baseURL: "http://localhost:8000/api/" })
      .post("signUp", payload);
    return res;
  } catch (error) {
    throw error;
  }
};

// Check Session
export const checkSessionApi = async (payload) => {
  try {
    const res = await axios
      .create({
        baseURL: "http://localhost:8000/api/",
        headers: {
          Authorization: `Bearer ${payload}`, // Assuming the token is in the payload
        },
      })
      .get("session");
    return res;
  } catch (error) {
    throw error;
  }
};

// OTP Verification
export const optApi = async (payload) => {
  try {
    const res = await axios
      .create({ baseURL: "http://localhost:8000/api/" })
      .post("signInverify", payload);
    return res;
  } catch (error) {
    throw error;
  }
};

// Forgot Password
export const forgotPaswordApi = async (payload) => {
  try {
    const res = await axios
      .create({ baseURL: "http://localhost:8000/api/" })
      .post("forgetPassword", payload);
    return res;
  } catch (error) {
    throw error;
  }
};

// Change Password
export const changePasswordApi = async (payload) => {
  try {
    const res = await axios
      .create({ baseURL: "http://localhost:8000/api/" })
      .post("changePassword", payload);
    return res;
  } catch (error) {
    throw error;
  }
};

// Google Sign-In
// Google Sign-In
export const googleSignInApi = async (payload) => {
  try {
    const res = await axios
      .create({ baseURL: "http://localhost:8000/api/" })
      .post("googlesignIn", payload); // Change this to POST if necessary
    return res;
  } catch (error) {
    throw error;
  }
};
