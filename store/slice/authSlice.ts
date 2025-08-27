// store/exampleSlice.ts
import { createSlice } from "@reduxjs/toolkit";
import { stat } from "fs";

interface Auth {
  loginModal: boolean;
  signUpModal: boolean;
  isLoggedInValue: boolean;
  profileUpdate: boolean;
  editProfileModal: boolean;
}

const initialState: Auth = {
  loginModal: false,
  signUpModal: false,
  isLoggedInValue: false,
  profileUpdate: false,
  editProfileModal: false,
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
    setProfileUpdate: (state, action) => {
      state.profileUpdate = action.payload;
    },
    setEditProfileUpdate: (state, action) => {
      state.editProfileModal = action.payload;
    },
  },
});

export const {
  setLoginModal,
  setSignUpModal,
  setProfileUpdate,
  setEditProfileUpdate,
} = authSlice.actions;
export default authSlice.reducer;
