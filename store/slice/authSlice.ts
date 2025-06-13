// store/exampleSlice.ts
import { createSlice } from "@reduxjs/toolkit";
import { stat } from "fs";

interface Auth {
  loginModal: boolean;
  signUpModal: boolean;
  isLoggedInValue: boolean;
}

const initialState: Auth = {
  loginModal: false,
  signUpModal: false,
  isLoggedInValue: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setLoginModal: (state, action) => {
      state.loginModal = action.payload;
      state.isLoggedInValue = true;
      state.signUpModal = false;
    },
    setSignUpModal: (state, action) => {
      state.signUpModal = action.payload;
      state.isLoggedInValue = true;
      state.loginModal = false;
    },
  },
});

export const {
  setLoginModal,
  setSignUpModal,
} = authSlice.actions;
export default authSlice.reducer;
