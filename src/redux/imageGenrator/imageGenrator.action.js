import { createAsyncThunk } from "@reduxjs/toolkit";
import { imageGenerateApi } from "./api";

export const imageGenerate = createAsyncThunk(
  "imageGenerate/emoji",
  async (payload) => {
    try {
      const res = await imageGenerateApi(payload);
      return res.data;
    } catch (error) {
      throw error;
    }
  }
);
