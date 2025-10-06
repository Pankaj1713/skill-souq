import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { UserProfile } from "../../types/common.types";

interface ProfileState {
  profile: UserProfile | null;
  loading: boolean;
  error: string | null;
}

const initialState: ProfileState = {
  profile: null,
  loading: false,
  error: null,
};

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    setProfileLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setProfile: (state, action: PayloadAction<UserProfile>) => {
      state.profile = action.payload;
      state.loading = false;
      state.error = null;
    },
    setProfileError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.loading = false;
    },
    updateProfile: (state, action: PayloadAction<Partial<UserProfile>>) => {
      if (state.profile) {
        state.profile = { ...state.profile, ...action.payload };
      }
    },
    updateWalletBalance: (state, action: PayloadAction<number>) => {
      if (state.profile) {
        state.profile.wallet = action.payload;
      }
    },
    updateEarnedCoins: (state, action: PayloadAction<number>) => {
      if (state.profile) {
        state.profile.earnedCoins = action.payload;
      }
    },
    updateBalance: (state, action: PayloadAction<number>) => {
      if (state.profile) {
        state.profile.balance = action.payload;
      }
    },
    clearProfile: (state) => {
      state.profile = null;
      state.loading = false;
      state.error = null;
    },
  },
});

export const {
  setProfileLoading,
  setProfile,
  setProfileError,
  updateProfile,
  updateWalletBalance,
  updateEarnedCoins,
  updateBalance,
  clearProfile,
} = profileSlice.actions;

export default profileSlice.reducer;
