import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../Config/axiosInstance.js";

const LOCAL_KEY = "myapp_auth";

// Helpers for localStorage
const loadFromLocal = () => {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    if (!raw) return { token: null, user: null };
    return JSON.parse(raw);
  } catch (e) {
    console.warn("Failed to load auth from localStorage", e);
    return { token: null, user: null };
  }
};

const saveToLocal = (data) => {
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(data));
  } catch (e) {
    console.warn("Failed to save auth to localStorage", e);
  }
};

const removeLocal = () => {
  try {
    localStorage.removeItem(LOCAL_KEY);
  } catch (e) {
    console.warn("Failed to remove auth from localStorage", e);
  }
};

// Load persisted token/user if available
const persisted = loadFromLocal();

const initialState = {
  user: persisted.user || null,
  token: persisted.token || null,
  loading: false,
  error: null,
  isAuthenticated: !!persisted.token,
};

// ✅ Admin Login thunk
export const login = createAsyncThunk(
  "auth/login",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("/auth/login", {
        email,
        password,
      });
      // expected: { token: "...", user: { ... } }
      return response.data;
    } catch (err) {
      const message =
        err.response?.data?.message || err.message || "Login failed";
      return rejectWithValue(message);
    }
  }
);

// ✅ Fetch admin profile thunk
export const fetchProfile = createAsyncThunk(
  "auth/fetchProfile",
  async (_, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token;
      if (!token) return rejectWithValue("No token found");
      const response = await axiosInstance.get("/auth/me", {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch (err) {
      const message =
        err.response?.data?.message || err.message || "Failed to fetch profile";
      return rejectWithValue(message);
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.error = null;
      removeLocal();
    },
    setUser(state, action) {
      state.user = action.payload;
      state.isAuthenticated = !!state.token;
      saveToLocal({ token: state.token, user: state.user });
    },
    setToken(state, action) {
      state.token = action.payload;
      state.isAuthenticated = !!action.payload;
      saveToLocal({ token: state.token, user: state.user });
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // ✅ LOGIN
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token;
        state.user = action.payload.user || null;
        state.isAuthenticated = !!action.payload.token;
        state.error = null;
        saveToLocal({ token: state.token, user: state.user });
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      });

    // ✅ FETCH PROFILE
    builder
      .addCase(fetchProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        saveToLocal({ token: state.token, user: state.user });
      })
      .addCase(fetchProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      });
  },
});

// ✅ Export actions
export const { logout, setUser, setToken, clearError } = authSlice.actions;

// ✅ Selectors
export const selectAuth = (state) => state.auth;
export const selectUser = (state) => state.auth.user;
export const selectToken = (state) => state.auth.token;
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
export const selectAuthLoading = (state) => state.auth.loading;
export const selectAuthError = (state) => state.auth.error;

export default authSlice.reducer;
