// redux/authSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
  // resetEmail: null,
  number: null,
  countryCode: null,
};

const profileSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      state.user = action.payload.user ||"pharmacy";
      state.token = action.payload.token;
      state.isAuthenticated = true;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
    },
    //  setResetEmail: (state, action) => {
    //   state.resetEmail = action.payload;
    // },
    // clearResetEmail: (state) => {
    //   state.resetEmail = null;
    // },

     setNumber: (state,action) => {
      state.number = action.payload;
      state.email=action.payload;
 
    },
    clearResetEmail: (state) => {
      state.number = null;
    },
  },
});

export const { loginSuccess, logout,setNumber } = profileSlice.actions;
export default profileSlice.reducer;
