import { createSlice } from "@reduxjs/toolkit";

export const userSlice = createSlice({
  name: "user",
  initialState: {
    token: null,
    currentUser: null,
  },
  reducers: {
    authenticate: (state, action) => {
      state.token = action.payload.token;
      state.currentUser = action.payload.user;
    },
    logout: (state) => {
      state.token = null;
      state.currentUser = null;
    },
  },
});

export const { authenticate, logout } = userSlice.actions;

export default userSlice.reducer;
