// CountrySlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../Config/axiosInstance.js";

export const createCountry = createAsyncThunk(
  "Country/create",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post("/country", formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create Country"
      );
    }
  }
);

export const getAllCountry = createAsyncThunk(
  "Country/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/country");
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch Country"
      );
    }
  }
);

export const getAllActiveCountry = createAsyncThunk(
  "Country/getAllActive",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/country/active");
      return res.data; // should be an array
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch active Country"
      );
    }
  }
);

export const getCountryById = createAsyncThunk(
  "Country/getById",
  async (id, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`/country/${id}`);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch Country"
      );
    }
  }
);

export const updateCountry = createAsyncThunk(
  "Country/update",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/country/${id}`, formData);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update Country"
      );
    }
  }
);

export const deleteCountry = createAsyncThunk(
  "Country/delete",
  async (id, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/country/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete Country"
      );
    }
  }
);

export const toggleStatus = createAsyncThunk(
  "Country/toggleStatus",
  async (data, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/country/status/${data.id}`, data);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to toggle Country status"
      );
    }
  }
);

const initialState = {
  Country: [],
  activeCountryList: [],
  singleCountry: null,
  loading: false,
  error: null,
  successMessage: null,
};

const CountrySlice = createSlice({
  name: "Country",
  initialState,
  reducers: {
    clearCountryMessage: (state) => {
      state.successMessage = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // ✅ Create
      .addCase(createCountry.pending, (state) => {
        state.loading = true;
      })
      .addCase(createCountry.fulfilled, (state, action) => {
        state.loading = false;
        state.Country.push(action.payload);
        state.successMessage = "Country created successfully!";
      })
      .addCase(createCountry.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ✅ Get All
      .addCase(getAllCountry.fulfilled, (state, action) => {
        state.Country = Array.isArray(action.payload) ? action.payload : [];
      })

      // ✅ Get All Active
      .addCase(getAllActiveCountry.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllActiveCountry.fulfilled, (state, action) => {
        state.loading = false;
        state.activeCountryList = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getAllActiveCountry.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.activeCountryList = [];
      })

      // ✅ Get By ID
      .addCase(getCountryById.fulfilled, (state, action) => {
        state.singleCountry = action.payload;
      })

      // ✅ Update
      .addCase(updateCountry.fulfilled, (state, action) => {
        state.Country = state.Country.map((src) =>
          src.id === action.payload.id ? action.payload : src
        );
      })

      // ✅ Delete
      .addCase(deleteCountry.fulfilled, (state, action) => {
        state.Country = state.Country.filter((src) => src.id !== action.payload);
      })

      // ✅ Toggle Status
      .addCase(toggleStatus.fulfilled, (state, action) => {
        const updatedCountry = action.payload;
        state.Country = state.Country.map((src) =>
          src.id === updatedCountry.id ? updatedCountry : src
        );
      });
  },
});

export const { clearCountryMessage } = CountrySlice.actions;
export default CountrySlice.reducer;
