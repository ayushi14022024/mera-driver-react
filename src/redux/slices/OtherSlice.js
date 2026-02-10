
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../Config/axiosInstance.js";

export const SignUPDriverClientByWeb = createAsyncThunk(
  "Other/signup",
  async ({signup}, { rejectWithValue }) => {
    try {
     const res = await axiosInstance.post("/otherapi/clientdriversignupbyweb", signup);
    return res.data.data;
    } catch (error) {
       return rejectWithValue(
        error.response?.data?.error || "Failed to create Other"
      );
    }
  }
);
export const LoginDriverClientByWeb = createAsyncThunk(
  "Other/login",
  async ({ signin }, { rejectWithValue }) => {
    try {
    const res = await axiosInstance.post("/otherapi/clientdriverloginbyweb", signin);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.error || "Failed to update Other"
      );
    }
  }
);

// ✅ Initial State — use ONE array key: Other
const initialState = {
  Other: [],
   ActiveOther: [],
  singleOther: null,
  loading: false,
  error: null,
  successMessage: null,
};

const OtherSlice = createSlice({
  name: "Other",
  initialState,
  reducers: {
    clearOtherMessage: (state) => {
      state.successMessage = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Signup
      .addCase(SignUPDriverClientByWeb.pending, (state) => {
        state.loading = true;
      })
      .addCase(SignUPDriverClientByWeb.fulfilled, (state, action) => {
        state.loading = false;
        state.Other.push(action.payload);
        state.successMessage = "Signup successfully!";
      })
      .addCase(SignUPDriverClientByWeb.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

        // login
      .addCase(LoginDriverClientByWeb.pending, (state) => {
        state.loading = true;
      })
      .addCase(LoginDriverClientByWeb.fulfilled, (state, action) => {
        state.loading = false;
        state.Other.push(action.payload);
        state.successMessage = "Signup successfully!";
      })
      .addCase(LoginDriverClientByWeb.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

  },
});

export const { clearOtherMessage } = OtherSlice.actions;
export default OtherSlice.reducer;
