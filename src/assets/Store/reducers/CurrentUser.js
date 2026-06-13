// created at 03-01-2024
import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "CURRENT_USER",
  initialState: {
    currentUser: {},
    customerPercentages: {},
    profileUpdated: false,
  },
  reducers: {
    setCurrentUser: (state, action) => {
      state.currentUser = action.payload;
    },
    customerPercentagesAction: (state, action) => {
      state.customerPercentages = action.payload;
    },
    customerProfileUpdated: (state, action) => {
      state.profileUpdated = !state.profileUpdated;
    },
  },
});

export const {
  setCurrentUser,
  customerPercentagesAction,
  customerProfileUpdated,
} = userSlice.actions;
export default userSlice.reducer;
