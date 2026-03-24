import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  changePasswordApi,
  checkSessionApi,
  forgotPaswordApi,
  googleSignInApi,
  loginApi,
  optApi,
  registerApi,
} from "./api";

// User Login
export const login = createAsyncThunk("auth/login", async (payload) => {
  try {
    const res = await loginApi(payload);
    return res.data;
  } catch (error) {
    throw error;
  }
});

// User Registration
export const userRegister = createAsyncThunk(
  "auth/register",
  async (payload) => {
    try {
      const res = await registerApi(payload);
      return res.data;
    } catch (error) {
      throw error;
    }
  }
);

// Check Session
export const checkSession = createAsyncThunk(
  "auth/checkSession",
  async (payload) => {
    let token = localStorage.getItem("vgenai");
    try {
      const res = await checkSessionApi(token);
      return res.data;
    } catch (error) {
      throw error;
    }
  }
);

// OTP Verification
export const otpVerify = createAsyncThunk("auth/verify", async (payload) => {
  try {
    const res = await optApi(payload);
    return res.data;
  } catch (error) {
    throw error;
  }
});

// Forgot Password
export const forgotPassword = createAsyncThunk(
  "auth/forgot",
  async (payload) => {
    try {
      const res = await forgotPaswordApi(payload);
      return res.data;
    } catch (error) {
      throw error;
    }
  }
);

// Change Password
export const changePassword = createAsyncThunk(
  "auth/change",
  async (payload) => {
    try {
      const res = await changePasswordApi(payload);
      return res.data;
    } catch (error) {
      throw error;
    }
  }
);

// Google Sign-In
export const googleSignIn = createAsyncThunk(
  "auth/googleSignIn",
  async (payload) => {
    try {
      const res = await googleSignInApi(payload);
      return res;
    } catch (error) {
      throw error;
    }
  }
);
