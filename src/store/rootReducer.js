import { combineReducers } from "@reduxjs/toolkit";
import authSlicer from "../redux/auth/auth.slicer";
import imageSlicer from "../redux/imageGenrator/imageGenrator.slicer";

const rootReducer = combineReducers({
  auth: authSlicer,
  image: imageSlicer,
});

export default rootReducer;
