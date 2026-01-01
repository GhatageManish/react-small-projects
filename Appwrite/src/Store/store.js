import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../Store/authSlice";   // adjust path ✅

const store = configureStore({
  reducer: {
    auth: authReducer,   // ✅ auth slice
  },
});

export default store;
