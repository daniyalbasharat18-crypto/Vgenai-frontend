import { createSlice } from "@reduxjs/toolkit";
import {
  changePassword,
  checkSession,
  forgotPassword,
  googleSignIn,
  login,
  otpVerify,
  userRegister,
} from "./auth.action";

const initialState = {
  isAuthenticated: false,
  isAuthenticationLoading: false,
  isAuthenticationFailed: false,
  user: {},
  token: null, // Added to store the token
  // Check Session
  isCheckSession: false,
  isCheckSessionLoading: false,
  isCheckSessionFailed: false,
  // Verify
  isVerify: false,
  isVerifyLoading: false,
  isVerifyFailed: false,
  // User Register
  isUserRegister: false,
  isUserRegisterFailed: false,
  isUserRegisterLoading: false,
  success: {},
  error: {},
  // Forgot Password
  isForgotPassword: false,
  isForgotPasswordLoading: false,
  isForgotPasswordFailed: false,
  // Change Password
  isChangePasswordLoading: false,
  isChangePassword: false,
  isChangePasswordFailed: false,
};

const auth = createSlice({
  name: "auth",
  initialState,
  reducers: {
    resetAuth: (state) => {
      state.isAuthenticated = false;
      state.isAuthenticationLoading = false;
      state.isAuthenticationFailed = false;
      state.user = {};
      state.token = null; // Clear the token on reset
      localStorage.removeItem("vgenai");
      state.isCheckSession = false;
      state.isVerify = false;
      state.isUserRegister = false;
      state.isForgotPassword = false;
      state.isChangePassword = false;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(login.pending, (state) => {
      state.isAuthenticationLoading = true;
    });
    builder.addCase(login.fulfilled, (state, action) => {
      state.isAuthenticationLoading = false;
      state.isAuthenticated = true;
      state.user = action.payload;
    });
    builder.addCase(login.rejected, (state) => {
      state.isAuthenticationLoading = false;
      state.isAuthenticationFailed = true;
    });

    builder.addCase(checkSession.pending, (state) => {
      state.isCheckSessionLoading = true;
    });
    builder.addCase(checkSession.fulfilled, (state, action) => {
      state.isCheckSessionLoading = false;
      state.isCheckSession = true;
      state.user = action.payload;
      state.isAuthenticated = true;
      state.isVerify = true;
    });
    builder.addCase(checkSession.rejected, (state) => {
      state.isCheckSessionLoading = false;
      state.isCheckSessionFailed = true;
    });

    builder.addCase(otpVerify.pending, (state) => {
      state.isVerifyLoading = true;
    });
    builder.addCase(otpVerify.fulfilled, (state, action) => {
      state.isVerifyLoading = false;
      state.isVerify = true;
      state.user = action.payload;
      if (state.isVerify) {
        localStorage.setItem("vgenai", state.user?.token);
      }
      state.isAuthenticated = true;
    });
    builder.addCase(otpVerify.rejected, (state) => {
      state.isVerifyLoading = false;
      state.isVerifyFailed = true;
    });

    builder.addCase(userRegister.pending, (state) => {
      state.isUserRegisterLoading = true;
    });
    builder.addCase(userRegister.fulfilled, (state, action) => {
      state.isUserRegisterLoading = false;
      state.isUserRegister = true;
      state.success = action.payload.message;
    });
    builder.addCase(userRegister.rejected, (state) => {
      state.isUserRegisterLoading = false;
      state.isUserRegister = false;
      state.isUserRegisterFailed = true;
    });

    builder.addCase(forgotPassword.pending, (state) => {
      state.isForgotPasswordLoading = true;
    });
    builder.addCase(forgotPassword.fulfilled, (state, action) => {
      state.isForgotPasswordLoading = false;
      state.isForgotPassword = true;
      state.success = action.payload.message;
    });
    builder.addCase(forgotPassword.rejected, (state) => {
      state.isForgotPasswordLoading = false;
      state.isForgotPassword = false;
      state.isForgotPasswordFailed = true;
    });

    builder.addCase(changePassword.pending, (state) => {
      state.isChangePasswordLoading = true;
    });
    builder.addCase(changePassword.fulfilled, (state, action) => {
      state.isChangePasswordLoading = false;
      state.isChangePassword = true;
      state.success = action.payload.message;
    });
    builder.addCase(changePassword.rejected, (state) => {
      state.isChangePasswordLoading = false;
      state.isChangePassword = false;
      state.isChangePasswordFailed = true;
    });

    builder.addCase(googleSignIn.pending, (state) => {
      state.isAuthenticationLoading = true;
    });
    builder.addCase(googleSignIn.fulfilled, (state, action) => {
      state.isAuthenticationLoading = false;
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.token = action.payload.token; // Store the token
      localStorage.setItem("vgenai", action.payload.token); // Store the token in local storage
    });
    builder.addCase(googleSignIn.rejected, (state) => {
      state.isAuthenticationLoading = false;
      state.isAuthenticationFailed = true;
    });
  },
});

export default auth.reducer;
export const { resetAuth } = auth.actions;
