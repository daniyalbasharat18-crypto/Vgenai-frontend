import { createSlice } from "@reduxjs/toolkit";
import { imageGenerate } from "./imageGenrator.action";

const initialState = {
  isImageGenerated: false,
  isImageGeneratedLoading: false,
  isImageGeneratedFalse: false,
  result: {},
};

const imageSlicer = createSlice({
  name: "imageGenerate",
  initialState: initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(imageGenerate.pending, (state) => {
      state.isImageGeneratedLoading = true;
    });
    builder.addCase(imageGenerate.fulfilled, (state, action) => {
      state.isImageGeneratedLoading = false;
      state.isImageGenerated = true;
      state.result = action.payload;
    });
    builder.addCase(imageGenerate.rejected, (state) => {
      state.isImageGeneratedLoading = false;
      state.isImageGenerated = false;
      state.isImageGeneratedFalse = true;
    });
  },
});
export default imageSlicer.reducer;
